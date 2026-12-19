import type { CardBackdropKind } from '../data/zones';
import './ZoneBlueprintBackdrop.css';

interface ZoneBlueprintBackdropProps {
  kind: CardBackdropKind;
  introKey?: number;
}

function BlueprintArtwork({ kind }: { kind: CardBackdropKind }) {
  if (kind === 'code-grid') {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="zone-bp-svg"
        aria-hidden="true"
      >
        {/* Orthogonal engineering grid */}
        <defs>
          <pattern id="devGridSmall" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#ffffff" strokeOpacity="0.036" strokeWidth="1" />
          </pattern>
          <pattern id="devGridLarge" width="160" height="160" patternUnits="userSpaceOnUse">
            <rect width="160" height="160" fill="url(#devGridSmall)" />
            <path d="M 160 0 L 0 0 0 160" fill="none" stroke="#00FE00" strokeOpacity="0.055" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1600" height="900" fill="url(#devGridLarge)" />

        {/* Architectural AST / Module Frames */}
        <g stroke="#ffffff" strokeOpacity="0.085" strokeWidth="1.15" fill="none">
          <rect x="160" y="160" width="288" height="160" rx="8" />
          <line x1="186" y1="204" x2="320" y2="204" />
          <line x1="186" y1="232" x2="394" y2="232" strokeOpacity="0.05" />
          <line x1="186" y1="260" x2="296" y2="260" strokeOpacity="0.05" />

          <rect x="1152" y="160" width="288" height="160" rx="8" />
          <line x1="1178" y1="204" x2="1330" y2="204" />
          <line x1="1178" y1="232" x2="1392" y2="232" strokeOpacity="0.05" />
          <line x1="1178" y1="260" x2="1280" y2="260" strokeOpacity="0.05" />

          <rect x="224" y="576" width="256" height="128" rx="8" strokeDasharray="5 6" />
          <rect x="1120" y="576" width="256" height="128" rx="8" strokeDasharray="5 6" />
        </g>

        {/* Data Bus Paths + Live Green Signal Pulses */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 80 320 H 320 V 450 H 608" className="zone-bp-trace" />
          <path d="M 80 320 H 320 V 450 H 608" className="zone-bp-pulse zone-bp-pulse-a" />

          <path d="M 1520 320 H 1280 V 450 H 992" className="zone-bp-trace" />
          <path d="M 1520 320 H 1280 V 450 H 992" className="zone-bp-pulse zone-bp-pulse-b" />

          <path d="M 352 704 V 544 H 640" className="zone-bp-trace" />
          <path d="M 352 704 V 544 H 640" className="zone-bp-pulse zone-bp-pulse-c" />

          <path d="M 1248 704 V 544 H 960" className="zone-bp-trace" />
          <path d="M 1248 704 V 544 H 960" className="zone-bp-pulse zone-bp-pulse-a" />

          <path d="M 448 224 H 640 V 140 H 960 V 224 H 1152" className="zone-bp-trace" />
          <path d="M 448 224 H 640 V 140 H 960 V 224 H 1152" className="zone-bp-pulse zone-bp-pulse-b" />
        </g>

        {/* Glowing Junction Nodes */}
        <g className="zone-bp-nodes">
          <circle cx="320" cy="320" r="4" />
          <circle cx="320" cy="450" r="4.5" />
          <circle cx="1280" cy="320" r="4" />
          <circle cx="1280" cy="450" r="4.5" />
          <circle cx="352" cy="544" r="4" />
          <circle cx="1248" cy="544" r="4" />
          <circle cx="640" cy="140" r="3.5" />
          <circle cx="960" cy="140" r="3.5" />
        </g>
      </svg>
    );
  }

  if (kind === 'tech-grid') {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="zone-bp-svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="pcbDots" width="36" height="36" patternUnits="userSpaceOnUse">
            <circle cx="18" cy="18" r="1.1" fill="#ffffff" fillOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="1600" height="900" fill="url(#pcbDots)" />

        {/* Central QFP Microcontroller Footprint */}
        <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.2" fill="none">
          <rect x="650" y="300" width="300" height="300" rx="14" strokeDasharray="8 6" />
          <rect x="690" y="340" width="220" height="220" rx="8" />
          {/* Left & Right IC Pins */}
          <path d="M 622 360 H 650 M 622 405 H 650 M 622 450 H 650 M 622 495 H 650 M 622 540 H 650" />
          <path d="M 950 360 H 978 M 950 405 H 978 M 950 450 H 978 M 950 495 H 978 M 950 540 H 978" />
          {/* Top & Bottom IC Pins */}
          <path d="M 710 272 V 300 M 755 272 V 300 M 800 272 V 300 M 845 272 V 300 M 890 272 V 300" />
          <path d="M 710 600 V 628 M 755 600 V 628 M 800 600 V 628 M 845 600 V 628 M 890 600 V 628" />
        </g>

        {/* 45-Degree PCB Copper Traces + Live Electrical Pulses */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 622 360 H 460 L 380 280 H 150" className="zone-bp-trace" />
          <path d="M 622 360 H 460 L 380 280 H 150" className="zone-bp-pulse zone-bp-pulse-a" />

          <path d="M 622 450 H 320 L 240 530 H 90" className="zone-bp-trace" />
          <path d="M 622 450 H 320 L 240 530 H 90" className="zone-bp-pulse zone-bp-pulse-c" />

          <path d="M 622 540 H 490 L 390 640 H 210" className="zone-bp-trace" />
          <path d="M 622 540 H 490 L 390 640 H 210" className="zone-bp-pulse zone-bp-pulse-b" />

          <path d="M 978 360 H 1140 L 1220 280 H 1450" className="zone-bp-trace" />
          <path d="M 978 360 H 1140 L 1220 280 H 1450" className="zone-bp-pulse zone-bp-pulse-b" />

          <path d="M 978 450 H 1280 L 1360 530 H 1510" className="zone-bp-trace" />
          <path d="M 978 450 H 1280 L 1360 530 H 1510" className="zone-bp-pulse zone-bp-pulse-a" />

          <path d="M 978 540 H 1110 L 1210 640 H 1390" className="zone-bp-trace" />
          <path d="M 978 540 H 1110 L 1210 640 H 1390" className="zone-bp-pulse zone-bp-pulse-c" />

          <path d="M 755 272 V 175 L 680 100 H 420" className="zone-bp-trace" />
          <path d="M 845 272 V 175 L 920 100 H 1180" className="zone-bp-trace" />
          <path d="M 755 628 V 725 L 680 800 H 460" className="zone-bp-trace" />
          <path d="M 845 628 V 725 L 920 800 H 1140" className="zone-bp-trace" />
        </g>

        {/* Solder Via Pads */}
        <g stroke="#00FE00" strokeOpacity="0.45" strokeWidth="1.6" fill="#0d0f0d">
          <circle cx="150" cy="280" r="6" />
          <circle cx="210" cy="640" r="6" />
          <circle cx="1450" cy="280" r="6" />
          <circle cx="1390" cy="640" r="6" />
          <circle cx="460" cy="360" r="4" />
          <circle cx="1140" cy="360" r="4" />
          <circle cx="390" cy="640" r="4" />
          <circle cx="1210" cy="640" r="4" />
          <circle cx="420" cy="100" r="5" />
          <circle cx="1180" cy="100" r="5" />
        </g>
      </svg>
    );
  }

  if (kind === 'prints-grid') {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="zone-bp-svg"
        aria-hidden="true"
      >
        {/* Isometric 30° / 150° CAD Construction Grid */}
        <g stroke="#ffffff" strokeOpacity="0.045" strokeWidth="1">
          <line x1="800" y1="0" x2="800" y2="900" strokeDasharray="5 7" />
          <line x1="120" y1="842" x2="1480" y2="58" strokeDasharray="5 7" />
          <line x1="120" y1="58" x2="1480" y2="842" strokeDasharray="5 7" />
          <line x1="0" y1="450" x2="1600" y2="450" strokeOpacity="0.03" />
          <line x1="260" y1="0" x2="1600" y2="774" strokeOpacity="0.03" />
          <line x1="0" y1="126" x2="1340" y2="900" strokeOpacity="0.03" />
          <line x1="1340" y1="0" x2="0" y2="774" strokeOpacity="0.03" />
          <line x1="1600" y1="126" x2="260" y2="900" strokeOpacity="0.03" />
        </g>

        {/* Large Outer CAD Bounding Wireframe */}
        <g fill="none" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="1.2" strokeLinejoin="round">
          <polygon points="800,118 1088,284 1088,616 800,782 512,616 512,284" />
          <path d="M 512 284 L 800 450 L 1088 284" strokeDasharray="6 6" />
          <line x1="800" y1="450" x2="800" y2="782" strokeDasharray="6 6" />
        </g>

        {/* Left & Right Isometric CAD Sub-Assemblies */}
        <g fill="none" stroke="#00FE00" strokeOpacity="0.22" strokeWidth="1.25" strokeLinejoin="round">
          <polygon points="280,290 384,350 384,470 280,530 176,470 176,350" />
          <path d="M 176 350 L 280 410 L 384 350 M 280 410 V 530" />

          <polygon points="1320,370 1424,430 1424,550 1320,610 1216,550 1216,430" />
          <path d="M 1216 430 L 1320 490 L 1424 430 M 1320 490 V 610" />
        </g>

        {/* Animated Neon-Green CAD Wireframe Contour + Dimension Callouts */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="800,196 1020,323 1020,577 800,704 580,577 580,323" className="zone-bp-trace" />
          <polygon
            points="800,196 1020,323 1020,577 800,704 580,577 580,323"
            className="zone-bp-pulse zone-bp-pulse-a"
          />

          {/* Vertical Dimension Gauge */}
          <line x1="1136" y1="284" x2="1136" y2="616" stroke="#00FE00" strokeOpacity="0.28" strokeWidth="1.2" />
          <line x1="1122" y1="284" x2="1150" y2="284" stroke="#00FE00" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="1122" y1="616" x2="1150" y2="616" stroke="#00FE00" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="464" y1="284" x2="464" y2="616" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 5" />
        </g>

        {/* Additive Layer-Slice Scan Beam */}
        <line x1="460" y1="450" x2="1140" y2="450" className="zone-bp-layer-scan" />

        <g className="zone-bp-nodes">
          <circle cx="800" cy="196" r="4" />
          <circle cx="1020" cy="323" r="4" />
          <circle cx="1020" cy="577" r="4" />
          <circle cx="800" cy="704" r="4" />
          <circle cx="580" cy="577" r="4" />
          <circle cx="580" cy="323" r="4" />
        </g>
      </svg>
    );
  }

  if (kind === 'design-grid') {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="zone-bp-svg"
        aria-hidden="true"
      >
        {/* Golden-Ratio Geometric Construction Rings & Axes */}
        <g fill="none" stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1">
          <line x1="0" y1="450" x2="1600" y2="450" />
          <line x1="800" y1="0" x2="800" y2="900" />
          <line x1="220" y1="900" x2="1380" y2="0" strokeDasharray="4 8" strokeOpacity="0.045" />
          <line x1="220" y1="0" x2="1380" y2="900" strokeDasharray="4 8" strokeOpacity="0.045" />
          <circle cx="800" cy="450" r="240" />
          <circle cx="800" cy="450" r="388" strokeDasharray="8 10" className="zone-bp-orbit-slow" />
          <circle cx="800" cy="450" r="148" strokeDasharray="3 7" className="zone-bp-orbit-rev" />
          <circle cx="412" cy="450" r="148" strokeOpacity="0.05" />
          <circle cx="1188" cy="450" r="148" strokeOpacity="0.05" />
        </g>

        {/* Sweeping Cubic Bezier Splines + Control Tangent Handles */}
        <g fill="none" strokeLinecap="round">
          <path d="M 110 690 C 340 160, 560 720, 800 450 C 1040 180, 1260 740, 1490 210" className="zone-bp-trace" />
          <path
            d="M 110 690 C 340 160, 560 720, 800 450 C 1040 180, 1260 740, 1490 210"
            className="zone-bp-pulse zone-bp-pulse-a"
          />

          <path
            d="M 160 220 C 440 620, 1160 280, 1440 680"
            stroke="#ffffff"
            strokeOpacity="0.08"
            strokeWidth="1.2"
          />
          <path
            d="M 160 220 C 440 620, 1160 280, 1440 680"
            className="zone-bp-pulse zone-bp-pulse-b"
          />

          {/* Tangent Control Lines */}
          <line x1="110" y1="690" x2="340" y2="160" stroke="#00FE00" strokeOpacity="0.18" strokeDasharray="4 5" />
          <line x1="1490" y1="210" x2="1260" y2="740" stroke="#00FE00" strokeOpacity="0.18" strokeDasharray="4 5" />
        </g>

        {/* Vector Anchor Squares & Control Nodes */}
        <g stroke="#00FE00" strokeOpacity="0.65" strokeWidth="1.4" fill="#0d0f0d">
          <rect x="334" y="154" width="12" height="12" rx="1.5" />
          <rect x="1254" y="734" width="12" height="12" rx="1.5" />
          <rect x="794" y="444" width="12" height="12" rx="1.5" />
        </g>
        <g className="zone-bp-nodes">
          <circle cx="110" cy="690" r="4.5" />
          <circle cx="1490" cy="210" r="4.5" />
          <circle cx="160" cy="220" r="3.5" />
          <circle cx="1440" cy="680" r="3.5" />
        </g>
      </svg>
    );
  }

  if (kind === 'gaming-grid') {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="zone-bp-svg"
        aria-hidden="true"
      >
        {/* Tactical Hexagonal Reticle & Radar Grid */}
        <g fill="none" stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1.1">
          <polygon points="800,120 1086,285 1086,615 800,780 514,615 514,285" />
          <polygon points="800,206 1012,328 1012,572 800,694 588,572 588,328" strokeDasharray="5 7" />
          <circle cx="800" cy="450" r="360" strokeDasharray="24 14 4 14" className="zone-bp-orbit-slow" />
          <circle cx="800" cy="450" r="445" stroke="#00FE00" strokeOpacity="0.1" strokeDasharray="3 14" className="zone-bp-orbit-rev" />
          <line x1="120" y1="450" x2="540" y2="450" strokeDasharray="4 6" />
          <line x1="1060" y1="450" x2="1480" y2="450" strokeDasharray="4 6" />
          <line x1="800" y1="40" x2="800" y2="180" strokeDasharray="4 6" />
          <line x1="800" y1="720" x2="800" y2="860" strokeDasharray="4 6" />
        </g>

        {/* HUD Viewfinder Corner Brackets */}
        <g fill="none" stroke="#00FE00" strokeOpacity="0.34" strokeWidth="1.8" strokeLinecap="round">
          <path d="M 190 210 V 160 H 250" />
          <path d="M 1410 210 V 160 H 1350" />
          <path d="M 190 690 V 740 H 250" />
          <path d="M 1410 690 V 740 H 1350" />
        </g>

        {/* Converging Tactical Pulses */}
        <g fill="none" strokeLinecap="round">
          <path d="M 140 450 H 514" className="zone-bp-pulse zone-bp-pulse-a" />
          <path d="M 1460 450 H 1086" className="zone-bp-pulse zone-bp-pulse-b" />
          <polygon
            points="800,120 1086,285 1086,615 800,780 514,615 514,285"
            className="zone-bp-pulse zone-bp-pulse-c"
          />
        </g>

        <g className="zone-bp-nodes">
          <circle cx="514" cy="285" r="3.5" />
          <circle cx="1086" cy="285" r="3.5" />
          <circle cx="1086" cy="615" r="3.5" />
          <circle cx="514" cy="615" r="3.5" />
        </g>
      </svg>
    );
  }

  /* Default: Audio Waveform / DAW Oscilloscope Blueprint */
  const eqBars = [
    { x: 180, h: 52, d: 0 },
    { x: 204, h: 96, d: 0.3 },
    { x: 228, h: 68, d: 0.6 },
    { x: 252, h: 128, d: 0.15 },
    { x: 276, h: 84, d: 0.45 },
    { x: 300, h: 108, d: 0.75 },
    { x: 324, h: 58, d: 0.25 },
    { x: 1276, h: 64, d: 0.4 },
    { x: 1300, h: 112, d: 0.1 },
    { x: 1324, h: 82, d: 0.55 },
    { x: 1348, h: 134, d: 0.2 },
    { x: 1372, h: 74, d: 0.7 },
    { x: 1396, h: 98, d: 0.35 },
    { x: 1420, h: 48, d: 0.6 },
  ];

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="zone-bp-svg"
      aria-hidden="true"
    >
      {/* DAW Beat & dB Reference Grid */}
      <g stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1">
        <line x1="0" y1="450" x2="1600" y2="450" strokeOpacity="0.09" />
        <line x1="0" y1="290" x2="1600" y2="290" strokeDasharray="4 8" />
        <line x1="0" y1="610" x2="1600" y2="610" strokeDasharray="4 8" />
        <line x1="200" y1="0" x2="200" y2="900" />
        <line x1="400" y1="0" x2="400" y2="900" />
        <line x1="600" y1="0" x2="600" y2="900" />
        <line x1="800" y1="0" x2="800" y2="900" strokeOpacity="0.08" />
        <line x1="1000" y1="0" x2="1000" y2="900" />
        <line x1="1200" y1="0" x2="1200" y2="900" />
        <line x1="1400" y1="0" x2="1400" y2="900" />
      </g>

      {/* Harmonic Sine Waveforms */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M 0 450 Q 100 280 200 450 T 400 450 T 600 450 T 800 450 T 1000 450 T 1200 450 T 1400 450 T 1600 450"
          className="zone-bp-trace"
        />
        <path
          d="M 0 450 Q 100 280 200 450 T 400 450 T 600 450 T 800 450 T 1000 450 T 1200 450 T 1400 450 T 1600 450"
          className="zone-bp-pulse zone-bp-pulse-a"
        />
        <path
          d="M 0 450 Q 150 350 300 450 T 600 450 T 900 450 T 1200 450 T 1500 450 T 1800 450"
          stroke="#00FE00"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <path
          d="M 0 450 Q 150 350 300 450 T 600 450 T 900 450 T 1200 450 T 1500 450 T 1800 450"
          className="zone-bp-pulse zone-bp-pulse-b"
        />
      </g>

      {/* Breathing Equalizer Spectrum Columns */}
      <g stroke="#00FE00" strokeWidth="2.4" strokeLinecap="round">
        {eqBars.map((bar) => (
          <line
            key={bar.x}
            x1={bar.x}
            y1={450 - bar.h}
            x2={bar.x}
            y2={450 + bar.h}
            className="zone-bp-eq-bar"
            style={{ animationDelay: `${bar.d}s` }}
          />
        ))}
      </g>

      {/* Subtle Scanning DAW Playhead */}
      <line x1="800" y1="140" x2="800" y2="760" className="zone-bp-playhead" />
    </svg>
  );
}

export function ZoneBlueprintBackdrop({ kind, introKey = 0 }: ZoneBlueprintBackdropProps) {
  return (
    <div className="zone-bp-backdrop" aria-hidden="true">
      <div key={introKey} className="zone-bp-layer">
        <BlueprintArtwork kind={kind} />
        <div className="zone-bp-scan" />
        <div className="zone-bp-vignette" />
        <div className="zone-bp-grain" />
      </div>
    </div>
  );
}
