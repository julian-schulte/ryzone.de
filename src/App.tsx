import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HubGrid } from './components/HubGrid';
import { LegalDialog, type LegalDocType } from './components/LegalDialog';
import { LiquidBackdrop } from './components/LiquidBackdrop';
import { VisionSection } from './components/VisionSection';
import { useTranslation } from 'react-i18next';

const INTRO_DURATION_MS = 6950;

function shouldPlayDesktopIntro(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
}

export function App() {
  const { t } = useTranslation();
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [isIntro, setIsIntro] = useState<boolean>(shouldPlayDesktopIntro);

  useEffect(() => {
    if (!isIntro) return;
    const timer = window.setTimeout(() => {
      setIsIntro(false);
    }, INTRO_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isIntro]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('zumHauptinhaltSpringen', 'Zum Hauptinhalt springen')}
      </a>

      <LiquidBackdrop isIntro={isIntro} />

      <Header />

      <main id="main-content">
        <Hero isIntro={isIntro} />
        <HubGrid />
        <VisionSection />
        <ContactSection />
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <LegalDialog docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
