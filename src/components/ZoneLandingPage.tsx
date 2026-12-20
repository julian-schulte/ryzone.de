import { ArrowDown, ArrowLeft, ArrowUpRight, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { ZoneItem } from '../data/zones';
import { useReveal } from '../hooks/useReveal';
import { getAgyTmplHref, getHubHref, isLocalPreview } from '../utils/zoneRouting';
import { DevPinnedProjects } from './DevPinnedProjects';
import { ZoneBlueprintBackdrop } from './ZoneBlueprintBackdrop';
import { ZoneIcon } from './ZoneIcon';
import './ZoneLandingPage.css';

interface ZoneLandingPageProps {
  zone: ZoneItem;
  isIntro: boolean;
  introKey: number;
  onReplayIntro: () => void;
}

export function ZoneLandingPage({
  zone,
  isIntro,
  introKey,
  onReplayIntro,
}: ZoneLandingPageProps) {
  const { t, i18n } = useTranslation();
  const isEn = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en');

  const overviewReveal = useReveal<HTMLDivElement>(0.12);
  const projectsReveal = useReveal<HTMLDivElement>(0.12);

  const isDevZone = zone.slug === 'dev';
  const localPreview = isLocalPreview();
  const subdomainPrefix = zone.host.replace(/\.ryzone\.de$/i, '');

  return (
    <div className="zone-landing">
      {/* Full-Viewport Animated Hero with Zone-Specific Blueprint Pattern */}
      <section
        id="top"
        className={`zone-hero-section${isIntro ? ' is-intro' : ''}`}
        aria-labelledby="zone-hero-heading"
      >
        <ZoneBlueprintBackdrop kind={zone.backdrop} introKey={introKey} />

        {/* Subtle Top-Right Replay Button (Desktop) */}
        <button
          type="button"
          className="zone-replay-btn"
          onClick={onReplayIntro}
          disabled={isIntro}
          tabIndex={isIntro ? -1 : 0}
          aria-label={t('introWiederholen', 'Intro wiederholen')}
        >
          <RotateCcw size={12} strokeWidth={2} aria-hidden="true" />
          <span>{t('introWiederholen', 'Intro wiederholen')}</span>
        </button>

        <div key={introKey} className="container zone-hero-content">
          {/* Animated Hexagonal Emblem Crest */}
          <div className="zone-hero-crest" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="zone-crest-svg">
              <circle cx="60" cy="60" r="54" className="zone-crest-orbit" fill="none" />
              <polygon
                points="60,10 103.3,35 103.3,85 60,110 16.7,85 16.7,35"
                className="zone-crest-hex-outer"
              />
              <polygon
                points="60,22 92.9,41 92.9,79 60,98 27.1,79 27.1,41"
                className="zone-crest-hex-inner"
              />
            </svg>
            <span className="zone-crest-icon">
              <ZoneIcon name={zone.icon} size={30} />
            </span>
          </div>

          {/* Animated Blueprint Status Eyebrow */}
          <div className="zone-hero-eyebrow">
            <span className="zone-eyebrow-dot" aria-hidden="true" />
            <span>{zone.blueprintCode}</span>
          </div>

          {/* Kinetic Animated Display Header */}
          <div className="zone-hero-title-wrap">
            <h1 id="zone-hero-heading" className="display-heading zone-hero-title">
              <span className="zone-title-prefix">{subdomainPrefix}</span>
              <span className="zone-title-domain">.RYZONE.DE</span>
            </h1>
            <span className="zone-hero-title-scan" aria-hidden="true" />
          </div>

          <p className="zone-hero-kicker">{zone.title}</p>

          {/* Animated Telemetry Hairline Divider */}
          <div className="zone-hero-rule" aria-hidden="true">
            <span className="zone-hero-rule-line" />
            <span className="zone-hero-rule-node" />
            <span className="zone-hero-rule-line" />
          </div>

          {/* Summary & Staggered Topic Tags */}
          <p className="zone-hero-summary">{zone.summary}</p>

          <ul
            className="zone-hero-tags"
            aria-label={t('themenInShortLabel', 'Themen in {{shortLabel}}', {
              shortLabel: zone.shortLabel,
            })}
          >
            {zone.tags.map((tag, idx) => (
              <li
                key={tag}
                className="zone-hero-tag"
                style={{ '--tag-idx': idx } as React.CSSProperties}
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Action Row */}
          <div className="zone-hero-actions">
            <a href="#projects" className="zone-btn-primary">
              <span>
                {isDevZone
                  ? isEn
                    ? 'View projects'
                    : 'Zu den Projekten'
                  : isEn
                    ? 'Explore zone'
                    : 'Bereich ansehen'}
              </span>
              <ArrowDown size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>

            {zone.featuredProject && (
              <a
                href={zone.featuredProject.host === 'agytmpl.ryzone.de' ? getAgyTmplHref() : zone.featuredProject.url}
                target={localPreview && zone.featuredProject.host === 'agytmpl.ryzone.de' ? undefined : '_blank'}
                rel={localPreview && zone.featuredProject.host === 'agytmpl.ryzone.de' ? undefined : 'noopener noreferrer'}
                className="zone-btn-accent"
              >
                <span>{zone.featuredProject.title}</span>
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
            )}

            <a href={getHubHref()} className="zone-btn-ghost">
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
              <span>{isEn ? 'Back to Hub' : 'Zum Hub'}</span>
            </a>
          </div>
        </div>

        {/* Minimal Bottom Scroll-Down Button */}
        <a
          href={isDevZone ? '#projects' : '#overview'}
          className="zone-scroll-btn"
          aria-label={
            isDevZone
              ? isEn
                ? 'Scroll to pinned projects'
                : 'Nach unten zu den gepinnten Projekten scrollen'
              : isEn
                ? 'Scroll to overview'
                : 'Nach unten zum Überblick scrollen'
          }
          title={
            isDevZone
              ? isEn
                ? 'Scroll to pinned projects'
                : 'Nach unten zu den gepinnten Projekten scrollen'
              : isEn
                ? 'Scroll to overview'
                : 'Nach unten zum Überblick scrollen'
          }
        >
          <ArrowDown size={18} strokeWidth={2.1} className="zone-scroll-icon" aria-hidden="true" />
        </a>
      </section>

      {isDevZone ? (
        <DevPinnedProjects />
      ) : (
        <>
          {/* Section 1: Focus Pillars */}
          <section id="overview" className="zone-section" aria-labelledby="zone-overview-heading">
            <div className="container">
              <div
                ref={overviewReveal.ref}
                className="section-header reveal"
                data-reveal-ready={overviewReveal.ready || undefined}
                data-visible={overviewReveal.visible || undefined}
              >
                <h2 id="zone-overview-heading" className="display-heading">
                  {isEn ? 'FOCUS AREAS' : 'FOKUS & THEMEN'}
                </h2>
                <p>{zone.compactDetail}</p>
              </div>

              <div className="zone-pillars-grid">
                {zone.highlights.map((item, idx) => (
                  <article
                    key={item.title}
                    className="zone-pillar-card glass-panel"
                  >
                    <div className="zone-pillar-head">
                      <span className="zone-pillar-index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="zone-pillar-dot" aria-hidden="true" />
                    </div>
                    <h3 className="display-heading zone-pillar-title">{item.title}</h3>
                    <p className="zone-pillar-desc">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: Projects & Modular Showcase Slots */}
          <section id="projects" className="zone-section zone-section-last" aria-labelledby="zone-projects-heading">
            <div className="container">
              <div
                ref={projectsReveal.ref}
                className="section-header reveal"
                data-reveal-ready={projectsReveal.ready || undefined}
                data-visible={projectsReveal.visible || undefined}
              >
                <h2 id="zone-projects-heading" className="display-heading">
                  {isEn ? 'PROJECTS & LABS' : 'PROJEKTE & INHALTE'}
                </h2>
                <p>
                  {isEn
                    ? `Projects, notes, and builds for ${zone.host} will be added here step by step.`
                    : `Hier kommen nach und nach eigene Projekte, Notizen und Builds für ${zone.host} hin.`}
                </p>
              </div>

              <div className="zone-projects-grid">
                {zone.featuredProject && (
                  <a
                    href={zone.featuredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zone-project-card zone-project-featured glass-panel"
                  >
                    <div className="zone-project-top">
                      <span className="zone-project-badge is-live">
                        <Sparkles size={13} aria-hidden="true" />
                        <span>{zone.featuredProject.badge}</span>
                      </span>
                      <span className="zone-project-host">{zone.featuredProject.host}</span>
                    </div>
                    <h3 className="display-heading zone-project-title">
                      {zone.featuredProject.title}
                    </h3>
                    <p className="zone-project-desc">{zone.featuredProject.description}</p>
                    <span className="zone-project-cta">
                      <span>{isEn ? 'Open project' : 'Projekt öffnen'}</span>
                      <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </a>
                )}

                <div className="zone-project-card zone-project-wip glass-panel">
                  <div className="zone-project-top">
                    <span className="zone-project-badge">
                      <Layers size={13} aria-hidden="true" />
                      <span>{isEn ? 'In Progress' : 'In Arbeit'}</span>
                    </span>
                    <span className="zone-project-host">{zone.host}</span>
                  </div>
                  <h3 className="display-heading zone-project-title">
                    {isEn ? 'WORK IN PROGRESS' : 'IN ARBEIT'}
                  </h3>
                  <p className="zone-project-desc">
                    {isEn
                      ? 'I am currently putting together the first projects and notes for this section. Feel free to reach out via the contact form if you have any questions.'
                      : 'Für diesen Bereich sammle und dokumentiere ich gerade die ersten Projekte. Wenn du Fragen hast, schreib mir gerne kurz über das Kontaktformular.'}
                  </p>
                  <a href={getHubHref('kontakt')} className="zone-project-cta">
                    <span>{isEn ? 'Get in touch' : 'Kurz schreiben'}</span>
                    <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
