import { type CSSProperties, type PointerEvent, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { CardBackdropKind, ZoneItem } from '../data/zones';
import { useReveal } from '../hooks/useReveal';
import { getZoneHref, isLocalPreview } from '../utils/zoneRouting';
import { ZoneIcon } from './ZoneIcon';
import { useTranslation } from 'react-i18next'

interface ZoneCardProps {
  item: ZoneItem;
  index: number;
}

function CardVectorBackdrop({ kind }: { kind: CardBackdropKind }) {
  if (kind === 'code-grid') {
    return (
      <div className="portal-card-vector" aria-hidden="true">
        <svg viewBox="0 0 420 260" fill="none" preserveAspectRatio="xMaxYMid slice">
          <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
            <line x1="60" y1="0" x2="60" y2="260" />
            <line x1="120" y1="0" x2="120" y2="260" />
            <line x1="180" y1="0" x2="180" y2="260" />
            <line x1="240" y1="0" x2="240" y2="260" />
            <line x1="300" y1="0" x2="300" y2="260" />
            <line x1="360" y1="0" x2="360" y2="260" />
            <line x1="0" y1="52" x2="420" y2="52" />
            <line x1="0" y1="104" x2="420" y2="104" />
            <line x1="0" y1="156" x2="420" y2="156" />
            <line x1="0" y1="208" x2="420" y2="208" />
          </g>
          <g stroke="#00FE00" strokeOpacity="0.28" strokeWidth="1.25">
            <rect x="240" y="52" width="120" height="52" rx="4" />
            <line x1="258" y1="72" x2="314" y2="72" />
            <line x1="258" y1="86" x2="342" y2="86" strokeOpacity="0.16" />
            <path d="M180 156H300V208" />
            <circle cx="300" cy="208" r="3.5" fill="#00FE00" fillOpacity="0.48" />
            <circle cx="240" cy="52" r="3" fill="#00FE00" fillOpacity="0.44" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'tech-grid') {
    return (
      <div className="portal-card-vector" aria-hidden="true">
        <svg viewBox="0 0 420 260" fill="none" preserveAspectRatio="xMaxYMid slice">
          <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
            <line x1="200" y1="0" x2="200" y2="260" />
            <line x1="260" y1="0" x2="260" y2="260" />
            <line x1="320" y1="0" x2="320" y2="260" />
            <line x1="380" y1="0" x2="380" y2="260" />
            <line x1="140" y1="65" x2="420" y2="65" />
            <line x1="140" y1="130" x2="420" y2="130" />
            <line x1="140" y1="195" x2="420" y2="195" />
          </g>
          <g stroke="#00FE00" strokeOpacity="0.34" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            {/* IC / Microcontroller package */}
            <rect x="278" y="92" width="76" height="76" rx="6" />
            <rect x="296" y="110" width="40" height="40" rx="3" strokeOpacity="0.22" />
            {/* PCB Traces & Pads */}
            <path d="M278 112 H242 L222 92 H190" />
            <path d="M278 130 H232" strokeOpacity="0.24" />
            <path d="M278 148 H246 L224 170 H198" />
            <path d="M316 92 V56 L338 34 H386" />
            <path d="M354 120 H392" />
            <path d="M354 144 H378 L398 164 V212" />
            <path d="M316 168 V204 L294 226 H252" />
            {/* Solder Pads / Via Nodes */}
            <circle cx="190" cy="92" r="3.5" fill="#141614" />
            <circle cx="232" cy="130" r="3" fill="#00FE00" fillOpacity="0.5" />
            <circle cx="198" cy="170" r="3.5" fill="#141614" />
            <circle cx="386" cy="34" r="3.5" fill="#00FE00" fillOpacity="0.45" />
            <circle cx="398" cy="212" r="3.5" fill="#141614" />
            <circle cx="252" cy="226" r="3" fill="#00FE00" fillOpacity="0.5" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'prints-grid') {
    return (
      <div className="portal-card-vector" aria-hidden="true">
        <svg viewBox="0 0 420 260" fill="none" preserveAspectRatio="xMaxYMid slice">
          <g stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1">
            {/* Isometric CAD construction axes */}
            <line x1="306" y1="16" x2="306" y2="244" strokeDasharray="4 6" />
            <line x1="186" y1="194" x2="412" y2="64" strokeDasharray="4 6" />
            <line x1="186" y1="64" x2="412" y2="194" strokeDasharray="4 6" />
            {/* Outer CAD bounding box */}
            <polygon points="306,40 384,85 384,175 306,220 228,175 228,85" />
          </g>
          <g stroke="#00FE00" strokeOpacity="0.34" strokeWidth="1.35" strokeLinejoin="round">
            {/* Isometric 3D wireframe cube & inner cutout */}
            <polygon points="306,62 364,95 364,163 306,196 248,163 248,95" />
            <path d="M248 95 L306 128 L364 95" />
            <line x1="306" y1="128" x2="306" y2="196" />
            {/* Inner CAD hollow facet */}
            <polygon points="306,82 342,103 306,124 270,103" strokeOpacity="0.24" />
            {/* Layer height / dimension callouts */}
            <line x1="396" y1="85" x2="396" y2="175" strokeOpacity="0.28" />
            <line x1="390" y1="85" x2="402" y2="85" strokeOpacity="0.4" />
            <line x1="390" y1="175" x2="402" y2="175" strokeOpacity="0.4" />
            <circle cx="306" cy="62" r="3" fill="#00FE00" fillOpacity="0.55" />
            <circle cx="306" cy="128" r="3" fill="#00FE00" fillOpacity="0.55" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'design-grid') {
    return (
      <div className="portal-card-vector" aria-hidden="true">
        <svg viewBox="0 0 420 260" fill="none" preserveAspectRatio="xMaxYMid slice">
          <g stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1">
            <circle cx="305" cy="130" r="84" />
            <circle cx="305" cy="130" r="46" strokeDasharray="4 5" />
            <line x1="185" y1="130" x2="420" y2="130" />
            <line x1="305" y1="10" x2="305" y2="250" />
          </g>
          <g stroke="#00FE00" strokeOpacity="0.34" strokeWidth="1.4">
            <path d="M210 200 C 245 75, 340 185, 392 64" />
            <line x1="245" y1="75" x2="210" y2="200" strokeOpacity="0.18" strokeDasharray="3 4" />
            <line x1="340" y1="185" x2="392" y2="64" strokeOpacity="0.18" strokeDasharray="3 4" />
            <rect x="241" y="71" width="8" height="8" fill="#141614" />
            <rect x="336" y="181" width="8" height="8" fill="#141614" />
            <circle cx="210" cy="200" r="3.5" fill="#00FE00" fillOpacity="0.5" />
            <circle cx="392" cy="64" r="3.5" fill="#00FE00" fillOpacity="0.5" />
          </g>
        </svg>
      </div>
    );
  }

  if (kind === 'gaming-grid') {
    return (
      <div className="portal-card-vector" aria-hidden="true">
        <svg viewBox="0 0 420 260" fill="none" preserveAspectRatio="xMaxYMid slice">
          <g stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1">
            <polygon points="310,36 392,83 392,177 310,224 228,177 228,83" />
            <polygon points="310,72 360,101 360,159 310,188 260,159 260,101" strokeDasharray="4 6" />
          </g>
          <g stroke="#00FE00" strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round">
            <line x1="286" y1="130" x2="300" y2="130" />
            <line x1="320" y1="130" x2="334" y2="130" />
            <line x1="310" y1="106" x2="310" y2="120" />
            <line x1="310" y1="140" x2="310" y2="154" />
            <circle cx="310" cy="130" r="3" fill="#00FE00" fillOpacity="0.55" />
            <path d="M236 92 L228 83 L238 77" />
            <path d="M384 168 L392 177 L382 183" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="portal-card-vector" aria-hidden="true">
      <svg viewBox="0 0 420 260" fill="none" preserveAspectRatio="xMaxYMid slice">
        <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
          <line x1="0" y1="130" x2="420" y2="130" />
          <line x1="0" y1="78" x2="420" y2="78" strokeDasharray="4 6" />
          <line x1="0" y1="182" x2="420" y2="182" strokeDasharray="4 6" />
        </g>
        <g stroke="#00FE00" strokeLinecap="round">
          <path
            d="M150 130 Q180 74 210 130 T270 130 T330 130 T390 130"
            strokeOpacity="0.34"
            strokeWidth="1.5"
          />
          <path
            d="M168 130 Q198 96 228 130 T288 130 T348 130 T408 130"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <line x1="252" y1="108" x2="252" y2="152" strokeOpacity="0.32" strokeWidth="2" />
          <line x1="264" y1="92" x2="264" y2="168" strokeOpacity="0.42" strokeWidth="2" />
          <line x1="276" y1="116" x2="276" y2="144" strokeOpacity="0.28" strokeWidth="2" />
          <line x1="288" y1="84" x2="288" y2="176" strokeOpacity="0.48" strokeWidth="2" />
          <line x1="300" y1="104" x2="300" y2="156" strokeOpacity="0.32" strokeWidth="2" />
          <line x1="312" y1="96" x2="312" y2="164" strokeOpacity="0.36" strokeWidth="2" />
          <line x1="324" y1="114" x2="324" y2="146" strokeOpacity="0.26" strokeWidth="2" />
          <line x1="336" y1="88" x2="336" y2="172" strokeOpacity="0.38" strokeWidth="2" />
          <line x1="348" y1="110" x2="348" y2="150" strokeOpacity="0.24" strokeWidth="2" />
          <line x1="360" y1="100" x2="360" y2="160" strokeOpacity="0.3" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export function ZoneCard({ item, index }: ZoneCardProps) {
  const { t } = useTranslation()
  const localPreview = isLocalPreview();
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const { ref: revealRef, ready, visible } = useReveal<HTMLAnchorElement>(0.12);

  const setRefs = (node: HTMLAnchorElement | null) => {
    cardRef.current = node;
    revealRef.current = node;
  };

  const handlePointerMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const nx = px / rect.width - 0.5;
    const ny = py / rect.height - 0.5;
    const tiltMax = 9.5;
    el.style.setProperty('--cx', `${px.toFixed(0)}px`);
    el.style.setProperty('--cy', `${py.toFixed(0)}px`);
    el.style.setProperty('--rx', `${(ny * tiltMax).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(-nx * tiltMax).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const delayStyle = {
    '--reveal-delay': `${index * 70}ms`,
  } as CSSProperties;

  return (
    <a
      ref={setRefs}
      href={getZoneHref(item)}
      target={localPreview ? undefined : '_blank'}
      rel={localPreview ? undefined : 'noopener noreferrer'}
      aria-label={t('hostTitleOffnen', '{{host}}: {{title}} öffnen', { host: item.host, title: item.title })}
      className={`portal-card glass-panel reveal is-span-${item.span}`}
      data-reveal-ready={ready || undefined}
      data-visible={visible || undefined}
      style={delayStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <CardVectorBackdrop kind={item.backdrop} />

      <div className="portal-card-glow" aria-hidden="true" />

      <div className="portal-card-body">
        <div className="portal-card-top">
          <div className="portal-card-identity">
            <span className="portal-card-icon">
              <ZoneIcon name={item.icon} size={21} />
            </span>
            <span className="portal-card-domain">{item.host}</span>
          </div>
          <span className="portal-card-ext" aria-hidden="true">
            <ArrowUpRight size={17} strokeWidth={2} />
          </span>
        </div>

        <div className="portal-card-copy">
          <h3 className="display-heading portal-card-title">{item.title}</h3>
          <p className="portal-card-summary">{item.summary}</p>
        </div>

        <div className="portal-card-footer">
          <ul className="portal-card-tags" aria-label={t('themenInShortLabel', 'Themen in {{shortLabel}}', { shortLabel: item.shortLabel })}>
            {item.tags.map((tag) => (
              <li key={tag} className="portal-tag">
                {tag}
              </li>
            ))}
          </ul>

          <span className="portal-card-cta">
            <span>{item.ctaLabel}</span>
            <ArrowRight size={16} strokeWidth={2.2} className="portal-cta-arrow" aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}
