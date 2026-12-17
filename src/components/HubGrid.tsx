import { ZONES } from '../data/zones';
import { useReveal } from '../hooks/useReveal';
import { ZoneCard } from './ZoneCard';
import './SubdomainPortal.css';

export function HubGrid() {
  const { ref, ready, visible } = useReveal<HTMLDivElement>(0.15);

  return (
    <section id="hub" className="portal-section" aria-labelledby="hub-heading">
      <div className="container">
        <div
          ref={ref}
          className="section-header reveal"
          data-reveal-ready={ready || undefined}
          data-visible={visible || undefined}
        >
          <h2 id="hub-heading" className="display-heading">
            RYZONE HUB
          </h2>
          <p>
            RYZONE ist mein privater Sammelpunkt für alles, woran ich in meiner Freizeit
            schraube, programmiere, gestalte und zocke.
          </p>
        </div>

        <div className="portal-bento-grid">
          {ZONES.map((item, index) => (
            <ZoneCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
