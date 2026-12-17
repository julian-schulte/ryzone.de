import { useTranslation } from 'react-i18next';
import './PageLoader.css';

interface PageLoaderProps {
  exiting: boolean;
}

const CX = 160;
const CY = 160;
const OUTER_R = 104;
const INNER_R = 44;

const VERTICES = Array.from({ length: 6 }, (_, i) => {
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  return {
    x: CX + OUTER_R * Math.cos(angle),
    y: CY + OUTER_R * Math.sin(angle),
    ix: CX + INNER_R * Math.cos(angle),
    iy: CY + INNER_R * Math.sin(angle),
  };
});

const OUTER_HEX = VERTICES.map((v) => `${v.x.toFixed(1)},${v.y.toFixed(1)}`).join(' ');
const INNER_HEX = VERTICES.map((v) => `${v.ix.toFixed(1)},${v.iy.toFixed(1)}`).join(' ');

export function PageLoader({ exiting }: PageLoaderProps) {
  const { t } = useTranslation();

  return (
    <div
      className={`page-loader${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={t('ladeRyzoneHub', 'Lade RYZONE Hub')}
    >
      <div className="page-loader-grid" aria-hidden="true" />

      <div className="page-loader-inner">
        <div className="loader-hex-wrap" aria-hidden="true">
          <div className="loader-hex-glow" />

          <svg viewBox="0 0 320 320" className="loader-hex-svg" fill="none">
            <circle cx={CX} cy={CY} r={138} className="loader-orbit-ring" />
            <polygon points={OUTER_HEX} className="loader-hex-base" />

            {VERTICES.map((v, i) => (
              <g key={i}>
                <line
                  x1={v.ix}
                  y1={v.iy}
                  x2={v.x}
                  y2={v.y}
                  className="loader-spoke"
                  style={{ animationDelay: `${i * 160}ms` }}
                />
                <circle
                  cx={v.x}
                  cy={v.y}
                  r={5.5}
                  className="loader-node-dot"
                  style={{ animationDelay: `${i * 160}ms` }}
                />
              </g>
            ))}

            <polygon points={OUTER_HEX} className="loader-hex-track" />
            <polygon points={OUTER_HEX} className="loader-hex-trace" />
            <polygon points={INNER_HEX} className="loader-core-hex" />
          </svg>

          <img
            src="./brand/ryzone-ico-green.svg"
            alt=""
            width={44}
            height={44}
            className="loader-core-mark"
          />
        </div>

        <div className="loader-meta">
          <span className="display-heading loader-brand">
            {t('ryzoneHub', 'RYZONE HUB')}
          </span>
          <span className="loader-status-text">
            {t('ladeRyzoneHub', 'Lade RYZONE Hub')}
          </span>
          <span className="loader-bar" aria-hidden="true">
            <span className="loader-bar-fill" />
          </span>
        </div>
      </div>
    </div>
  );
}
