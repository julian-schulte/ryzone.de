import { ZONES, type ZoneItem } from '../data/zones';

export type DevProductSlug = 'miralite' | 'crimsontree';

const KNOWN_DEV_PRODUCTS: ReadonlySet<string> = new Set<DevProductSlug>([
  'miralite',
  'crimsontree',
]);

export function isStagingHost(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.hostname.toLowerCase() === 'staging.ryzone.de';
}

export function isLocalPreview(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  if (host === 'staging.ryzone.de') return true;
  return host !== 'ryzone.de' && !host.endsWith('.ryzone.de');
}

function isPureLocalPreview(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  return host !== 'ryzone.de' && !host.endsWith('.ryzone.de');
}

export function getAssetBase(): string {
  if (typeof document !== 'undefined') {
    const base = document.documentElement.dataset.ryzoneAssetBase?.trim();
    if (base) return base;
  }
  return './';
}

export function getZoneHref(zone: ZoneItem): string {
  if (isStagingHost()) return `/${zone.slug}/`;
  return isPureLocalPreview() ? `?zone=${zone.slug}` : zone.url;
}

export function getDevZoneHref(hash?: string): string {
  const suffix = hash ? `#${hash}` : '';
  if (isStagingHost()) return `/dev/${suffix}`;
  if (isPureLocalPreview()) {
    const cleanPath = window.location.pathname || '/';
    return `${cleanPath}?zone=dev${suffix}`;
  }
  if (typeof window !== 'undefined' && window.location.hostname.toLowerCase() === 'dev.ryzone.de') {
    return `/${suffix}`;
  }
  return `https://dev.ryzone.de/${suffix}`;
}

export function getDevProductHref(slug: DevProductSlug): string {
  if (isStagingHost()) return `/dev/${slug}/`;
  if (isPureLocalPreview()) {
    const cleanPath = window.location.pathname || '/';
    return `${cleanPath}?zone=dev&product=${slug}`;
  }
  if (typeof window !== 'undefined' && window.location.hostname.toLowerCase() === 'dev.ryzone.de') {
    return `/${slug}/`;
  }
  return `https://dev.ryzone.de/${slug}/`;
}

export function getAgyTmplHref(): string {
  if (isStagingHost()) return '/agytmpl/';
  return isPureLocalPreview() ? '/agytmpl-preview/' : 'https://agytmpl.ryzone.de/';
}

export function getHubHref(hash?: string): string {
  const suffix = hash ? `#${hash}` : '';
  if (isStagingHost()) return `/${suffix}`;
  if (isPureLocalPreview()) {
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

  if (hostname === 'staging.ryzone.de') {
    const firstSeg = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0]?.toLowerCase();
    if (firstSeg) {
      const pathMatch = ZONES.find((z) => z.slug === firstSeg || z.id === firstSeg);
      if (pathMatch) return pathMatch;
    }
  }

  return null;
}

export function detectActiveDevProduct(): DevProductSlug | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const queryProduct = params.get('product')?.trim().toLowerCase();
  if (queryProduct && KNOWN_DEV_PRODUCTS.has(queryProduct)) {
    return queryProduct as DevProductSlug;
  }

  const docProduct = document.documentElement.dataset.ryzoneProduct?.trim().toLowerCase();
  if (docProduct && KNOWN_DEV_PRODUCTS.has(docProduct)) {
    return docProduct as DevProductSlug;
  }

  const hostname = window.location.hostname.toLowerCase();
  const segments = window.location.pathname
    .replace(/^\/+|\/+$/g, '')
    .split('/')
    .map((s) => s.toLowerCase())
    .filter(Boolean);

  if (hostname === 'dev.ryzone.de' && segments[0] && KNOWN_DEV_PRODUCTS.has(segments[0])) {
    return segments[0] as DevProductSlug;
  }

  if (hostname === 'staging.ryzone.de' && segments[0] === 'dev' && segments[1] && KNOWN_DEV_PRODUCTS.has(segments[1])) {
    return segments[1] as DevProductSlug;
  }

  return null;
}
