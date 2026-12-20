import { ZONES, type ZoneItem } from '../data/zones';

export function isLocalPreview(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host !== 'ryzone.de' && !host.endsWith('.ryzone.de');
}

export function getZoneHref(zone: ZoneItem): string {
  return isLocalPreview() ? `?zone=${zone.slug}` : zone.url;
}

export function getAgyTmplHref(): string {
  return isLocalPreview() ? '/agytmpl-preview/' : 'https://agytmpl.ryzone.de/';
}

export function getHubHref(hash?: string): string {
  const suffix = hash ? `#${hash}` : '';
  if (isLocalPreview()) {
    const cleanPath = window.location.pathname || '/';
    return `${cleanPath}${suffix}`;
  }
  return `https://ryzone.de/${suffix}`;
}

export function detectActiveZone(): ZoneItem | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const querySlug = params.get('zone')?.trim().toLowerCase();
  if (querySlug) {
    const match = ZONES.find((z) => z.slug === querySlug || z.id === querySlug);
    if (match) return match;
  }

  const docSlug = document.documentElement.dataset.ryzoneZone?.trim().toLowerCase();
  if (docSlug) {
    const match = ZONES.find((z) => z.slug === docSlug || z.id === docSlug);
    if (match) return match;
  }

  const hostname = window.location.hostname.toLowerCase();
  const hostMatch = ZONES.find((z) => z.host.toLowerCase() === hostname);
  if (hostMatch) return hostMatch;

  return null;
}
