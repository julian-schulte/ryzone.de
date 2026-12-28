import { useState, type CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Layers,
  Monitor,
  Palette,
  SlidersHorizontal,
  Terminal,
  Usb,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  MIRALITE_CLI_FLAGS,
  MIRALITE_COMPARISON,
  MIRALITE_DISPLAYS,
  MIRALITE_LINKS,
  MIRALITE_QUICKSTART,
  MIRALITE_QUICKSTART_EN,
  MIRALITE_THEMES,
  MIRALITE_WIDGETS,
} from '../data/miralite';
import { useReveal } from '../hooks/useReveal';
import { getAgyTmplHref, getAssetBase, getDevZoneHref } from '../utils/zoneRouting';
import { ZoneBlueprintBackdrop } from './ZoneBlueprintBackdrop';
import './MiraLiteProductPage.css';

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

export function MiraLiteProductPage() {
  const { i18n } = useTranslation();
  const isEn = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en');

  const assetBase = getAssetBase();
  const devHref = getDevZoneHref();
  const agyBase = getAgyTmplHref().replace(/\/+$/, '');
  const themeCreatorHref = `${agyBase}/skills/miralite-theme-creator`;

  const [activeThemeId, setActiveThemeId] = useState<string>(MIRALITE_THEMES[0].id);
  const [activeWidgetId, setActiveWidgetId] = useState<string>(MIRALITE_WIDGETS[0].id);
  const [activeOs, setActiveOs] = useState<'windows' | 'macos'>('windows');
  const [copied, setCopied] = useState(false);

  const activeTheme =
    MIRALITE_THEMES.find((t) => t.id === activeThemeId) ?? MIRALITE_THEMES[0];
  const activeWidget =
    MIRALITE_WIDGETS.find((w) => w.id === activeWidgetId) ?? MIRALITE_WIDGETS[0];

  const comparisonReveal = useReveal<HTMLDivElement>(0.12);
  const displaysReveal = useReveal<HTMLDivElement>(0.12);
  const widgetsReveal = useReveal<HTMLDivElement>(0.12);
  const quickstartReveal = useReveal<HTMLDivElement>(0.12);

  const quickstartCode = isEn
    ? MIRALITE_QUICKSTART_EN[activeOs]
    : MIRALITE_QUICKSTART[activeOs];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(quickstartCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="mira-page"
      style={{ '--mira-theme-accent': activeTheme.accent } as CSSProperties}
    >
      {/* Hero + Interactive Desk Display Hardware Stage */}
      <section id="top" className="mira-hero" aria-labelledby="mira-hero-heading">
        <ZoneBlueprintBackdrop kind="code-grid" introKey={0} />

        <div className="container mira-hero-inner">
          <div className="mira-top-bar">
            <a href={devHref} className="mira-back-link">
              <ArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
              <span>{isEn ? 'Back to dev.ryzone.de' : 'Zurück zu dev.ryzone.de'}</span>
            </a>

            <div className="mira-spec-strip" aria-label={isEn ? 'Project specifications' : 'Eckdaten'}>
              <span>Rust</span>
              <span aria-hidden="true">·</span>
              <span>~12 MB Binary</span>
              <span aria-hidden="true">·</span>
              <span>Windows &amp; macOS</span>
              <span aria-hidden="true">·</span>
              <span>MIT</span>
            </div>
          </div>

          <div className="mira-hero-copy">
            <h1 id="mira-hero-heading" className="display-heading mira-hero-title">
              MIRALITE
            </h1>
            <p className="mira-hero-lead">
              {isEn
                ? 'A native Rust desk display controller for Mirabox D69 / D69SE, Turing Smart Screen, HDMI mini-monitors, and browser or tablet streams — no Electron, no cloud account, and no virtual display driver.'
                : 'Ein schlanker, nativer Rust-Controller für Desk-Displays wie das Mirabox D69 / D69SE, Turing Smart Screen, HDMI-Mini-Monitore und Browser- oder Tablet-Streams — ohne Electron, ohne Cloud-Konto und ohne virtuellen Display-Treiber.'}
            </p>

            <div className="mira-hero-actions">
              <a
                href={MIRALITE_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mira-btn-primary"
              >
                <GitHubGlyph size={16} />
                <span>{isEn ? 'View on GitHub' : 'Auf GitHub ansehen'}</span>
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>

              <a href="#quickstart" className="mira-btn-secondary">
                <Terminal size={15} strokeWidth={2} aria-hidden="true" />
                <span>Quick Start</span>
              </a>

              <a
                href={MIRALITE_LINKS.pluginsRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="mira-btn-ghost"
              >
                <Layers size={15} strokeWidth={2} aria-hidden="true" />
                <span>MiraLite-Plugins</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Signature Interactive 1280x480 Hardware Display Showcase */}
          <div id="themes" className="mira-stage-wrap">
            <div className="mira-bezel">
              <div className="mira-bezel-top">
                <span className="mira-bezel-model">MIRABOX D69 // 1280×480</span>
                <span className="mira-bezel-status">
                  <span className="mira-bezel-led" aria-hidden="true" />
                  <span>{isEn ? activeTheme.nameEn : activeTheme.nameDe}</span>
                </span>
              </div>

              <div className="mira-screen-viewport">
                <img
                  key={activeTheme.id}
                  src={`${assetBase}${activeTheme.imagePath}`}
                  alt={
                    isEn
                      ? `MiraLite display preview in ${activeTheme.nameEn} theme`
                      : `MiraLite Display-Vorschau im Theme ${activeTheme.nameDe}`
                  }
                  width={1280}
                  height={480}
                  className="mira-screen-img"
                />
                <div className="mira-screen-glare" aria-hidden="true" />
              </div>
            </div>

            <div className="mira-theme-controls glass-panel">
              <div className="mira-theme-head">
                <div className="mira-theme-label">
                  <Palette size={15} strokeWidth={2} aria-hidden="true" />
                  <span>
                    {isEn
                      ? '8 Display Themes — click to preview on the panel'
                      : '8 Display-Themes — zum Testen einfach umschalten'}
                  </span>
                </div>
                <a
                  href={themeCreatorHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mira-skill-link"
                >
                  <span>miralite-theme-creator Skill</span>
                  <ArrowUpRight size={13} strokeWidth={2.1} aria-hidden="true" />
                </a>
              </div>

              <div
                className="mira-theme-pills"
                role="group"
                aria-label={isEn ? 'Select MiraLite display theme' : 'MiraLite Display-Theme wählen'}
              >
                {MIRALITE_THEMES.map((theme) => {
                  const isActive = theme.id === activeTheme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      className={`mira-theme-pill${isActive ? ' is-active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveThemeId(theme.id)}
                    >
                      <span
                        className="mira-theme-swatch"
                        style={{ backgroundColor: theme.accent }}
                        aria-hidden="true"
                      />
                      <span>{isEn ? theme.nameEn : theme.nameDe}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mira-theme-desc">
                <strong>{isEn ? activeTheme.nameEn : activeTheme.nameDe}:</strong>{' '}
                {isEn ? activeTheme.descEn : activeTheme.descDe}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Factual Comparison */}
      <section
        id="comparison"
        className="mira-section"
        aria-labelledby="mira-comparison-heading"
      >
        <div className="container">
          <div
            ref={comparisonReveal.ref}
            className="mira-section-head reveal"
            data-reveal-ready={comparisonReveal.ready || undefined}
            data-visible={comparisonReveal.visible || undefined}
          >
            <h2 id="mira-comparison-heading" className="display-heading mira-h2">
              {isEn ? 'WHY MIRALITE?' : 'WARUM MIRALITE?'}
            </h2>
            <p className="mira-section-lead">
              {isEn
                ? 'The original vendor app ships ~1.5 GB of Chromium/QtWebEngine and installs a virtual display driver. MiraLite replaces all of it with a single ~12 MB Rust binary talking straight over USB-HID.'
                : 'Die originale Hersteller-Software bringt rund 1,5 GB Chromium/QtWebEngine mit und installiert einen virtuellen Display-Treiber. MiraLite ersetzt das komplett durch eine einzelne ~12-MB-Rust-Binary direkt über USB-HID.'}
            </p>
          </div>

          <div className="mira-compare-card glass-panel">
            <div className="mira-compare-table-wrap">
              <table className="mira-compare-table">
                <thead>
                  <tr>
                    <th scope="col">{isEn ? 'Aspect' : 'Bereich'}</th>
                    <th scope="col">MiraBox Craft (Original)</th>
                    <th scope="col" className="is-miralite">
                      MiraLite
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MIRALITE_COMPARISON.map((row) => (
                    <tr key={row.metricEn}>
                      <th scope="row">{isEn ? row.metricEn : row.metricDe}</th>
                      <td className="mira-cell-old">
                        {isEn ? row.originalEn : row.originalDe}
                      </td>
                      <td className="mira-cell-new">
                        <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                        <span>{isEn ? row.miraliteEn : row.miraliteDe}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Multi-Display Architecture & Desktop Workflow */}
      <section
        id="displays"
        className="mira-section"
        aria-labelledby="mira-displays-heading"
      >
        <div className="container">
          <div
            ref={displaysReveal.ref}
            className="mira-section-head reveal"
            data-reveal-ready={displaysReveal.ready || undefined}
            data-visible={displaysReveal.visible || undefined}
          >
            <h2 id="mira-displays-heading" className="display-heading mira-h2">
              {isEn ? 'MULTI-DISPLAY & ARCHITECTURE' : 'MULTI-DISPLAY & ARCHITEKTUR'}
            </h2>
            <p className="mira-section-lead">
              {isEn
                ? 'Switch the target display per profile right from the top bar — from USB-HID hardware panels to borderless HDMI windows or a local tablet stream.'
                : 'Das Ziel-Display lässt sich pro Profil direkt in der oberen Leiste wechseln — vom USB-HID-Panel über rahmenlose HDMI-Fenster bis zum lokalen Tablet-Stream.'}
            </p>
          </div>

          <div className="mira-arch-grid">
            <div className="mira-displays-panel glass-panel">
              <div className="mira-panel-title-row">
                <Monitor size={18} strokeWidth={2} aria-hidden="true" />
                <h3 className="display-heading mira-h3">
                  {isEn ? 'SUPPORTED DISPLAYS' : 'UNTERSTÜTZTE DISPLAYS'}
                </h3>
              </div>

              <ul className="mira-spec-list">
                {MIRALITE_DISPLAYS.map((display) => (
                  <li key={display.id} className="mira-spec-item">
                    <div className="mira-spec-item-top">
                      <span className="mira-spec-name">
                        {isEn ? display.nameEn : display.nameDe}
                      </span>
                      <span className="mira-spec-transport">{display.transport}</span>
                    </div>
                    <p className="mira-spec-detail">
                      {isEn ? display.detailEn : display.detailDe}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mira-workflow-panel glass-panel">
              <div className="mira-panel-title-row">
                <SlidersHorizontal size={18} strokeWidth={2} aria-hidden="true" />
                <h3 className="display-heading mira-h3">
                  {isEn ? 'EDITOR, PROFILES & PROTOCOL' : 'EDITOR, PROFILE & PROTOKOLL'}
                </h3>
              </div>

              <ul className="mira-workflow-list">
                <li>
                  <strong>
                    {isEn ? 'Live 12×4 / 4×12 Grid Editor:' : 'Live 12×4 / 4×12 Grid-Editor:'}
                  </strong>{' '}
                  {isEn
                    ? 'Drag & drop widgets directly on the live preview with edge & corner resize handles, collision detection, and Ctrl+Z undo.'
                    : 'Widgets direkt auf der Live-Vorschau verschieben und skalieren — mit Kanten-/Eck-Handles, Kollisionsprüfung und Strg+Z-Undo.'}
                </li>
                <li>
                  <strong>{isEn ? 'Profiles & Carousel:' : 'Profile & Karussell:'}</strong>{' '}
                  {isEn
                    ? 'Keep separate layouts, themes, and widgets per profile (16 vector icons + custom colors). Includes 6 editable prebuilt pages plus unlimited custom pages.'
                    : 'Eigene Einstellungen, Themes und Layouts pro Profil (16 Vektor-Icons & freie Farben). Dazu 6 anpassbare Vorlagen-Seiten plus unbegrenzt eigene Seiten.'}
                </li>
                <li>
                  <strong>
                    {isEn ? 'Tray, Autostart & Demo Mode:' : 'Tray, Autostart & Demo-Mode:'}
                  </strong>{' '}
                  {isEn
                    ? 'Native Windows Registry / macOS LaunchAgent autostart, --minimized tray launch, close-to-tray, DE/EN live switching, and a hardware-free Demo Mode.'
                    : 'Autostart über Windows-Registry / macOS-LaunchAgent, --minimized im Tray, Close-to-Tray, DE/EN-Umschaltung und Demo-Mode zum Testen ohne Hardware.'}
                </li>
                <li>
                  <strong>
                    {isEn ? 'Open USB-HID Protocol:' : 'Offenes USB-HID-Protokoll:'}
                  </strong>{' '}
                  {isEn
                    ? 'Fully documented DRA 4:2:0 JPEG framing, brightness control, wake/sleep, and 5 s keepalive heartbeat.'
                    : 'Vollständig dokumentiertes DRA 4:2:0-JPEG-Framing, Helligkeitssteuerung, Wake/Sleep und 5s-Keepalive.'}{' '}
                  <a
                    href={MIRALITE_LINKS.protocolDoc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mira-inline-link"
                  >
                    PROTOCOL.md
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              </ul>

              <div className="mira-stack-strip" aria-label={isEn ? 'Core Rust crates' : 'Kern-Stack'}>
                <span className="mira-stack-chip">
                  <Cpu size={13} aria-hidden="true" />
                  <span>Rust 2021</span>
                </span>
                <span className="mira-stack-chip">egui / eframe</span>
                <span className="mira-stack-chip">tiny-skia</span>
                <span className="mira-stack-chip">
                  <Usb size={13} aria-hidden="true" />
                  <span>hidapi</span>
                </span>
                <span className="mira-stack-chip">rumqttc + rustls</span>
                <span className="mira-stack-chip">serialport</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Widgets & Plugin Registry */}
      <section
        id="widgets"
        className="mira-section"
        aria-labelledby="mira-widgets-heading"
      >
        <div className="container">
          <div
            ref={widgetsReveal.ref}
            className="mira-section-head reveal"
            data-reveal-ready={widgetsReveal.ready || undefined}
            data-visible={widgetsReveal.visible || undefined}
          >
            <h2 id="mira-widgets-heading" className="display-heading mira-h2">
              {isEn ? 'WIDGETS & PLUGINS' : 'WIDGETS & PLUGINS'}
            </h2>
            <p className="mira-section-lead">
              {isEn
                ? 'Core widgets work out of the box. Optional plugins like Bambu Lab LAN-MQTT or the WoW Bridge can be installed from MiraLite-Plugins with offline caching and HTTPS allowlist checks.'
                : 'Die Basis-Widgets laufen direkt nach dem Start. Optionale Plugins wie Bambu Lab LAN-MQTT oder die WoW-Bridge lassen sich über MiraLite-Plugins zuschalten — mit Offline-Cache und HTTPS-Allowlist.'}
            </p>
          </div>

          <div className="mira-widgets-split">
            <div
              className="mira-widget-list"
              role="tablist"
              aria-label={isEn ? 'Widget previews' : 'Widget-Vorschauen'}
            >
              {MIRALITE_WIDGETS.map((widget) => {
                const isSelected = widget.id === activeWidget.id;
                return (
                  <button
                    key={widget.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`mira-widget-tab${isSelected ? ' is-selected' : ''}`}
                    onClick={() => setActiveWidgetId(widget.id)}
                  >
                    <div className="mira-widget-tab-top">
                      <span className="mira-widget-tab-name">
                        {isEn ? widget.nameEn : widget.nameDe}
                      </span>
                      <span
                        className={`mira-widget-kind${widget.optional ? ' is-optional' : ''}`}
                      >
                        {widget.optional
                          ? isEn
                            ? 'Optional'
                            : 'Optional'
                          : isEn
                            ? 'Core'
                            : 'Basis'}
                      </span>
                    </div>
                    <span className="mira-widget-tab-short">
                      {isEn ? widget.shortEn : widget.shortDe}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mira-widget-stage glass-panel" role="tabpanel">
              <div className="mira-widget-frame">
                <img
                  key={activeWidget.id}
                  src={`${assetBase}${activeWidget.imagePath}`}
                  alt={isEn ? activeWidget.captionEn : activeWidget.captionDe}
                  width={1280}
                  height={480}
                  loading="lazy"
                  className="mira-widget-img"
                />
              </div>

              <div className="mira-widget-meta">
                <div className="mira-widget-meta-head">
                  <h3 className="display-heading mira-h3">
                    {isEn ? activeWidget.nameEn : activeWidget.nameDe}
                  </h3>
                  <span className="mira-widget-caption">
                    {isEn ? activeWidget.captionEn : activeWidget.captionDe}
                  </span>
                </div>

                <p className="mira-widget-detail">
                  {isEn ? activeWidget.detailEn : activeWidget.detailDe}
                </p>

                <div className="mira-widget-tags">
                  {activeWidget.tags.map((tag) => (
                    <span key={tag} className="mira-widget-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Quick Start & CLI */}
      <section
        id="quickstart"
        className="mira-section mira-section-last"
        aria-labelledby="mira-quickstart-heading"
      >
        <div className="container">
          <div
            ref={quickstartReveal.ref}
            className="mira-section-head reveal"
            data-reveal-ready={quickstartReveal.ready || undefined}
            data-visible={quickstartReveal.visible || undefined}
          >
            <h2 id="mira-quickstart-heading" className="display-heading mira-h2">
              QUICK START &amp; CLI
            </h2>
            <p className="mira-section-lead">
              {isEn
                ? 'Requires the Rust toolchain (cargo & rustc). On macOS, Xcode Command Line Tools suffice — native IOKit handles USB-HID with no extra drivers.'
                : 'Voraussetzung ist die Rust-Toolchain (cargo & rustc). Unter macOS reichen die Xcode Command Line Tools — USB-HID läuft nativ über IOKit ohne Zusatztreiber.'}
            </p>
          </div>

          <div className="mira-quickstart-grid">
            <div className="mira-terminal-card glass-panel">
              <div className="mira-terminal-bar">
                <div
                  className="mira-os-tabs"
                  role="group"
                  aria-label={isEn ? 'Select operating system' : 'Betriebssystem wählen'}
                >
                  <button
                    type="button"
                    className={`mira-os-tab${activeOs === 'windows' ? ' is-active' : ''}`}
                    aria-pressed={activeOs === 'windows'}
                    onClick={() => setActiveOs('windows')}
                  >
                    Windows (PowerShell)
                  </button>
                  <button
                    type="button"
                    className={`mira-os-tab${activeOs === 'macos' ? ' is-active' : ''}`}
                    aria-pressed={activeOs === 'macos'}
                    onClick={() => setActiveOs('macos')}
                  >
                    macOS
                  </button>
                </div>

                <button
                  type="button"
                  className="mira-copy-btn"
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

              <pre className="mira-code-block">
                <code>{quickstartCode}</code>
              </pre>
            </div>

            <div className="mira-flags-card glass-panel">
              <h3 className="display-heading mira-h3">
                {isEn ? 'CLI DIAGNOSTICS' : 'CLI-DIAGNOSE & FLAGS'}
              </h3>
              <dl className="mira-flags-list">
                {MIRALITE_CLI_FLAGS.map((item) => (
                  <div key={item.flag} className="mira-flag-row">
                    <dt>{item.flag}</dt>
                    <dd>{isEn ? item.descEn : item.descDe}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Bottom Navigation Strip */}
          <div className="mira-bottom-strip glass-panel">
            <a href={devHref} className="mira-back-link">
              <ArrowLeft size={15} strokeWidth={2.1} aria-hidden="true" />
              <span>{isEn ? 'All projects on dev.ryzone.de' : 'Alle Projekte auf dev.ryzone.de'}</span>
            </a>

            <div className="mira-bottom-links">
              <a
                href={MIRALITE_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mira-inline-link"
              >
                <GitHubGlyph size={15} />
                <span>julian-schulte/MiraLite</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={MIRALITE_LINKS.pluginsRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="mira-inline-link"
              >
                <span>MiraLite-Plugins</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
