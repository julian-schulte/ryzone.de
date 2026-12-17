import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ZONES, type ZoneItem } from '../data/zones';
import { ZoneIcon } from './ZoneIcon';
import './Hero.css';
import { useTranslation, Trans } from 'react-i18next'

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

interface HeroProps {
  isLoading?: boolean;
}

export function Hero({ isLoading = false }: HeroProps) {
  const { t, i18n } = useTranslation();
  const hexZones: ZoneItem[] = ZONES.slice(0, 6);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeZone = activeIndex !== null ? hexZones[activeIndex] : null;

  const previewMeasureRef = useRef<HTMLDivElement | null>(null);
  const [previewHeight, setPreviewHeight] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    const el = previewMeasureRef.current;
    if (!el) return;

    const updateHeight = () => {
      const nextHeight = Math.ceil(el.getBoundingClientRect().height);
      if (nextHeight > 0) setPreviewHeight(nextHeight);
    };

    updateHeight();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeIndex, i18n.resolvedLanguage, isLoading]);

  return (
    <section id="top" className="hero-section" aria-label={t('ryzoneHubStartbereich', 'RYZONE Hub Startbereich')}>
      {/* Dynamic Blueprint Backdrop seamlessly fading out into the main page */}
      <div className="hero-blueprint-backdrop" aria-hidden="true">
        <div className="hero-blueprint-grid" />
        <div className="hero-blueprint-scan" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="display-heading hero-title">
            <Trans i18nKey="ryzonede">RYZONE<span className="hero-title-accent">.DE</span></Trans>
          </h1>

          {/* Smooth Height-Animated Preview Card synced with Hexagon Hover / Focus */}
          <div
            className={`hero-zone-preview glass-panel${activeZone ? ' is-active' : ''}`}
            aria-live="polite"
          >
            <div
              className="preview-height-shell"
              style={previewHeight !== undefined ? { height: `${previewHeight}px` } : undefined}
            >
              <div
                ref={previewMeasureRef}
                key={isLoading ? 'loading' : activeZone ? activeZone.id : 'idle'}
                className="preview-content-frame"
              >
                {isLoading ? (
                  <>
                    <div className="preview-head">
                      <div className="skel skel-host" />
                    </div>
                    <div className="skel skel-line" />
                    <div className="skel skel-line skel-line-short" />
                    <div className="skel-tags-row">
                      <div className="skel skel-tag skel-tag-sm" />
                      <div className="skel skel-tag skel-tag-sm" />
                      <div className="skel skel-tag skel-tag-sm" />
                      <div className="skel skel-tag skel-tag-sm" />
                    </div>
                  </>
                ) : activeZone ? (
                  <>
                    <div className="preview-head">
                      <span className="preview-icon">
                        <ZoneIcon name={activeZone.icon} size={18} />
                      </span>
                      <span className="preview-host">{activeZone.host}</span>
                    </div>
                    <p className="preview-summary">{activeZone.summary}</p>
                    <div className="preview-tags">
                      {activeZone.tags.map((tag) => (
                        <span key={tag} className="preview-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="preview-head">
                      <span className="preview-host preview-host-accent">
                        {t('zentralerHubFurAlleRyzones', 'Zentraler Hub für alle RYZONES')}
                      </span>
                    </div>
                    <p className="preview-summary">
                      {t('wahleEineDerSechsEckenImHexagonUmEine', 'Wähle eine der sechs Ecken im Hexagon, um eine Vorschau zu sehen oder direkt in die jeweilige Zone zu springen.')}
                    </p>
                    <div className="preview-tags">
                      {hexZones.map((zone, idx) => (
                        <a
                          key={zone.id}
                          href={zone.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="preview-tag preview-tag-link"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onFocus={() => setActiveIndex(idx)}
                        >
                          {zone.shortLabel}
                        </a>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="hero-cta-row">
            <a href="#hub" className="btn-primary">
              <span>{t('mehrErfahren', 'Mehr erfahren')}</span>
              <ArrowDown size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <a href="#ueber" className="btn-glass">
              <span>{t('uberRyzo2', 'Über RYZO')}</span>
            </a>
          </div>
        </div>

        {/* Large Interactive 6-Corner RYZONE Hexagon with seamless Blueprint Rays */}
        <div
          className={`hero-hex-stage${activeIndex !== null ? ' has-active' : ''}${isLoading ? ' is-loading' : ''}`}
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

              {/* Extended 60-degree Blueprint Axes & animated inbound signal pulses */}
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

            {/* 6 Interactive Kite Sectors (one per corner) */}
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

            {/* Continuous crisp outer hexagon border + animated light pulse */}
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

          {/* 6 Interactive Frosted-Glass Corner Nodes */}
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
                  <ZoneIcon name={zone.icon} size={16} />
                </span>
                <span className="hex-node-text">
                  <span className="hex-node-name">{zone.shortLabel}</span>
                  <span className="hex-node-host">{zone.host}</span>
                </span>
                <ArrowUpRight size={13} className="hex-node-arrow" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
