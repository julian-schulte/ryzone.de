import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContactSection } from './components/ContactSection';
import { CrimsonTreeProductPage } from './components/CrimsonTreeProductPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HubGrid } from './components/HubGrid';
import { LegalDialog, type LegalDocType } from './components/LegalDialog';
import { LiquidBackdrop } from './components/LiquidBackdrop';
import { MiraLiteProductPage } from './components/MiraLiteProductPage';
import { VisionSection } from './components/VisionSection';
import { ZoneLandingPage } from './components/ZoneLandingPage';
import { detectActiveDevProduct, detectActiveZone } from './utils/zoneRouting';

const HUB_INTRO_DURATION_MS = 6950;
const ZONE_INTRO_DURATION_MS = 2600;

function shouldPlayDesktopIntro(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
}

export function App() {
  const { t } = useTranslation();
  const activeZone = useMemo(() => detectActiveZone(), []);
  const activeDevProduct = useMemo(
    () => (activeZone?.slug === 'dev' ? detectActiveDevProduct() : null),
    [activeZone],
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [isIntro, setIsIntro] = useState<boolean>(
    () => !activeDevProduct && shouldPlayDesktopIntro(),
  );
  const [introKey, setIntroKey] = useState<number>(0);

  const introDuration = activeZone ? ZONE_INTRO_DURATION_MS : HUB_INTRO_DURATION_MS;

  useEffect(() => {
    if (activeDevProduct === 'miralite') {
      document.title = 'MiraLite | dev.ryzone.de | RYZONE';
      return;
    }
    if (activeDevProduct === 'crimsontree') {
      document.title = 'CrimsonTree | dev.ryzone.de | RYZONE';
      return;
    }
    if (!activeZone) return;
    document.title = `${activeZone.host} | RYZONE | ${activeZone.title}`;
  }, [activeZone, activeDevProduct]);

  useEffect(() => {
    if (!isIntro) return;
    const timer = window.setTimeout(() => {
      setIsIntro(false);
    }, introDuration);
    return () => window.clearTimeout(timer);
  }, [introDuration, isIntro, introKey]);

  const handleReplayIntro = useCallback(() => {
    if (!shouldPlayDesktopIntro()) return;
    setIntroKey((prev) => prev + 1);
    setIsIntro(true);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('zumHauptinhaltSpringen', 'Zum Hauptinhalt springen')}
      </a>

      <LiquidBackdrop
        isIntro={isIntro}
        isZone={Boolean(activeZone)}
        introKey={introKey}
      />

      <Header activeZone={activeZone} activeProduct={activeDevProduct} />

      <main id="main-content">
        {activeDevProduct === 'miralite' ? (
          <MiraLiteProductPage />
        ) : activeDevProduct === 'crimsontree' ? (
          <CrimsonTreeProductPage />
        ) : activeZone ? (
          <ZoneLandingPage
            zone={activeZone}
            isIntro={isIntro}
            introKey={introKey}
            onReplayIntro={handleReplayIntro}
          />
        ) : (
          <>
            <Hero
              isIntro={isIntro}
              introKey={introKey}
              onReplayIntro={handleReplayIntro}
            />
            <HubGrid />
            <div className="ry-section-seam" aria-hidden="true" />
            <VisionSection />
            <div className="ry-section-seam" aria-hidden="true" />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <LegalDialog
        docType={legalDoc}
        onClose={() => setLegalDoc(null)}
        onSwitchDoc={setLegalDoc}
      />
    </>
  );
}
