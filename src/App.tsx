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

type PreviewLoadingMode = 'hexagon' | 'skeleton' | null;

function getPreviewLoadingMode(): PreviewLoadingMode {
  if (typeof window === 'undefined') return null;
  const mode = new URLSearchParams(window.location.search).get('loading');
  if (mode === 'hexagon' || mode === 'skeleton') return mode;
  return null;
}

function dismissBootLoader(immediate: boolean): () => void {
  if (typeof document === 'undefined') return () => {};
  const bootLoader = document.getElementById('boot-loader');
  if (!bootLoader) return () => {};

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const inner = bootLoader.querySelector<HTMLElement>('.boot-loader-inner');
  const innerOpacity = inner ? parseFloat(window.getComputedStyle(inner).opacity) : 0;

  if (immediate || prefersReduced || innerOpacity < 0.05) {
    bootLoader.remove();
    return () => {};
  }

  let removed = false;
  const remove = () => {
    if (removed) return;
    removed = true;
    bootLoader.remove();
  };

  const onTransitionEnd = (event: TransitionEvent) => {
    if (event.target === bootLoader && event.propertyName === 'opacity') {
      remove();
    }
  };

  bootLoader.addEventListener('transitionend', onTransitionEnd);
  bootLoader.classList.add('is-exiting');
  const fallbackTimer = window.setTimeout(remove, 360);

  return () => {
    bootLoader.removeEventListener('transitionend', onTransitionEnd);
    window.clearTimeout(fallbackTimer);
  };
}

export function App() {
  const { t } = useTranslation();
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  const previewMode = getPreviewLoadingMode();

  useEffect(() => {
    if (previewMode) {
      return dismissBootLoader(true);
    }

    let active = true;
    let cleanupDismiss: (() => void) | undefined;
    let onWindowLoad: (() => void) | undefined;
    let safetyTimer: number | undefined;

    const windowLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            onWindowLoad = () => resolve();
            window.addEventListener('load', onWindowLoad, { once: true });
          });

    const fontsReady =
      'fonts' in document
        ? document.fonts.ready.then(() => undefined, () => undefined)
        : Promise.resolve();

    const safetyTimeout = new Promise<void>((resolve) => {
      safetyTimer = window.setTimeout(resolve, 3000);
    });

    Promise.race([Promise.all([windowLoaded, fontsReady]), safetyTimeout]).then(() => {
      if (!active) return;
      cleanupDismiss = dismissBootLoader(false);
    });

    return () => {
      active = false;
      if (onWindowLoad) window.removeEventListener('load', onWindowLoad);
      if (safetyTimer !== undefined) window.clearTimeout(safetyTimer);
      cleanupDismiss?.();
    };
  }, [previewMode]);

  const showPreviewHexLoader = previewMode === 'hexagon';
  const showPreviewSkeletons = previewMode === 'skeleton';

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('zumHauptinhaltSpringen', 'Zum Hauptinhalt springen')}
      </a>

      <LiquidBackdrop />

      {showPreviewHexLoader && <PageLoader exiting={false} />}

      <Header />

      <main id="main-content">
        <Hero isLoading={showPreviewSkeletons} />

        {showPreviewSkeletons ? (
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
