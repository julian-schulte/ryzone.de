import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Download,
  HardDrive,
  Layers,
  ScanSearch,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  CRIMSONTREE_BUILD_CODE,
  CRIMSONTREE_CLI_COMMANDS,
  CRIMSONTREE_COMPARISON,
  CRIMSONTREE_FEATURES,
  CRIMSONTREE_LINKS,
  CRIMSONTREE_MODULES,
  CRIMSONTREE_RELEASE,
  CRIMSONTREE_SECURITY,
  CRIMSONTREE_SPOTLIGHTS,
} from '../data/crimsontree';
import { useReveal } from '../hooks/useReveal';
import { getAssetBase, getDevZoneHref } from '../utils/zoneRouting';
import { ZoneBlueprintBackdrop } from './ZoneBlueprintBackdrop';
import './CrimsonTreeProductPage.css';

function GitHubGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function CrimsonTreeProductPage() {
  const { i18n } = useTranslation();
  const isEn = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en');

  const assetBase = getAssetBase();
  const devHref = getDevZoneHref();

  const pageRef = useRef<HTMLDivElement | null>(null);
  const windowRef = useRef<HTMLDivElement | null>(null);

  const [activeSpotlightIndex, setActiveSpotlightIndex] = useState<number>(0);
  const [activeFeatureId, setActiveFeatureId] = useState<string>(
    CRIMSONTREE_FEATURES[0].id,
  );
  const [activeCodeTab, setActiveCodeTab] = useState<'installer' | 'source'>(
    'installer',
  );
  const [copied, setCopied] = useState(false);

  const activeSpotlight =
    CRIMSONTREE_SPOTLIGHTS[activeSpotlightIndex] ?? CRIMSONTREE_SPOTLIGHTS[0];
  const activeFeature =
    CRIMSONTREE_FEATURES.find((f) => f.id === activeFeatureId) ??
    CRIMSONTREE_FEATURES[0];

  const featuresReveal = useReveal<HTMLDivElement>(0.12);
  const featuresSplitReveal = useReveal<HTMLDivElement>(0.1);
  const comparisonReveal = useReveal<HTMLDivElement>(0.12);
  const compareCardReveal = useReveal<HTMLDivElement>(0.12);
  const archReveal = useReveal<HTMLDivElement>(0.12);
  const archGridReveal = useReveal<HTMLDivElement>(0.1);
  const downloadReveal = useReveal<HTMLDivElement>(0.12);
  const downloadGridReveal = useReveal<HTMLDivElement>(0.1);

  const buildCode =
    activeCodeTab === 'installer'
      ? isEn
        ? CRIMSONTREE_BUILD_CODE.installerEn
        : CRIMSONTREE_BUILD_CODE.installerDe
      : isEn
        ? CRIMSONTREE_BUILD_CODE.sourceEn
        : CRIMSONTREE_BUILD_CODE.sourceDe;

  useEffect(() => {
    const el = pageRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const updateScrollVars = () => {
      rafId = 0;
      const y = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, y / maxScroll));
      const heroShift = Math.min(120, y * 0.14);
      const frameLift = Math.min(18, y * 0.024);

      el.style.setProperty('--ct-read-progress', progress.toFixed(4));
      el.style.setProperty('--ct-parallax-bg', `${heroShift.toFixed(1)}px`);
      el.style.setProperty('--ct-frame-parallax', `${(-frameLift).toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollVars);
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleWindowPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const node = windowRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 2.1;
      const ry = (px - 0.5) * 2.6;

      node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      node.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      node.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      node.dataset.hovering = 'true';
    },
    [],
  );

  const handleWindowPointerLeave = useCallback(() => {
    const node = windowRef.current;
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    delete node.dataset.hovering;
  }, []);

  const handleCardPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.currentTarget;
      const rect = target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      target.style.setProperty('--cx', `${x.toFixed(1)}px`);
      target.style.setProperty('--cy', `${y.toFixed(1)}px`);
    },
    [],
  );

  const stepSpotlight = useCallback((delta: number) => {
    setActiveSpotlightIndex(
      (prev) =>
        (prev + delta + CRIMSONTREE_SPOTLIGHTS.length) %
        CRIMSONTREE_SPOTLIGHTS.length,
    );
  }, []);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(buildCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={pageRef} className="ct-page">
      {/* Subtle Top Scroll Progress Hairline */}
      <div className="ct-progress-track" aria-hidden="true">
        <span className="ct-progress-bar" />
      </div>

      {/* Hero + Interactive Desktop App Showcase */}
      <section id="top" className="ct-hero" aria-labelledby="ct-hero-heading">
        <div className="ct-hero-parallax-layer" aria-hidden="true">
          <ZoneBlueprintBackdrop kind="code-grid" introKey={0} />
        </div>

        <div className="container ct-hero-inner">
          <div
            className="ct-top-bar ct-enter"
            style={{ '--enter-i': 0 } as CSSProperties}
          >
            <a href={devHref} className="ct-back-link">
              <ArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
              <span>
                {isEn ? 'Back to dev.ryzone.de' : 'Zurück zu dev.ryzone.de'}
              </span>
            </a>

            <div
              className="ct-spec-strip"
              aria-label={isEn ? 'Project specifications' : 'Eckdaten'}
            >
              <span>{CRIMSONTREE_RELEASE.toolchain}</span>
              <span aria-hidden="true">·</span>
              <span>
                {isEn
                  ? `${CRIMSONTREE_RELEASE.binarySizeEn} Binary`
                  : `${CRIMSONTREE_RELEASE.binarySize} Binary`}
              </span>
              <span aria-hidden="true">·</span>
              <span>Direct3D 12 + DirectWrite</span>
              <span aria-hidden="true">·</span>
              <span>Windows x64</span>
              <span aria-hidden="true">·</span>
              <span>MIT</span>
            </div>
          </div>

          <div
            className="ct-hero-copy ct-enter"
            style={{ '--enter-i': 1 } as CSSProperties}
          >
            <div className="ct-brand-lockup">
              <img
                src={`${assetBase}media/crimsontree/logo.svg`}
                alt="CrimsonTree Logo"
                width={58}
                height={58}
                className="ct-emblem"
              />
              <div className="ct-title-stack">
                <span className="ct-release-pill">
                  <span className="ct-release-dot" aria-hidden="true" />
                  <span>
                    {CRIMSONTREE_RELEASE.version} ·{' '}
                    {isEn ? 'Native Blood Disk Analyzer' : 'Nativer Blood-Speicher-Analyzer'}
                  </span>
                </span>
                <h1 id="ct-hero-heading" className="display-heading ct-hero-title">
                  CRIMSONTREE
                </h1>
              </div>
            </div>

            <p className="ct-hero-lead">
              {isEn
                ? 'A modern, ultra-lean native Windows disk space analyzer written in Blood (v0.0.28) with a Direct3D 12 + DirectWrite GPU interface. Compiles to a ~3.6 MB standalone binary with zero Electron, zero telemetry, real Win32 cluster sizing, interactive treemap, and streaming SHA-256 duplicate search.'
                : 'Ein moderner, extrem schlanker nativer Windows-Speicherplatz-Analyzer in Blood (v0.0.28) mit direkter Direct3D-12- & DirectWrite-GPU-Oberfläche. Kompiliert als ~3,6-MB-Binary ohne Electron, ohne Telemetrie — mit echter Win32-Belegung, interaktiver Speicherkarte und Streaming-SHA-256-Duplikatsuche.'}
            </p>

            <div className="ct-hero-actions">
              <a
                href={CRIMSONTREE_LINKS.installerDownload}
                target="_blank"
                rel="noopener noreferrer"
                className="ct-btn-primary"
              >
                <Download size={16} strokeWidth={2.1} aria-hidden="true" />
                <span>
                  {isEn
                    ? `Download ${CRIMSONTREE_RELEASE.version} (Windows x64)`
                    : `Download ${CRIMSONTREE_RELEASE.version} (Windows x64)`}
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.2}
                  className="ct-icon-arrow"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CRIMSONTREE_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="ct-btn-secondary"
              >
                <GitHubGlyph size={16} />
                <span>{isEn ? 'View on GitHub' : 'Auf GitHub ansehen'}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.1}
                  className="ct-icon-arrow"
                  aria-hidden="true"
                />
              </a>

              <a href="#download" className="ct-btn-ghost">
                <Terminal size={15} strokeWidth={2} aria-hidden="true" />
                <span>{isEn ? 'Build & SHA-256' : 'Build & SHA-256'}</span>
              </a>
            </div>
          </div>

          {/* Interactive Desktop Window Showcase */}
          <div
            className="ct-stage-wrap ct-enter"
            style={{ '--enter-i': 2 } as CSSProperties}
          >
            <div className="ct-window-scene">
              <div
                ref={windowRef}
                className="ct-window-bezel"
                onPointerMove={handleWindowPointerMove}
                onPointerLeave={handleWindowPointerLeave}
              >
                <div className="ct-window-sheen" aria-hidden="true" />

                <div className="ct-window-top">
                  <span className="ct-window-model">
                    CRIMSONTREE {CRIMSONTREE_RELEASE.version.toUpperCase()} // D3D12 + DIRECTWRITE
                  </span>

                  <div className="ct-window-controls">
                    <span className="ct-window-status">
                      <span className="ct-window-led" aria-hidden="true" />
                      <span>
                        {isEn ? activeSpotlight.labelEn : activeSpotlight.labelDe}
                      </span>
                    </span>

                    <div
                      className="ct-window-nav"
                      aria-label={isEn ? 'Cycle workspace areas' : 'Bereiche durchschalten'}
                    >
                      <button
                        type="button"
                        className="ct-window-step"
                        onClick={() => stepSpotlight(-1)}
                        aria-label={isEn ? 'Previous area' : 'Vorheriger Bereich'}
                      >
                        <ChevronLeft size={14} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                      <span className="ct-window-counter">
                        {String(activeSpotlightIndex + 1).padStart(2, '0')}/
                        {String(CRIMSONTREE_SPOTLIGHTS.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        className="ct-window-step"
                        onClick={() => stepSpotlight(1)}
                        aria-label={isEn ? 'Next area' : 'Nächster Bereich'}
                      >
                        <ChevronRight size={14} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="ct-screen-viewport">
                  <img
                    src={`${assetBase}media/crimsontree/app-overview.png`}
                    alt={
                      isEn
                        ? 'CrimsonTree native Windows disk space analyzer showing sidebar, Explorer tree, and interactive storage treemap'
                        : 'CrimsonTree nativer Windows-Speicherplatz-Analyzer mit Seitenleiste, Explorer-Baum und interaktiver Speicherkarte'
                    }
                    width={1360}
                    height={840}
                    className={`ct-screen-img${activeSpotlight.rect ? ' is-focused' : ''}`}
                  />

                  {activeSpotlight.rect && (
                    <div
                      key={activeSpotlight.id}
                      className="ct-spotlight-reticle"
                      style={{
                        left: `${activeSpotlight.rect.left}%`,
                        top: `${activeSpotlight.rect.top}%`,
                        width: `${activeSpotlight.rect.width}%`,
                        height: `${activeSpotlight.rect.height}%`,
                      }}
                      aria-hidden="true"
                    >
                      <span className="ct-spotlight-tag">
                        {isEn ? activeSpotlight.labelEn : activeSpotlight.labelDe}
                      </span>
                    </div>
                  )}

                  <div className="ct-screen-glare" aria-hidden="true" />
                </div>
              </div>
            </div>

            <div
              className="ct-spotlight-controls glass-panel ct-spot-card"
              onPointerMove={handleCardPointerMove}
            >
              <div className="ct-spotlight-head">
                <div className="ct-spotlight-label">
                  <ScanSearch size={15} strokeWidth={2} aria-hidden="true" />
                  <span>
                    {isEn
                      ? 'Interactive UI Inspector — highlight any workspace area'
                      : 'Interaktiver UI-Inspektor — einzelnen Bereich direkt hervorheben'}
                  </span>
                </div>
                <span className="ct-spotlight-badge">
                  {isEn ? activeSpotlight.badgeEn : activeSpotlight.badgeDe}
                </span>
              </div>

              <div
                className="ct-spotlight-pills"
                role="group"
                aria-label={isEn ? 'Select workspace highlight' : 'Workspace-Bereich wählen'}
              >
                {CRIMSONTREE_SPOTLIGHTS.map((item, idx) => {
                  const isActive = idx === activeSpotlightIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`ct-spotlight-pill${isActive ? ' is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveSpotlightIndex(idx)}
                    >
                      <span className="ct-spotlight-dot" aria-hidden="true" />
                      <span>{isEn ? item.labelEn : item.labelDe}</span>
                    </button>
                  );
                })}
              </div>

              <div className="ct-spotlight-footer" key={`desc-${activeSpotlight.id}`}>
                <p className="ct-spotlight-desc">
                  <strong>
                    {isEn ? activeSpotlight.labelEn : activeSpotlight.labelDe}:
                  </strong>{' '}
                  {isEn ? activeSpotlight.descEn : activeSpotlight.descDe}
                </p>
                <div className="ct-spotlight-tags">
                  {activeSpotlight.tags.map((tag) => (
                    <span key={tag} className="ct-tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className="ct-section-seam"
        data-visible={featuresReveal.visible || undefined}
        aria-hidden="true"
      />

      {/* Section 1: Core Features Interactive Split */}
      <section
        id="features"
        className="ct-section"
        aria-labelledby="ct-features-heading"
      >
        <div className="container">
          <div
            ref={featuresReveal.ref}
            className="ct-section-head reveal"
            data-reveal-ready={featuresReveal.ready || undefined}
            data-visible={featuresReveal.visible || undefined}
          >
            <h2 id="ct-features-heading" className="display-heading ct-h2">
              {isEn ? 'ENGINEERED FOR SPEED & CLARITY' : 'GEBAUT FÜR TEMPO & KLARHEIT'}
            </h2>
            <p className="ct-section-lead">
              {isEn
                ? 'Fast background scanning, true NTFS physical allocation, streaming multi-GB duplicate detection, and a calm Simple Mode that scales to full power-user analytics in one click.'
                : 'Schneller Hintergrund-Scan, echte physische NTFS-Belegung, Streaming-Duplikatsuche für Multi-GB-Dateien und ein aufgeräumter Simple Mode, der per Klick alle Profi-Werkzeuge freischaltet.'}
            </p>
          </div>

          <div
            ref={featuresSplitReveal.ref}
            className="ct-features-split ct-stagger-group"
            data-reveal-ready={featuresSplitReveal.ready || undefined}
            data-visible={featuresSplitReveal.visible || undefined}
          >
            <div
              className="ct-feature-list"
              role="tablist"
              aria-label={isEn ? 'CrimsonTree features' : 'CrimsonTree Funktionen'}
            >
              {CRIMSONTREE_FEATURES.map((feature, idx) => {
                const isSelected = feature.id === activeFeature.id;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`ct-feature-tab ct-stagger-item${isSelected ? ' is-selected' : ''}`}
                    style={{ '--stagger-i': idx } as CSSProperties}
                    onClick={() => setActiveFeatureId(feature.id)}
                  >
                    <div className="ct-feature-tab-top">
                      <span className="ct-feature-tab-name">
                        {isEn ? feature.titleEn : feature.titleDe}
                      </span>
                      <span className="ct-feature-kind">
                        {isEn ? feature.badgeEn : feature.badgeDe}
                      </span>
                    </div>
                    <span className="ct-feature-tab-short">
                      {isEn ? feature.shortEn : feature.shortDe}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="ct-feature-stage glass-panel ct-spot-card ct-stagger-item"
              style={{ '--stagger-i': 2 } as CSSProperties}
              role="tabpanel"
              onPointerMove={handleCardPointerMove}
            >
              <div className="ct-feature-detail-body" key={activeFeature.id}>
                <div className="ct-feature-stage-head">
                  <span className="ct-feature-stage-kicker">
                    <HardDrive size={14} aria-hidden="true" />
                    <span>
                      {isEn ? activeFeature.badgeEn : activeFeature.badgeDe}
                    </span>
                  </span>
                  <h3 className="display-heading ct-h3">
                    {isEn ? activeFeature.titleEn : activeFeature.titleDe}
                  </h3>
                </div>

                <p className="ct-feature-detail">
                  {isEn ? activeFeature.detailEn : activeFeature.detailDe}
                </p>

                <ul className="ct-feature-bullets">
                  {(isEn
                    ? activeFeature.highlightsEn
                    : activeFeature.highlightsDe
                  ).map((point) => (
                    <li key={point}>
                      <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="ct-feature-tags">
                  {activeFeature.tags.map((tag) => (
                    <span key={tag} className="ct-tag-chip is-crimson">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className="ct-section-seam"
        data-visible={comparisonReveal.visible || undefined}
        aria-hidden="true"
      />

      {/* Section 2: Blood Rewrite vs. Rust Prototype */}
      <section
        id="comparison"
        className="ct-section"
        aria-labelledby="ct-comparison-heading"
      >
        <div className="container">
          <div
            ref={comparisonReveal.ref}
            className="ct-section-head reveal"
            data-reveal-ready={comparisonReveal.ready || undefined}
            data-visible={comparisonReveal.visible || undefined}
          >
            <h2 id="ct-comparison-heading" className="display-heading ct-h2">
              {isEn ? 'RUST PROTOTYPE VS. BLOOD REWRITE' : 'RUST-PROTOTYP VS. BLOOD-REWRITE'}
            </h2>
            <p className="ct-section-lead">
              {isEn
                ? 'CrimsonTree started as a Rust (eframe/egui) prototype and was rebuilt natively in Blood (v0.0.28, pkg/ui) — cutting binary footprint, dependency count, and incremental build times.'
                : 'CrimsonTree entstand zunächst als Rust-Prototyp (eframe/egui) und wurde anschließend komplett nativ in Blood (v0.0.28, pkg/ui) neu aufgebaut — mit kleinerer Binary, weniger Abhängigkeiten und schnelleren Builds.'}
            </p>
          </div>

          <div
            ref={compareCardReveal.ref}
            className="ct-compare-card glass-panel ct-spot-card ct-stagger-group"
            data-reveal-ready={compareCardReveal.ready || undefined}
            data-visible={compareCardReveal.visible || undefined}
            onPointerMove={handleCardPointerMove}
          >
            <div className="ct-compare-table-wrap">
              <table className="ct-compare-table">
                <thead>
                  <tr>
                    <th scope="col">{isEn ? 'Metric' : 'Bereich'}</th>
                    <th scope="col">
                      {isEn ? 'Rust Prototype (eframe/egui)' : 'Rust-Prototyp (eframe/egui)'}
                    </th>
                    <th scope="col" className="is-blood">
                      Blood Rewrite (v0.0.28, pkg/ui)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CRIMSONTREE_COMPARISON.map((row, idx) => (
                    <tr
                      key={row.metricEn}
                      className="ct-stagger-item"
                      style={{ '--stagger-i': idx } as CSSProperties}
                    >
                      <th scope="row">{isEn ? row.metricEn : row.metricDe}</th>
                      <td className="ct-cell-old">
                        {isEn ? row.rustEn : row.rustDe}
                      </td>
                      <td className="ct-cell-new">
                        <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                        <span>{isEn ? row.bloodEn : row.bloodDe}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <div
        className="ct-section-seam"
        data-visible={archReveal.visible || undefined}
        aria-hidden="true"
      />

      {/* Section 3: Architecture & Security Hardening */}
      <section
        id="architecture"
        className="ct-section"
        aria-labelledby="ct-arch-heading"
      >
        <div className="container">
          <div
            ref={archReveal.ref}
            className="ct-section-head reveal"
            data-reveal-ready={archReveal.ready || undefined}
            data-visible={archReveal.visible || undefined}
          >
            <h2 id="ct-arch-heading" className="display-heading ct-h2">
              {isEn ? 'ARCHITECTURE & SECURITY BASELINE' : 'ARCHITEKTUR & SECURITY-HÄRTUNG'}
            </h2>
            <p className="ct-section-lead">
              {isEn
                ? 'Modular Blood packages paired with ~290 lines of focused Win32 C-FFI — audited with a hardened setup stub, export protections, and 18 automated tests.'
                : 'Modulare Blood-Pakete kombiniert mit ~290 Zeilen gezieltem Win32-C-FFI — abgesichert mit gehärtetem Setup-Stub, Export-Schutzmechanismen und 18 grünen Automatik-Tests.'}
            </p>
          </div>

          <div
            ref={archGridReveal.ref}
            className="ct-arch-grid ct-stagger-group"
            data-reveal-ready={archGridReveal.ready || undefined}
            data-visible={archGridReveal.visible || undefined}
          >
            <div
              className="ct-panel glass-panel ct-spot-card ct-stagger-item"
              style={{ '--stagger-i': 0 } as CSSProperties}
              onPointerMove={handleCardPointerMove}
            >
              <div className="ct-panel-title-row">
                <Layers size={18} strokeWidth={2} aria-hidden="true" />
                <h3 className="display-heading ct-h3">
                  {isEn ? 'MODULAR BLOOD STACK' : 'MODULARER BLOOD-STACK'}
                </h3>
              </div>

              <ul className="ct-module-list">
                {CRIMSONTREE_MODULES.map((mod) => (
                  <li key={mod.file} className="ct-module-item">
                    <span className="ct-module-file">{mod.file}</span>
                    <p className="ct-module-role">
                      {isEn ? mod.roleEn : mod.roleDe}
                    </p>
                  </li>
                ))}
              </ul>

              <div
                className="ct-stack-strip"
                aria-label={isEn ? 'Core stack' : 'Kern-Stack'}
              >
                <span className="ct-stack-chip">
                  <Cpu size={13} aria-hidden="true" />
                  <span>Blood v0.0.28</span>
                </span>
                <span className="ct-stack-chip">pkg/ui (D3D12)</span>
                <span className="ct-stack-chip">DirectWrite</span>
                <span className="ct-stack-chip">Win32 C-FFI</span>
                <span className="ct-stack-chip">i18next DE/EN</span>
                <span className="ct-stack-chip">18/18 Tests</span>
              </div>
            </div>

            <div
              className="ct-panel glass-panel ct-spot-card ct-stagger-item"
              style={{ '--stagger-i': 1 } as CSSProperties}
              onPointerMove={handleCardPointerMove}
            >
              <div className="ct-panel-title-row">
                <ShieldCheck size={18} strokeWidth={2} aria-hidden="true" />
                <h3 className="display-heading ct-h3">
                  {isEn ? 'HARDENED BY DEFAULT' : 'GEHÄRTET AB WERK'}
                </h3>
              </div>

              <ul className="ct-security-list">
                {CRIMSONTREE_SECURITY.map((item) => (
                  <li key={item.id} className="ct-security-item">
                    <div className="ct-security-item-top">
                      <span className="ct-security-title">
                        {isEn ? item.titleEn : item.titleDe}
                      </span>
                      <span className="ct-security-badge">{item.badge}</span>
                    </div>
                    <p className="ct-security-detail">
                      {isEn ? item.detailEn : item.detailDe}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="ct-panel-footer-link">
                <a
                  href={CRIMSONTREE_LINKS.securityDoc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-inline-link"
                >
                  <span>
                    {isEn
                      ? 'Read full SECURITY.md baseline'
                      : 'Vollständige SECURITY.md ansehen'}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="ct-icon-arrow"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className="ct-section-seam"
        data-visible={downloadReveal.visible || undefined}
        aria-hidden="true"
      />

      {/* Section 4: Download, Checksums & Build from Source */}
      <section
        id="download"
        className="ct-section ct-section-last"
        aria-labelledby="ct-download-heading"
      >
        <div className="container">
          <div
            ref={downloadReveal.ref}
            className="ct-section-head reveal"
            data-reveal-ready={downloadReveal.ready || undefined}
            data-visible={downloadReveal.visible || undefined}
          >
            <h2 id="ct-download-heading" className="display-heading ct-h2">
              {isEn ? 'DOWNLOAD & BUILD FROM SOURCE' : 'DOWNLOAD & SELBST BAUEN'}
            </h2>
            <p className="ct-section-lead">
              {isEn
                ? 'Grab the self-contained Windows x64 installer (v0.2.0) with verifiable SHA-256 checksums, or compile directly from source using Blood v0.0.28+.'
                : 'Direkt als selbstentpackender Windows-x64-Installer (v0.2.0) mit prüfbarer SHA-256-Prüfsumme oder per Blood-Toolchain (v0.0.28+) aus dem Quellcode baubar.'}
            </p>
          </div>

          <div
            ref={downloadGridReveal.ref}
            className="ct-download-grid ct-stagger-group"
            data-reveal-ready={downloadGridReveal.ready || undefined}
            data-visible={downloadGridReveal.visible || undefined}
          >
            <div
              className="ct-terminal-card glass-panel ct-spot-card ct-stagger-item"
              style={{ '--stagger-i': 0 } as CSSProperties}
              onPointerMove={handleCardPointerMove}
            >
              <div className="ct-terminal-bar">
                <div
                  className="ct-code-tabs"
                  role="group"
                  aria-label={isEn ? 'Select guide' : 'Anleitung wählen'}
                >
                  <button
                    type="button"
                    className={`ct-code-tab${activeCodeTab === 'installer' ? ' is-active' : ''}`}
                    aria-pressed={activeCodeTab === 'installer'}
                    onClick={() => setActiveCodeTab('installer')}
                  >
                    {isEn ? 'Windows Setup & SHA-256' : 'Windows-Setup & SHA-256'}
                  </button>
                  <button
                    type="button"
                    className={`ct-code-tab${activeCodeTab === 'source' ? ' is-active' : ''}`}
                    aria-pressed={activeCodeTab === 'source'}
                    onClick={() => setActiveCodeTab('source')}
                  >
                    {isEn ? 'Build from Source (Blood)' : 'Aus Quellcode bauen (Blood)'}
                  </button>
                </div>

                <button
                  type="button"
                  className={`ct-copy-btn${copied ? ' is-copied' : ''}`}
                  onClick={handleCopyCode}
                >
                  {copied ? (
                    <>
                      <Check size={14} strokeWidth={2.3} aria-hidden="true" />
                      <span>{isEn ? 'Copied' : 'Kopiert'}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{isEn ? 'Copy' : 'Kopieren'}</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="ct-code-block" key={activeCodeTab}>
                <code>{buildCode}</code>
              </pre>

              <div className="ct-release-bar">
                <a
                  href={CRIMSONTREE_LINKS.installerDownload}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-inline-link"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>{CRIMSONTREE_RELEASE.setupFile}</span>
                  <ArrowUpRight size={13} className="ct-icon-arrow" aria-hidden="true" />
                </a>
                <a
                  href={CRIMSONTREE_LINKS.checksums}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ct-inline-link is-muted"
                >
                  <span>SHA256SUMS.txt</span>
                  <ArrowUpRight size={13} className="ct-icon-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              className="ct-commands-card glass-panel ct-spot-card ct-stagger-item"
              style={{ '--stagger-i': 1 } as CSSProperties}
              onPointerMove={handleCardPointerMove}
            >
              <h3 className="display-heading ct-h3">
                {isEn ? 'TOOLCHAIN & CLI' : 'TOOLCHAIN & CLI-BEFEHLE'}
              </h3>
              <dl className="ct-commands-list">
                {CRIMSONTREE_CLI_COMMANDS.map((item) => (
                  <div key={item.cmd} className="ct-command-row">
                    <dt>{item.cmd}</dt>
                    <dd>{isEn ? item.descEn : item.descDe}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Bottom Navigation Strip */}
          <div
            className="ct-bottom-strip glass-panel ct-spot-card"
            onPointerMove={handleCardPointerMove}
          >
            <a href={devHref} className="ct-back-link">
              <ArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
              <span>
                {isEn
                  ? 'All projects on dev.ryzone.de'
                  : 'Alle Projekte auf dev.ryzone.de'}
              </span>
            </a>

            <div className="ct-bottom-links">
              <a
                href={CRIMSONTREE_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="ct-inline-link"
              >
                <GitHubGlyph size={15} />
                <span>julian-schulte/crimson-tree</span>
                <ArrowUpRight size={14} className="ct-icon-arrow" aria-hidden="true" />
              </a>
              <a
                href={CRIMSONTREE_LINKS.securityDoc}
                target="_blank"
                rel="noopener noreferrer"
                className="ct-inline-link is-muted"
              >
                <span>SECURITY.md</span>
                <ArrowUpRight size={14} className="ct-icon-arrow" aria-hidden="true" />
              </a>
              <a
                href={CRIMSONTREE_LINKS.bloodLang}
                target="_blank"
                rel="noopener noreferrer"
                className="ct-inline-link is-muted"
              >
                <span>blood-lang.org</span>
                <ArrowUpRight size={14} className="ct-icon-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
