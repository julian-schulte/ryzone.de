import { ArrowRight, ArrowUpRight, Pin, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  DEV_PINNED_PROJECTS,
  GITHUB_PROFILE_URL,
  type DevPinnedProject,
  type ProjectPreviewKind,
} from '../data/devProjects';
import { useReveal } from '../hooks/useReveal';
import {
  getAgyTmplHref,
  getAssetBase,
  getDevProductHref,
  getHubHref,
  isLocalPreview,
} from '../utils/zoneRouting';
import './DevPinnedProjects.css';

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

function ProjectPreviewStage({ project }: { project: DevPinnedProject }) {
  const assetBase = getAssetBase();

  if (project.videoSrc) {
    return (
      <div className="dev-preview-frame">
        <video
          src={project.videoSrc}
          className="dev-preview-video"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    );
  }

  return (
    <div className="dev-preview-frame" aria-hidden="true">
      <div className="dev-preview-chrome">
        <span className="dev-preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="dev-preview-path">{project.repoPath}</span>
        <span className="dev-preview-live-tag">PREVIEW</span>
      </div>

      {project.previewKind === 'crimsontree' && project.previewImage ? (
        <div className="dev-scene dev-scene-crimsontree">
          <div className="dev-scene-grid-bg" />
          <div className="ct-card-window">
            <div className="ct-card-window-head">
              <span>CRIMSONTREE v0.2.0 // D3D12 + DIRECTWRITE</span>
              <span className="ct-card-lang-tag">BLOOD v0.0.28</span>
            </div>
            <img
              src={`${assetBase}${project.previewImage}`}
              alt=""
              width={1360}
              height={840}
              className="ct-card-screen"
            />
          </div>
        </div>
      ) : project.previewKind === 'miralite' && project.previewImage ? (
        <div className="dev-scene dev-scene-miralite">
          <div className="dev-scene-grid-bg" />
          <div className="mira-card-bezel">
            <div className="mira-card-bezel-head">
              <span>MIRABOX D69 // 1280×480</span>
              <span className="mira-card-theme-tag">RYZONE ORIGINAL</span>
            </div>
            <img
              src={`${assetBase}${project.previewImage}`}
              alt=""
              width={1280}
              height={480}
              className="mira-card-screen"
            />
          </div>
        </div>
      ) : (
        <PreviewScene kind={project.previewKind} />
      )}
    </div>
  );
}

