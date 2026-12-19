import { useState } from 'react';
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

interface HexCornerGeom {
  vx: number;
  vy: number;
  leftPct: number;
  topPct: number;
  sectorPoints: string;
  edgePath: string;
  spokePath: string;
  blueprintRayPath: string;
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

export function Hero() {
  const { t } = useTranslation();
  const hexZones: ZoneItem[] = ZONES.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeZone = activeIndex !== null ? hexZones[activeIndex] : null;

  return (
    <section id="top" className="hero-section" aria-label={t('ryzoneHubStartbereich', 'RYZONE Hub Startbereich')}>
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
          className={`hero-hex-stage${activeIndex !== null ? ' has-active' : ''}`}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <div className="hero-hex-ambient" aria-hidden="true" />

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
                  <g key={`bp-${i}`} className={`hex-bp-axis${isActive ? ' is-active' : ''}`}>
                    <path d={g.blueprintRayPath} className="hex-bp-ray" />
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
                }}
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
