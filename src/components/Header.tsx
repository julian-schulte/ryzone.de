import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { ZONES } from '../data/zones';
import { ZoneIcon } from './ZoneIcon';
import './Header.css';

const NAV_LINKS = [
  { href: '#hub', label: 'Hub' },
  { href: '#ueber', label: 'Über RYZO' },
  { href: '#kontakt', label: 'Kontakt' },
];

export function Header() {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSwitcherOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand-link" aria-label="RYZONE Hub Startseite">
          <img
            src="./brand/ryzone-full-white.svg"
            alt="RYZONE"
            width={156}
            height={45}
            className="brand-logo-full"
          />
          <img
            src="./brand/ryzone-ico-green.svg"
            alt="RYZONE"
            width={34}
            height={34}
            className="brand-logo-compact"
          />
        </a>

        <nav className="header-nav" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="header-nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="subdomain-switcher" ref={switcherRef}>
            <button
              type="button"
              className={`switcher-trigger${switcherOpen ? ' is-open' : ''}`}
              aria-expanded={switcherOpen}
              aria-haspopup="menu"
              aria-controls="zone-switcher-menu"
              onClick={() => setSwitcherOpen((prev) => !prev)}
            >
              <span>RYZONES</span>
              <ChevronDown size={16} strokeWidth={2} className="switcher-chevron" aria-hidden="true" />
            </button>

            {switcherOpen && (
              <div
                id="zone-switcher-menu"
                role="menu"
                className="switcher-popover"
                aria-label="Direkt zu den RYZONES wechseln"
              >
                {ZONES.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    className="switcher-item"
                    onClick={() => setSwitcherOpen(false)}
                  >
                    <span className="switcher-item-icon">
                      <ZoneIcon name={item.icon} size={17} />
                    </span>
                    <span className="switcher-item-text">
                      <span className="switcher-item-domain">{item.host}</span>
                      <span className="switcher-item-title">{item.title}</span>
                    </span>
                    <ArrowUpRight size={15} className="switcher-item-arrow" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <nav className="mobile-anchor-list" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-anchor-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mobile-subdomain-list" aria-label="Alle RYZONES">
              {ZONES.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="switcher-item"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="switcher-item-icon">
                    <ZoneIcon name={item.icon} size={17} />
                  </span>
                  <span className="switcher-item-text">
                    <span className="switcher-item-domain">{item.host}</span>
                    <span className="switcher-item-title">{item.title}</span>
                  </span>
                  <ArrowUpRight size={15} className="switcher-item-arrow" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