function PreviewScene({ kind }: { kind: ProjectPreviewKind }) {
  if (kind === 'agytmpl') {
    return (
      <div className="dev-scene dev-scene-agytmpl">
        <div className="dev-scene-grid-bg" />

        {/* Animated Registry Catalog Tabs */}
        <div className="agy-demo-topbar">
          <span className="agy-demo-brand">AGY // REGISTRY</span>
          <div className="agy-demo-tabs">
            <span className="agy-demo-tab agy-tab-1">Skills</span>
            <span className="agy-demo-tab agy-tab-2">Agents</span>
            <span className="agy-demo-tab agy-tab-3">MCPs</span>
            <span className="agy-demo-tab agy-tab-4">Hooks</span>
          </div>
        </div>

        {/* Animated Component Cards Grid */}
        <div className="agy-demo-cards">
          <div className="agy-demo-card agy-card-1">
            <span className="agy-card-tag">SKILL</span>
            <span className="agy-card-name">frontend-design</span>
            <span className="agy-card-bar" />
          </div>
          <div className="agy-demo-card agy-card-2">
            <span className="agy-card-tag">AGENT</span>
            <span className="agy-card-name">security-auditor</span>
            <span className="agy-card-bar" />
          </div>
          <div className="agy-demo-card agy-card-3">
            <span className="agy-card-tag">MCP</span>
            <span className="agy-card-name">chrome-devtools</span>
            <span className="agy-card-bar" />
          </div>
        </div>

        {/* Animated CLI Quick-Install Stream */}
        <div className="agy-demo-cli">
          <div className="agy-cli-row">
            <Terminal size={12} className="agy-cli-icon" />
            <span className="agy-cli-cmd">
              npx agy-templates --skill frontend-design --yes
            </span>
          </div>
          <div className="agy-cli-progress-track">
            <span className="agy-cli-progress-fill" />
          </div>
          <div className="agy-cli-status">
            <span className="agy-cli-ok">✓ 3 components synced to .agent/</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dev-scene dev-scene-bambu">
      <div className="dev-scene-grid-bg" />

      <div className="bambu-demo-layout">
        {/* Left: Animated Python CLI Input Stream */}
        <div className="bambu-demo-terminal">
          <div className="bambu-term-line bambu-line-1">
            <span className="bambu-prompt">$</span> python main.py
          </div>
          <div className="bambu-term-line bambu-line-2">
            <span className="bambu-key">Filament:</span> 142g PLA Matte
          </div>
          <div className="bambu-term-line bambu-line-3">
            <span className="bambu-key">Duration:</span> 4h 20m · 0.38 €/kWh
          </div>
          <div className="bambu-term-line bambu-line-4">
            <span className="bambu-key">Buffer / Margin:</span> +10% / +25%
          </div>
          <div className="bambu-term-valid">✓ Input validation passed</div>
        </div>

        {/* Right: Animated 3D Cost Breakdown Telemetry */}
        <div className="bambu-demo-metrics">
          <div className="bambu-bar-item">
            <div className="bambu-bar-head">
              <span>Material</span>
              <span>3.55 €</span>
            </div>
            <div className="bambu-bar-track">
              <span className="bambu-bar-fill bambu-fill-1" />
            </div>
          </div>

          <div className="bambu-bar-item">
            <div className="bambu-bar-head">
              <span>Energy</span>
              <span>0.92 €</span>
            </div>
            <div className="bambu-bar-track">
              <span className="bambu-bar-fill bambu-fill-2" />
            </div>
          </div>

          <div className="bambu-bar-item">
            <div className="bambu-bar-head">
              <span>Labor + Margin</span>
              <span>6.93 €</span>
            </div>
            <div className="bambu-bar-track">
              <span className="bambu-bar-fill bambu-fill-3" />
            </div>
          </div>

          <div className="bambu-total-pill">
            <span className="bambu-total-label">TOTAL PRINT COST</span>
            <span className="bambu-total-val">11.40 €</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DevPinnedProjects() {
  const { i18n } = useTranslation();
  const localPreview = isLocalPreview();
  const isEn = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en');

  const headerReveal = useReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="projects"
      className="dev-pinned-section"
      aria-labelledby="dev-pinned-heading"
    >
      <div className="container">
        <div
          ref={headerReveal.ref}
          className="dev-pinned-header reveal"
          data-reveal-ready={headerReveal.ready || undefined}
          data-visible={headerReveal.visible || undefined}
        >
          <div className="dev-pinned-header-copy">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="dev-github-pill"
            >
              <GitHubGlyph size={14} />
              <span>PINNED // GITHUB.COM/JULIAN-SCHULTE</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <h2 id="dev-pinned-heading" className="display-heading dev-pinned-title">
              {isEn ? 'PINNED PROJECTS' : 'ANGEPINNTE PROJEKTE'}
            </h2>
            <p className="dev-pinned-lead">
              {isEn
                ? 'The projects currently pinned on my GitHub profile, each with a short preview, a brief overview, and the tools and languages used.'
                : 'Die Projekte, die aktuell auf meinem GitHub-Profil angepinnt sind. Zu jedem Projekt gibt es eine kurze Vorschau, eine knappe Beschreibung und den verwendeten Tech-Stack.'}
            </p>
          </div>
        </div>

        <div className="dev-pinned-grid">
          {DEV_PINNED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`dev-project-card glass-panel${project.featured ? ' is-featured' : ''}`}
            >
              <ProjectPreviewStage project={project} />

              <div className="dev-project-body">
                <div className="dev-project-meta">
                  <span
                    className={`dev-project-badge${project.liveUrl || project.productSlug ? ' is-live' : ''}`}
                  >
                    <Pin size={12} aria-hidden="true" />
                    <span>{isEn ? project.badgeEn : project.badgeDe}</span>
                  </span>
                  <span className="dev-project-repo">{project.repoName}</span>
                </div>

                <h3 className="display-heading dev-project-name">{project.title}</h3>

                <p className="dev-project-desc">
                  {isEn ? project.descriptionEn : project.descriptionDe}
                </p>

                <div
                  className="dev-project-labels"
                  aria-label={isEn ? 'Tech stack and tools' : 'Sprachen, Tools und Tech-Stack'}
                >
                  {project.labels.map((label) => (
                    <span
                      key={label.name}
                      className={`dev-tech-label is-${label.kind}`}
                    >
                      {label.color && (
                        <span
                          className="dev-tech-dot"
                          style={{ backgroundColor: label.color }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{label.name}</span>
                    </span>
                  ))}
                </div>

                <div className="dev-project-actions">
                  {project.productSlug && (
                    <a
                      href={getDevProductHref(project.productSlug)}
                      className="dev-action-primary"
                    >
                      <span>{isEn ? 'Open product page' : 'Produktseite öffnen'}</span>
                      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveHost === 'agytmpl.ryzone.de' ? getAgyTmplHref() : project.liveUrl}
                      target={localPreview && project.liveHost === 'agytmpl.ryzone.de' ? undefined : '_blank'}
                      rel={localPreview && project.liveHost === 'agytmpl.ryzone.de' ? undefined : 'noopener noreferrer'}
                      className="dev-action-primary"
                    >
                      <span>{isEn ? 'Open live' : 'Live ansehen'}</span>
                      <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      project.liveUrl || project.productSlug
                        ? 'dev-action-secondary'
                        : 'dev-action-primary'
                    }
                  >
                    <GitHubGlyph size={15} />
                    <span>{isEn ? 'GitHub' : 'Auf GitHub'}</span>
                    <ArrowUpRight size={14} strokeWidth={2.1} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact GitHub Profile & Contact Footer Strip */}
        <div className="dev-more-bar glass-panel">
          <div className="dev-more-copy">
            <GitHubGlyph size={18} />
            <span>
              {isEn
                ? 'More scripts, tests, and work-in-progress projects are up on GitHub.'
                : 'Weitere Skripte, Tests und laufende Projekte liegen direkt auf GitHub.'}
            </span>
          </div>
          <div className="dev-more-links">
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="dev-more-link"
            >
              <span>{isEn ? 'All repositories' : 'Alle Repositories'}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={getHubHref('kontakt')} className="dev-more-link is-muted">
              <span>{isEn ? 'Contact' : 'Kontakt'}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
