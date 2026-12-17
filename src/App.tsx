import { lazy, Suspense, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalDialog, type LegalDocType } from './components/LegalDialog';
import { LiquidBackdrop } from './components/LiquidBackdrop';
import { PageLoader } from './components/PageLoader';
import {
  AboutSkeleton,
  ContactSkeleton,
  HubGridSkeleton,
} from './components/SkeletonViews';

const HubGrid = lazy(() =>
  import('./components/HubGrid').then((m) => ({ default: m.HubGrid })),
);
const VisionSection = lazy(() =>
  import('./components/VisionSection').then((m) => ({ default: m.VisionSection })),
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection })),
);

type LoadingStage = 'hexagon' | 'skeleton' | 'ready';

function getPreviewLoadingMode(): 'hexagon' | 'skeleton' | null {
  if (typeof window === 'undefined') return null;
  const mode = new URLSearchParams(window.location.search).get('loading');
  if (mode === 'hexagon' || mode === 'skeleton') return mode;
  return null;
}

export function App() {
  const { t } = useTranslation();
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const previewMode = getPreviewLoadingMode();
  const [stage, setStage] = useState<LoadingStage>(() => {
    if (previewMode) return previewMode;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'ready';
    }
    return 'hexagon';
  });
  const [loaderExiting, setLoaderExiting] = useState(false);

  // Stage 1: Initial Hexagon Loader -> fade out -> switch to Skeleton stage
  useEffect(() => {
    if (previewMode || stage !== 'hexagon') return;

    let active = true;
    const minBeatMs = 380;
    const startedAt = performance.now();

    const fontsOrTimeout = Promise.race([
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve(),
      new Promise<void>((resolve) => window.setTimeout(resolve, 1000)),
    ]);

    let exitTimer: number | undefined;
    let nextStageTimer: number | undefined;

    fontsOrTimeout.then(() => {
      if (!active) return;
      const remaining = Math.max(0, minBeatMs - (performance.now() - startedAt));

      exitTimer = window.setTimeout(() => {
        if (!active) return;
        setLoaderExiting(true);

        nextStageTimer = window.setTimeout(() => {
          if (!active) return;
          setStage('skeleton');
        }, 260);
      }, remaining);
    });

    return () => {
      active = false;
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (nextStageTimer !== undefined) window.clearTimeout(nextStageTimer);
    };
  }, [previewMode, stage]);

  // Stage 2: Smooth Skeleton handoff -> reveal real lazy-loaded sections
  useEffect(() => {
    if (previewMode || stage !== 'skeleton') return;

    const readyTimer = window.setTimeout(() => {
      setStage('ready');
    }, 240);

    return () => {
      window.clearTimeout(readyTimer);
    };
  }, [previewMode, stage]);

  const showHexLoader = stage === 'hexagon';
  const showSkeletons = stage === 'skeleton';

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('zumHauptinhaltSpringen', 'Zum Hauptinhalt springen')}
      </a>

      <LiquidBackdrop />

      {showHexLoader && <PageLoader exiting={loaderExiting} />}

      <Header />

      <main id="main-content">
        <Hero isLoading={showSkeletons} />

        {showSkeletons ? (
          <>
            <HubGridSkeleton />
            <AboutSkeleton />
            <ContactSkeleton />
          </>
        ) : (
          <>
            <Suspense fallback={<HubGridSkeleton />}>
              <HubGrid />
            </Suspense>
            <Suspense fallback={<AboutSkeleton />}>
              <VisionSection />
            </Suspense>
            <Suspense fallback={<ContactSkeleton />}>
              <ContactSection />
            </Suspense>
          </>
        )}
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <LegalDialog docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
