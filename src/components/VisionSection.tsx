import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ZONES } from '../data/zones';
import { useReveal } from '../hooks/useReveal';
import { getAssetBase, getZoneHref, isLocalPreview } from '../utils/zoneRouting';
import './VisionSection.css';

export function VisionSection() {
  const { t, i18n } = useTranslation();
  const isEn = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en');
  const assetBase = getAssetBase();
  const localPreview = isLocalPreview();
  const { ref, ready, visible } = useReveal<HTMLElement>(0.15);

  const profileFacts: Array<{ label: string; value: string; href?: string }> = [
    { label: t('name', 'Name'), value: 'Julian (RYZO)' },
    {
      label: t('bereiche', 'Bereiche'),
      value: t('profileAreasValue', 'Code, Hardware, 3D-Druck, Design, Audio & Gaming'),
    },
    {
      label: t('werkbank', 'Werkbank'),
      value: t('profileWorkbenchValue', 'Code-Editor, CAD, Bambu Lab, Homelab & DAW'),
    },
    {
      label: t('aktuell', 'Aktuell'),
      value: t(
        'profileCurrentValue',
        'MiraLite (Rust Desk Display Controller) & AGY TEMPLATES',
      ),
    },
    {
      label: 'GitHub',
      value: 'github.com/julian-schulte',
      href: 'https://github.com/julian-schulte',
    },
  ];

  return (
    <section
      id="ueber"
      ref={ref}
      className="about-section reveal"
      data-reveal-ready={ready || undefined}
      data-visible={visible || undefined}
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <div className="about-monogram glass-panel">
          <div className="monogram-frame">
            <svg
              className="portrait-blueprint"
              viewBox="0 0 320 400"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#ffffff" strokeOpacity="0.055" strokeWidth="1">
                <line x1="80" y1="0" x2="80" y2="400" />
                <line x1="160" y1="0" x2="160" y2="400" />
                <line x1="240" y1="0" x2="240" y2="400" />
                <line x1="0" y1="100" x2="320" y2="100" />
                <line x1="0" y1="200" x2="320" y2="200" />
                <line x1="0" y1="300" x2="320" y2="300" />
              </g>
              <g stroke="#00FE00" strokeOpacity="0.38" strokeWidth="1.5" strokeLinecap="round">
                <path d="M22 44 V22 H44" />
                <path d="M298 44 V22 H276" />
                <path d="M22 356 V378 H44" />
                <path d="M298 356 V378 H276" />
              </g>
              <polygon
                points="160,82 224,119 224,193 160,230 96,193 96,119"
                stroke="#00FE00"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <circle
                cx="160"
                cy="156"
                r="86"
                stroke="#ffffff"
                strokeOpacity="0.09"
                strokeDasharray="4 7"
              />
            </svg>

            <div className="monogram-content">
              <div className="monogram-crest">
                <img
                  src={`${assetBase}brand/ryzone-ico-green.svg`}
                  alt="RYZONE"
                  width={54}
                  height={54}
                />
              </div>

              <div className="monogram-identity">
                <span className="display-heading monogram-title">RYZONE LAB</span>
                <span className="monogram-sub">
                  {isEn ? '6 Zones · 1 Workbench' : '6 Zonen · 1 Werkbank'}
                </span>
              </div>

              <div className="monogram-zones" aria-label={t('alleRyzones', 'Alle RYZONES')}>
                {ZONES.map((z) => (
                  <a
                    key={z.id}
                    href={getZoneHref(z)}
                    target={localPreview ? undefined : '_blank'}
                    rel={localPreview ? undefined : 'noopener noreferrer'}
                    className="monogram-zone-chip"
                  >
                    {z.slug}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="about-content">
          <h2 id="about-heading" className="display-heading about-title">
            {t('uberRyzo', 'ÜBER RYZO')}
          </h2>

          <p className="about-lead">
            {t(
              'hinterRyzoStecktJulianWasAlsEinzelnes',
              'Hinter RYZO steckt Julian. Was als einzelnes Hobby gestartet ist, hat sich über die Jahre auf sechs eigene Themenfelder verteilt, die am Schreibtisch oft direkt ineinandergreifen.',
            )}
          </p>

          <p className="about-body">
            {t(
              'einGehauseEntstehtImCadUndLandetAufDem',
              'Ein Gehäuse entsteht im CAD und landet auf dem 3D-Drucker, die Steuerung läuft auf einem Mikrocontroller im Heimnetz, und Musik, Schnitt oder Gameplay-Clips entstehen direkt nebenan.',
            )}
          </p>

          <div
            className="profile-card glass-panel"
            aria-label={t('steckbriefVonRyzo', 'Steckbrief von RYZO')}
          >
            <div className="profile-card-head">
              <img
                src={`${assetBase}brand/ryzone-ico-green.svg`}
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
              <span className="display-heading profile-card-title">
                {t('steckbrief', 'STECKBRIEF')}
              </span>
            </div>

            <dl className="profile-list">
              {profileFacts.map((fact) => (
                <div key={fact.label} className="profile-row">
                  <dt className="profile-label">{fact.label}</dt>
                  <dd className="profile-value">
                    {fact.href ? (
                      <a
                        href={fact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="profile-link"
                      >
                        <span>{fact.value}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
