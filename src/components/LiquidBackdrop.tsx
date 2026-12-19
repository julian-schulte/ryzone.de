import './LiquidBackdrop.css';

interface LiquidBackdropProps {
  isIntro?: boolean;
}

export function LiquidBackdrop({ isIntro = false }: LiquidBackdropProps) {
  return (
    <div className={`liquid-backdrop${isIntro ? ' is-intro' : ''}`} aria-hidden="true">
      <div className="backdrop-layers">
        <div className="backdrop-gradient" />
        <div className="backdrop-vignette" />
        <div className="backdrop-grain" />
      </div>
    </div>
  );
}
