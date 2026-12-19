import './LiquidBackdrop.css';

interface LiquidBackdropProps {
  isIntro?: boolean;
  isZone?: boolean;
  introKey?: number;
}

export function LiquidBackdrop({
  isIntro = false,
  isZone = false,
  introKey = 0,
}: LiquidBackdropProps) {
  return (
    <div
      className={`liquid-backdrop${isIntro ? (isZone ? ' is-zone-intro' : ' is-intro') : ''}`}
      aria-hidden="true"
    >
      <div key={introKey} className="backdrop-layers">
        <div className="backdrop-gradient" />
        <div className="backdrop-vignette" />
        <div className="backdrop-grain" />
      </div>
    </div>
  );
}
