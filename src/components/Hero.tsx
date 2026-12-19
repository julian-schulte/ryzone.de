import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ZONES, type ZoneItem } from '../data/zones';
import { ZoneIcon } from './ZoneIcon';
import './Hero.css';

const CX = 300;
const CY = 300;
const HEX_R = 166;
const INNER_R = 68;
const RAY_OUTER_R = 540;
const INTRO_DURATION_MS = 6950;

interface HexCornerGeom {
  vx: number;
  vy: number;
  leftPct: number;
  topPct: number;
  sectorPoints: string;
  edgePath: string;
  spokePath: string;
  blueprintRayPath: string;
  blueprintRayOutwardPath: string;
  tickX: number;
  tickY: number;
  badgeAlign: 'top' | 'right' | 'bottom' | 'left';
}

function buildHexGeometry(): HexCornerGeom[] {
  const vertices = Array.from({ length: 6 }, (_, i) => {
    const angle = ((-90 + i * 60) * Math.PI) / 180;
    return {
      x: CX + HEX_R * Math.cos(angle),
      y: CY + HEX_R * Math.sin(angle),
      angle,
    };
  });

  const midpoints = vertices.map((v, i) => {
    const next = vertices[(i + 1) % 6];
    return {
      x: (v.x + next.x) / 2,
      y: (v.y + next.y) / 2,
    };
  });

  const alignments: HexCornerGeom['badgeAlign'][] = [
    'top',
    'right',
    'right',
    'bottom',
    'left',
    'left',
  ];

  return vertices.map((v, i) => {
    const prevMid = midpoints[(i + 5) % 6];
    const nextMid = midpoints[i];
    const innerX = CX + INNER_R * Math.cos(v.angle);
    const innerY = CY + INNER_R * Math.sin(v.angle);
    const rayEndX = CX + RAY_OUTER_R * Math.cos(v.angle);
    const rayEndY = CY + RAY_OUTER_R * Math.sin(v.angle);
    const tickX = CX + 296 * Math.cos(v.angle);
    const tickY = CY + 296 * Math.sin(v.angle);

    return {
      vx: v.x,
      vy: v.y,
      leftPct: (v.x / 600) * 100,
      topPct: (v.y / 600) * 100,
      sectorPoints: `${CX},${CY} ${prevMid.x.toFixed(1)},${prevMid.y.toFixed(1)} ${v.x.toFixed(1)},${v.y.toFixed(1)} ${nextMid.x.toFixed(1)},${nextMid.y.toFixed(1)}`,
      edgePath: `M ${prevMid.x.toFixed(1)} ${prevMid.y.toFixed(1)} L ${v.x.toFixed(1)} ${v.y.toFixed(1)} L ${nextMid.x.toFixed(1)} ${nextMid.y.toFixed(1)}`,
      spokePath: `M ${innerX.toFixed(1)} ${innerY.toFixed(1)} L ${v.x.toFixed(1)} ${v.y.toFixed(1)}`,
      blueprintRayPath: `M ${rayEndX.toFixed(1)} ${rayEndY.toFixed(1)} L ${v.x.toFixed(1)} ${v.y.toFixed(1)}`,
      blueprintRayOutwardPath: `M ${v.x.toFixed(1)} ${v.y.toFixed(1)} L ${rayEndX.toFixed(1)} ${rayEndY.toFixed(1)}`,
      tickX,
      tickY,
      badgeAlign: alignments[i],
    };
  });
}

const HEX_GEOM = buildHexGeometry();
const OUTER_HEX_POINTS = HEX_GEOM.map((g) => `${g.vx.toFixed(1)},${g.vy.toFixed(1)}`).join(' ');
const INNER_HEX_POINTS = Array.from({ length: 6 }, (_, i) => {
  const angle = ((-90 + i * 60) * Math.PI) / 180;
  return `${(CX + INNER_R * Math.cos(angle)).toFixed(1)},${(CY + INNER_R * Math.sin(angle)).toFixed(1)}`;
}).join(' ');

function shouldPlayDesktopIntro(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
}

