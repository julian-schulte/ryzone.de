import './LiquidBackdrop.css';

export function LiquidBackdrop() {
  return (
    <div className="liquid-backdrop" aria-hidden="true">
      <div className="backdrop-gradient" />
      <div className="backdrop-grain" />
    </div>
  );
}
