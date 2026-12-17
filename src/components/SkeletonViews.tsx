import { useTranslation } from 'react-i18next';
import { ZONES } from '../data/zones';
import './SubdomainPortal.css';
import './VisionSection.css';
import './ContactSection.css';
import './SkeletonViews.css';

export function HubGridSkeleton() {
  const { t } = useTranslation();

  return (
    <section
      id="hub"
      className="portal-section skeleton-section"
      aria-busy="true"
      aria-label={t('inhalteWerdenGeladen', 'Inhalte werden geladen')}
    >
      <div className="container">
        <div className="section-header">
          <div className="skel skel-h2" />
          <div className="skel skel-lead" />
        </div>

        <div className="portal-bento-grid">
          {ZONES.map((zone) => (
            <div
              key={zone.id}
              className={`portal-card glass-panel skel-card is-span-${zone.span}`}
            >
              <div className="portal-card-body">
                <div className="portal-card-top">
                  <div className="portal-card-identity">
                    <div className="skel skel-icon-box" />
                    <div className="skel skel-host" />
                  </div>
                  <div className="skel skel-circle" />
                </div>

                <div className="portal-card-copy">
                  <div className="skel skel-title" />
                  <div className="skel skel-line" />
                  <div className="skel skel-line skel-line-short" />
                </div>

                <div className="portal-card-footer">
                  <div className="skel-tags-row">
                    <div className="skel skel-tag" />
                    <div className="skel skel-tag" />
                    <div className="skel skel-tag" />
                    <div className="skel skel-tag skel-tag-sm" />
                  </div>
                  <div className="skel skel-cta" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSkeleton() {
  const { t } = useTranslation();

  return (
    <section
      id="ueber"
      className="about-section skeleton-section"
      aria-busy="true"
      aria-label={t('inhalteWerdenGeladen', 'Inhalte werden geladen')}
    >
      <div className="container about-grid">
        <div className="about-portrait glass-panel">
          <div className="skel skel-portrait" />
        </div>

        <div className="about-content">
          <div className="skel skel-h2 skel-h2-sm" />
          <div className="skel skel-line" />
          <div className="skel skel-line skel-line-short" />
          <div className="skel skel-line" />

          <div className="profile-card glass-panel skel-profile-card">
            <div className="skel-profile-head">
              <div className="skel skel-mini-icon" />
              <div className="skel skel-host" />
            </div>
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="skel-profile-row">
                <div className="skel skel-profile-dt" />
                <div className="skel skel-profile-dd" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSkeleton() {
  const { t } = useTranslation();

  return (
    <section
      id="kontakt"
      className="contact-section skeleton-section"
      aria-busy="true"
      aria-label={t('inhalteWerdenGeladen', 'Inhalte werden geladen')}
    >
      <div className="container contact-grid">
        <div className="contact-intro">
          <div className="skel skel-h2 skel-h2-sm" />
          <div className="skel skel-line" />
          <div className="skel skel-line skel-line-short" />
          <div className="skel skel-direct-box" />
        </div>

        <div className="contact-form glass-panel">
          <div className="contact-row-two">
            <div className="skel skel-input" />
            <div className="skel skel-input" />
          </div>
          <div className="skel skel-input" />
          <div className="skel skel-textarea" />
          <div className="skel skel-captcha" />
          <div className="skel skel-button" />
        </div>
      </div>
    </section>
  );
}
