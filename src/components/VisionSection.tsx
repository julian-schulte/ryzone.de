import { Camera } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';
import './VisionSection.css';

export function VisionSection() {
  const { t } = useTranslation();
  const { ref, ready, visible } = useReveal<HTMLElement>(0.15);

  const profileFacts = [
    { label: t('name', 'Name'), value: 'Julian (RYZO)' },
    {
      label: t('bereiche', 'Bereiche'),
      value: t('profileAreasValue', 'Code, Hardware, 3D-Druck, Design, Audio & Gaming'),
    },
    {
      label: t('werkbank', 'Werkbank'),
      value: t('profileWorkbenchValue', 'Editor, CAD, 3D-Drucker, Homelab & DAW'),
    },
    {
      label: t('standort', 'Standort'),
      value: t('profileLocationValue', '[Ort ergänzen]'),
    },
    {
      label: t('aktuell', 'Aktuell'),
      value: t('profileCurrentValue', '[Aktuelles Projekt ergänzen]'),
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
        <div className="about-portrait glass-panel">
          <div
            className="portrait-frame"
            role="img"
            aria-label={t(
              'platzhalterFurEinPortraitfotoVonRyzo',
              'Platzhalter für ein Portraitfoto von RYZO',
            )}
          >
            <svg
              className="portrait-blueprint"
              viewBox="0 0 320 400"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
                <line x1="80" y1="0" x2="80" y2="400" />
                <line x1="160" y1="0" x2="160" y2="400" />
                <line x1="240" y1="0" x2="240" y2="400" />
                <line x1="0" y1="100" x2="320" y2="100" />
                <line x1="0" y1="200" x2="320" y2="200" />
                <line x1="0" y1="300" x2="320" y2="300" />
              </g>
              <g stroke="#00FE00" strokeOpacity="0.42" strokeWidth="1.5" strokeLinecap="round">
                <path d="M22 44 V22 H44" />
                <path d="M298 44 V22 H276" />
                <path d="M22 356 V378 H44" />
                <path d="M298 356 V378 H276" />
              </g>
              <circle
                cx="160"
                cy="168"
                r="58"
                stroke="#00FE00"
                strokeOpacity="0.22"
                strokeDasharray="4 6"
              />
            </svg>

            <div className="portrait-placeholder-content">
              <span className="portrait-icon-wrap">
                <Camera size={24} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="display-heading portrait-placeholder-title">
                {t('fotoplatzhalter', 'FOTO-PLATZHALTER')}
              </span>
              <span className="portrait-placeholder-sub">
                {t('portraitVonJulianRyzo', '4:5 Portrait von Julian / RYZO')}
              </span>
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
                src="./brand/ryzone-ico-green.svg"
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
                  <dd className="profile-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