export function Hero() {
  const { t } = useTranslation();
  const hexZones: ZoneItem[] = ZONES.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isIntro, setIsIntro] = useState<boolean>(shouldPlayDesktopIntro);
  const activeZone = activeIndex !== null ? hexZones[activeIndex] : null;

  useEffect(() => {
    if (!isIntro) return;
    const timer = window.setTimeout(() => {
      setIsIntro(false);
    }, INTRO_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isIntro]);

  return (
    <section
      id="top"
      className={`hero-section${isIntro ? ' is-intro' : ''}`}
      aria-label={t('ryzoneHubStartbereich', 'RYZONE Hub Startbereich')}
    >
      <h1 className="sr-only">
        {t('zentralerHubFurAlleRyzones', 'Zentraler Hub für alle RYZONES')}
      </h1>

      {/* Dynamic Blueprint Backdrop centered on the full-viewport canvas */}
      <div className="hero-blueprint-backdrop" aria-hidden="true">
        <div className="hero-blueprint-grid" />
        <div className="hero-blueprint-scan" />
      </div>

      <div className="hero-canvas">
        {/* Centered Interactive 6-Corner RYZONE Hexagon */}
        <div
          className={`hero-hex-stage${activeIndex !== null ? ' has-active' : ''}${isIntro ? ' is-intro' : ''}`}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <div className="hero-hex-ambient" aria-hidden="true" />

          {/* Desktop Intro Phase 1-2: Full RYZONE Lockup morphing cleanly into centered Green Icon Mark */}
          {isIntro && (
            <div className="hero-intro-morph" aria-hidden="true">
              <svg
                viewBox="0 0 13433 3850"
                className="hero-intro-logo-svg"
                style={{ fillRule: 'evenodd', clipRule: 'evenodd', strokeLinejoin: 'round', strokeMiterlimit: 2 }}
              >
                <g className="hero-intro-wordmark">
                  <g transform="matrix(1,0,0,1,-5327,-7388)">
                    <g transform="matrix(6.715868,0,0,1.924206,5327.64888,7388.80814)">
                      <g transform="matrix(0.148901,0,0,0.519695,-502.994594,12788.831076)">
                        <path
                          d="M16714.255,-21634.393L15413.51,-21634.393L15413.51,-23753.882L16684.543,-23753.882L16684.543,-23341.209L15991.252,-23341.209L15991.252,-22908.728L16588.803,-22908.728L16588.803,-22496.054L15991.252,-22496.054L15991.252,-22047.066L16714.255,-22047.066L16714.255,-21634.393ZM11940.452,-22043.765L11940.452,-23344.51C11940.452,-23467.762 11977.318,-23566.804 12051.049,-23641.635C12124.78,-23716.466 12249.682,-23753.882 12425.756,-23753.882L12914.361,-23753.882C13090.435,-23753.882 13215.337,-23716.466 13289.068,-23641.635C13362.799,-23566.804 13399.665,-23467.762 13399.665,-23344.51L13399.665,-22043.765C13399.665,-21920.513 13362.799,-21821.471 13289.068,-21746.64C13215.337,-21671.809 13090.435,-21634.393 12914.361,-21634.393L12425.756,-21634.393C12249.682,-21634.393 12124.78,-21671.809 12051.049,-21746.64C11977.318,-21821.471 11940.452,-21920.513 11940.452,-22043.765ZM12739.388,-23341.209L12600.729,-23341.209C12572.117,-23341.209 12551.209,-23335.156 12538.003,-23323.051C12524.798,-23310.946 12518.195,-23292.789 12518.195,-23268.578L12518.195,-22119.696C12518.195,-22095.486 12524.798,-22077.329 12538.003,-22065.224C12551.209,-22053.119 12572.117,-22047.066 12600.729,-22047.066L12739.388,-22047.066C12768,-22047.066 12788.908,-22053.119 12802.114,-22065.224C12815.32,-22077.329 12821.922,-22095.486 12821.922,-22119.696L12821.922,-23268.578C12821.922,-23292.789 12815.32,-23310.946 12802.114,-23323.051C12788.908,-23335.156 12768,-23341.209 12739.388,-23341.209ZM10352.486,-22047.066L11148.12,-23341.209L10395.404,-23341.209L10395.404,-23753.882L11752.274,-23753.882L11752.274,-23341.209L10956.64,-22047.066L11729.164,-22047.066L11729.164,-21634.393L10352.486,-21634.393L10352.486,-22047.066ZM9190.399,-22322.391L8606.054,-23753.882L9197.002,-23753.882L9474.318,-22859.207L9731.826,-23753.882L10319.472,-23753.882L9768.141,-22327.813L9768.141,-21634.393L9190.399,-21634.393L9190.399,-22322.391ZM7750.995,-22387.109L7750.995,-21634.393L7173.253,-21634.393L7173.253,-23753.882L8153.764,-23753.882C8329.838,-23753.882 8454.74,-23716.466 8528.471,-23641.635C8602.202,-23566.804 8639.067,-23467.762 8639.067,-23344.51L8639.067,-22796.48C8639.067,-22673.229 8602.202,-22574.187 8528.471,-22499.356C8486.92,-22457.185 8429.118,-22426.897 8355.065,-22408.491L8744.712,-21634.393L8124.051,-21634.393L7788.108,-22387.109L7750.995,-22387.109ZM7750.995,-23341.209L7750.995,-22779.973L7978.79,-22779.973C8007.402,-22779.973 8028.311,-22786.026 8041.517,-22798.131C8054.722,-22810.236 8061.325,-22828.394 8061.325,-22852.604L8061.325,-23268.578C8061.325,-23292.789 8054.722,-23310.946 8041.517,-23323.051C8028.311,-23335.156 8007.402,-23341.209 7978.79,-23341.209L7750.995,-23341.209ZM14621.177,-23753.882L15149.399,-23753.882L15149.399,-21634.393L14654.191,-21634.393L14182.093,-22746.96L14182.093,-21634.393L13653.871,-21634.393L13653.871,-23753.882L14149.079,-23753.882L14621.177,-22621.507L14621.177,-23753.882Z"
                          fill="#ffffff"
                        />
                      </g>
                    </g>
                  </g>
                </g>
                <g className="hero-intro-mark">
                  <g transform="matrix(1,0,0,1,-5327,-7388)">
                    <g transform="matrix(6.715868,0,0,1.924206,5327.64888,7388.80814)">
                      <g transform="matrix(0.193331,0,0,0.674766,1683.003139,-1797.263606)">
                        <g transform="matrix(0.755,0,0,0.755,-37560.075301,-36715.438259)">
                          <path
                            d="M39790.871,55899.899L38315.695,55048.205L38315.695,53344.579L38933.796,53701.988L38933.796,54691.344L39790.752,55186.108L39790.871,55899.899ZM39966.246,55186.414L40823.732,54691.344L40823.732,53701.988L41441.834,53344.579L41441.834,55048.205L39966.365,55900.067L39966.246,55186.414ZM38403.505,53192.631L39878.764,52340.889L41354.024,53192.631L40736.396,53549.765L39878.764,53054.612L39021.133,53549.765L38403.505,53192.631Z"
                            fill="#00fe00"
                          />
                        </g>
                        <g transform="matrix(0.746885,0,0,0.746885,-11456.458826,1073.866121)">
                          <path
                            d="M5421.033,4204.836L5421.033,4544.764C5401.819,4547.776 5382.128,4549.34 5362.075,4549.34C5342.021,4549.34 5322.33,4547.776 5303.116,4544.764L5303.116,4204.836L5009.921,4032.79C5024.515,3995.697 5044.803,3961.458 5069.707,3931.154L5362.075,4102.714L5654.442,3931.154C5679.346,3961.458 5699.635,3995.697 5714.228,4032.79L5421.033,4204.836Z"
                            fill="#00fe00"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </svg>
            </div>
          )}

          <svg
            viewBox="0 0 600 600"
            className="hero-hex-svg"
            role="img"
            aria-label={t('interaktivesRyzoneHexagonMitSechsZonen', 'Interaktives RYZONE Hexagon mit sechs Zonen')}
          >
            <defs>
              <radialGradient id="hexSectorGlow" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#00FE00" stopOpacity="0.32" />
                <stop offset="70%" stopColor="#00FE00" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#00FE00" stopOpacity="0.04" />
              </radialGradient>
              <filter id="hexGlowFilter" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Extended Blueprint Construction Rings & Calibration Crosshairs */}
            <g className="hex-blueprint-field" aria-hidden="true">
              <circle cx={CX} cy={CY} r={224} className="hex-orbit-ring" fill="none" />
              <circle cx={CX} cy={CY} r={296} className="hex-blueprint-ring-outer" fill="none" />
              <circle cx={CX} cy={CY} r={374} className="hex-blueprint-ring-far" fill="none" />

              {HEX_GEOM.map((g, i) => {
                const isActive = activeIndex === i;
                return (
                  <g
                    key={`bp-${i}`}
                    className={`hex-bp-axis${isActive ? ' is-active' : ''}`}
                    style={{ '--idx': i } as React.CSSProperties}
                  >
                    <path
                      d={isIntro ? g.blueprintRayOutwardPath : g.blueprintRayPath}
                      className="hex-bp-ray"
                    />
                    <path
                      d={g.blueprintRayPath}
                      className="hex-bp-pulse"
                      style={{ animationDelay: `${i * -1.4}s` }}
                    />
                    <g
                      className="hex-bp-cross"
                      transform={`translate(${g.tickX.toFixed(1)} ${g.tickY.toFixed(1)})`}
                    >
                      <line x1="-6" y1="0" x2="6" y2="0" />
                      <line x1="0" y1="-6" x2="0" y2="6" />
                    </g>
                  </g>
                );
              })}
            </g>

            {/* Base dark glass hexagon fill */}
            <polygon points={OUTER_HEX_POINTS} className="hex-base-surface" />

            {/* 6 Interactive Kite Sectors */}
            {hexZones.map((zone, i) => {
              const g = HEX_GEOM[i];
              const isActive = activeIndex === i;
              return (
                <a
                  key={zone.id}
                  href={zone.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('shortLabelHostOffnen', '{{shortLabel}} ({{host}}) öffnen', { shortLabel: zone.shortLabel, host: zone.host })}
                  className={`hex-sector-link${isActive ? ' is-active' : ''}`}
                  style={{ '--idx': i } as React.CSSProperties}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onBlur={() => setActiveIndex((prev) => (prev === i ? null : prev))}
                >
                  <polygon points={g.sectorPoints} className="hex-sector-fill" />
                  <path d={g.spokePath} className="hex-spoke" />
                  <path
                    d={g.edgePath}
                    className="hex-corner-edge"
                    filter={isActive ? 'url(#hexGlowFilter)' : undefined}
                  />
                  <circle
                    cx={g.vx}
                    cy={g.vy}
                    r={isActive ? 7.5 : 4.5}
                    className="hex-vertex-dot"
                  />
                </a>
              );
            })}

            {/* Continuous outer hexagon border + animated light pulse */}
            <polygon points={OUTER_HEX_POINTS} className="hex-outer-stroke" />
            <polygon points={OUTER_HEX_POINTS} className="hex-pulse-stroke" />

            {/* Inner hub core hexagon */}
            <polygon points={INNER_HEX_POINTS} className="hex-core-polygon" />
          </svg>

          {/* Center Core Display */}
          <div className="hex-core-overlay" aria-hidden="true">
            {activeZone ? (
              <div className="hex-core-active" key={activeZone.id}>
                <ZoneIcon name={activeZone.icon} size={26} className="hex-core-zone-icon" />
                <span className="display-heading hex-core-label">
                  {activeZone.shortLabel}
                </span>
              </div>
            ) : (
              <img
                src="./brand/ryzone-ico-green.svg"
                alt=""
                width={52}
                height={52}
                className="hex-core-logo"
              />
            )}
          </div>

          {/* 6 Interactive Frosted-Glass Corner Nodes (Desktop / Tablet) */}
          {hexZones.map((zone, i) => {
            const g = HEX_GEOM[i];
            const isActive = activeIndex === i;
            return (
              <a
                key={zone.id}
                href={zone.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`hex-node hex-node-${g.badgeAlign}${isActive ? ' is-active' : ''}`}
                style={{
                  left: `${g.leftPct.toFixed(2)}%`,
                  top: `${g.topPct.toFixed(2)}%`,
                  '--idx': i,
                } as React.CSSProperties}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex((prev) => (prev === i ? null : prev))}
                aria-label={t('titleAufHostOffnen', '{{title}} auf {{host}} öffnen', { title: zone.title, host: zone.host })}
              >
                <span className="hex-node-icon">
                  <ZoneIcon name={zone.icon} size={18} />
                </span>
                <span className="hex-node-text">
                  <span className="hex-node-name">{zone.shortLabel}</span>
                  <span className="hex-node-host">{zone.host}</span>
                </span>
                <ArrowUpRight size={14} className="hex-node-arrow" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        {/* Dedicated Mobile 2x3 Interactive Zone Dock (paired with the Hexagon above) */}
        <div
          className="hero-mobile-zones"
          aria-label={t('alleRyzones', 'Alle RYZONES')}
          onMouseLeave={() => setActiveIndex(null)}
        >
          {hexZones.map((zone, i) => {
            const isActive = activeIndex === i;
            return (
              <a
                key={`mobile-${zone.id}`}
                href={zone.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`hero-mobile-zone-card${isActive ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(i)}
                onTouchStart={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex((prev) => (prev === i ? null : prev))}
                aria-label={t('titleAufHostOffnen', '{{title}} auf {{host}} öffnen', { title: zone.title, host: zone.host })}
              >
                <span className="hero-mobile-zone-icon">
                  <ZoneIcon name={zone.icon} size={17} />
                </span>
                <span className="hero-mobile-zone-text">
                  <span className="hero-mobile-zone-name">{zone.shortLabel}</span>
                  <span className="hero-mobile-zone-host">{zone.host}</span>
                </span>
                <ArrowUpRight size={13} className="hero-mobile-zone-arrow" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>

      {/* Minimal Bottom Scroll-Down Button */}
      <a
        href="#hub"
        className="hero-scroll-btn"
        aria-label={t('nachUntenZumHubScrollen', 'Nach unten zum Hub scrollen')}
        title={t('nachUntenZumHubScrollen', 'Nach unten zum Hub scrollen')}
      >
        <ArrowDown size={18} strokeWidth={2.1} className="hero-scroll-icon" aria-hidden="true" />
      </a>
    </section>
  );
}
