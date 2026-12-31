import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ZONES, type ZoneItem } from '../data/zones';
import {
  getAgyTmplHref,
  getAssetBase,
  getDevZoneHref,
  getHubHref,
  getZoneHref,
  isLocalPreview,
  type DevProductSlug,
} from '../utils/zoneRouting';
import { ZoneIcon } from './ZoneIcon';
import './Header.css';

interface HeaderProps {
  activeZone?: ZoneItem | null;
  activeProduct?: DevProductSlug | null;
}

const LANGUAGE_OPTIONS: ReadonlyArray<{ code: 'de' | 'en'; label: string }> = [
  { code: 'de', label: 'DE' },
  { code: 'en', label: 'EN' },
];

export function Header({ activeZone = null, activeProduct = null }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const switcherRef = useRef<HTMLDivElement | null>(null);

  const activeLang = (i18n.resolvedLanguage || i18n.language || 'de')
    .toLowerCase()
    .startsWith('en')
    ? 'en'
    : 'de';

  const localPreview = isLocalPreview();
  const assetBase = getAssetBase();
  const hubHref = getHubHref();
  const devHref = getDevZoneHref();
  const agyTmplHref = getAgyTmplHref();

  const navLinks: ReadonlyArray<{ href: string; label: string; external?: boolean; accent?: boolean }> = activeProduct === 'miralite'
    ? [
        { href: devHref, label: 'dev.ryzone.de' },
        { href: '#themes', label: 'Themes' },
        { href: '#displays', label: 'Displays' },
        { href: '#widgets', label: 'Widgets' },
        { href: '#quickstart', label: 'Quick Start' },
        {
          href: 'https://github.com/julian-schulte/MiraLite',
          label: 'GitHub',
          external: true,
          accent: true,
        },
      ]
    : activeProduct === 'crimsontree'
      ? [
          { href: devHref, label: 'dev.ryzone.de' },
          { href: '#features', label: 'Features' },
          { href: '#comparison', label: 'Blood vs. Rust' },
          { href: '#architecture', label: activeLang === 'en' ? 'Architecture' : 'Architektur' },
          { href: '#download', label: 'Download' },
          {
            href: 'https://github.com/julian-schulte/crimson-tree',
            label: 'GitHub',
            external: true,
            accent: true,
          },
        ]
      : activeZone
      ? activeZone.slug === 'dev'
        ? [
            { href: hubHref, label: t('hub', 'Hub') },
            { href: '#projects', label: activeLang === 'en' ? 'Projects' : 'Projekte' },
            { href: 'https://github.com/julian-schulte', label: 'GitHub', external: true },
            {
              href: agyTmplHref,
              label: t('antigravityTemplates', 'Antigravity Templates'),
              external: !localPreview,
              accent: true,
            },
          ]
        : [
            { href: hubHref, label: t('hub', 'Hub') },
            { href: '#overview', label: activeLang === 'en' ? 'Focus' : 'Fokus' },
            { href: '#projects', label: activeLang === 'en' ? 'Projects' : 'Projekte' },
            {
              href: agyTmplHref,
              label: t('antigravityTemplates', 'Antigravity Templates'),
              external: !localPreview,
              accent: true,
            },
          ]
      : [
          { href: '#hub', label: t('hub', 'Hub') },
          { href: '#ueber', label: t('uberRyzo2', 'Über RYZO') },
          { href: '#kontakt', label: t('kontakt', 'Kontakt') },
          {
            href: agyTmplHref,
            label: t('antigravityTemplates', 'Antigravity Templates'),
            external: !localPreview,
            accent: true,
          },
        ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  const switchLanguage = (lng: 'de' | 'en') => {
    void i18n.changeLanguage(lng);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${mobileOpen ? ' is-menu-open' : ''}`}>
      <div className="container header-inner">
        <a
          href={activeZone ? hubHref : '#top'}
          className="brand-link"
          aria-label={t('ryzoneHubStartseite', 'RYZONE Hub Startseite')}
        >
          <img
            src={`${assetBase}brand/ryzone-full-white.svg`}
            alt={t('ryzone', 'RYZONE')}
            width={156}
            height={45}
            className="brand-logo-full"
          />
          <img
            src={`${assetBase}brand/ryzone-ico-green.svg`}
            alt={t('ryzone', 'RYZONE')}
            width={34}
            height={34}
            className="brand-logo-compact"
          />
        </a>

        <nav className="header-nav" aria-label={t('hauptnavigation', 'Hauptnavigation')}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={`header-nav-link${link.accent || link.external ? ' is-external' : ''}`}
            >
              <span>{link.label}</span>
              {(link.accent || link.external) && (
                <ArrowUpRight size={14} strokeWidth={2.1} className="header-nav-external-icon" aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className="lang-toggle"
            role="group"
            aria-label={t('spracheWahlen', 'Sprache wählen')}
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className={`lang-btn${activeLang === opt.code ? ' is-active' : ''}`}
                aria-pressed={activeLang === opt.code}
                onClick={() => switchLanguage(opt.code)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="subdomain-switcher" ref={switcherRef}>
            <button
              type="button"
              className={`switcher-trigger${switcherOpen ? ' is-open' : ''}`}
              aria-expanded={switcherOpen}
              aria-haspopup="menu"
              aria-controls="zone-switcher-menu"
              onClick={() => setSwitcherOpen((prev) => !prev)}
            >
              <span>{t('ryzones', 'RYZONES')}</span>
              <ChevronDown size={16} strokeWidth={2} className="switcher-chevron" aria-hidden="true" />
            </button>

            {switcherOpen && (
              <div
                id="zone-switcher-menu"
                role="menu"
                className="switcher-popover"
                aria-label={t('direktZuDenRyzonesWechseln', 'Direkt zu den RYZONES wechseln')}
              >
                {ZONES.map((item) => {
                  const isCurrent = activeZone?.id === item.id && !activeProduct;
                  const openExternal = !isCurrent && !localPreview && !(item.slug === 'dev' && activeProduct);
                  return (
                    <a
                      key={item.id}
                      href={isCurrent ? '#top' : item.slug === 'dev' && activeProduct ? devHref : getZoneHref(item)}
                      target={openExternal ? '_blank' : undefined}
                      rel={openExternal ? 'noopener noreferrer' : undefined}
                      role="menuitem"
                      aria-current={isCurrent ? 'page' : undefined}
                      className={`switcher-item${isCurrent ? ' is-current' : ''}`}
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
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t('menuSchlieen', 'Menü schließen') : t('menuOffnen', 'Menü öffnen')}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <div className="mobile-top-row">
              <nav className="mobile-anchor-list" aria-label={t('mobileNavigation', 'Mobile Navigation')}>
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className={`mobile-anchor-link${link.accent || link.external ? ' is-external' : ''}`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{link.label}</span>
                    {(link.accent || link.external) && (
                      <ArrowUpRight size={14} strokeWidth={2.1} className="header-nav-external-icon" aria-hidden="true" />
                    )}
                  </a>
                ))}
              </nav>

              <div
                className="lang-toggle lang-toggle-mobile"
                role="group"
                aria-label={t('spracheWahlen', 'Sprache wählen')}
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    className={`lang-btn${activeLang === opt.code ? ' is-active' : ''}`}
                    aria-pressed={activeLang === opt.code}
                    onClick={() => switchLanguage(opt.code)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-subdomain-list" aria-label={t('alleRyzones', 'Alle RYZONES')}>
              {ZONES.map((item) => {
                const isCurrent = activeZone?.id === item.id && !activeProduct;
                const openExternal = !isCurrent && !localPreview && !(item.slug === 'dev' && activeProduct);
                return (
                  <a
                    key={item.id}
                    href={isCurrent ? '#top' : item.slug === 'dev' && activeProduct ? devHref : getZoneHref(item)}
                    target={openExternal ? '_blank' : undefined}
                    rel={openExternal ? 'noopener noreferrer' : undefined}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`switcher-item${isCurrent ? ' is-current' : ''}`}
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
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
