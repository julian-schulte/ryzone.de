export type ZoneIconKey =
  | 'code'
  | 'cpu'
  | 'box'
  | 'design'
  | 'audio'
  | 'gaming'
  | 'layers';

export type BentoSpan = 'wide' | 'compact' | 'standard';

export type CardBackdropKind =
  | 'code-grid'
  | 'tech-grid'
  | 'prints-grid'
  | 'design-grid'
  | 'waveform'
  | 'gaming-grid';

export interface ZoneItem {
  id: string;
  host: string;
  url: string;
  shortLabel: string;
  title: string;
  summary: string;
  compactDetail: string;
  tags: string[];
  icon: ZoneIconKey;
  span: BentoSpan;
  backdrop: CardBackdropKind;
  ctaLabel: string;
}

/**
 * Zentrale Konfiguration aller RYZONES.
 * Die ersten 6 Einträge belegen im Uhrzeigersinn die 6 Ecken des Hero-Hexagons.
 * Weitere Zonen lassen sich einfach ergänzen und erscheinen automatisch in Header, Hub und Footer.
 */
export const ZONES: ZoneItem[] = [
  {
    id: 'dev',
    host: 'dev.ryzone.de',
    url: 'https://dev.ryzone.de',
    shortLabel: 'Dev',
    title: 'Software & Code',
    summary:
      'Eigene Programme, Web-Apps, kleine Helfer für die Kommandozeile und laufende Code-Experimente.',
    compactDetail: 'Skripte, Web-Apps und kleine Tools für wiederkehrende Aufgaben.',
    tags: ['Software', 'Web-Apps', 'CLI-Tools', 'Code'],
    icon: 'code',
    span: 'wide',
    backdrop: 'code-grid',
    ctaLabel: 'Zu dev.ryzone.de',
  },
  {
    id: 'tech',
    host: 'tech.ryzone.de',
    url: 'https://tech.ryzone.de',
    shortLabel: 'Tech',
    title: 'Hardware & Smart Home',
    summary:
      'Heimnetzwerk, Smart-Home-Steuerung, Server-Setups und selbst gebaute Elektronik-Schaltungen.',
    compactDetail: 'Sensoren, Homelab, Heimnetz und eigene Platinen.',
    tags: ['Smart Home', 'Netzwerk', 'Homelab', 'Elektronik'],
    icon: 'cpu',
    span: 'compact',
    backdrop: 'tech-grid',
    ctaLabel: 'Zu tech.ryzone.de',
  },
  {
    id: 'prints',
    host: 'prints.ryzone.de',
    url: 'https://prints.ryzone.de',
    shortLabel: 'Prints',
    title: '3D-Druck & CAD',
    summary:
      'Eigene CAD-Konstruktionen, Ersatzteile, Halterungen und gedruckte Alltagshelfer direkt aus dem Drucker.',
    compactDetail: 'Passgenaue Gehäuse, Halterungen und funktionale Druckteile.',
    tags: ['3D-Druck', 'CAD', 'Bauteile', 'Prototypen'],
    icon: 'box',
    span: 'compact',
    backdrop: 'prints-grid',
    ctaLabel: 'Zu prints.ryzone.de',
  },
  {
    id: 'design',
    host: 'design.ryzone.de',
    url: 'https://design.ryzone.de',
    shortLabel: 'Design',
    title: 'Design & Visuals',
    summary:
      'Grafik, Video-Schnitt, 3D-Renderings, Interface-Entwürfe und visuelle Gestaltung für eigene Projekte.',
    compactDetail: 'Grafik, Video, 3D-Visuals und saubere Gestaltung.',
    tags: ['Grafik', 'Video', '3D-Visuals', 'UI-Design'],
    icon: 'design',
    span: 'wide',
    backdrop: 'design-grid',
    ctaLabel: 'Zu design.ryzone.de',
  },
  {
    id: 'audio',
    host: 'audio.ryzone.de',
    url: 'https://audio.ryzone.de',
    shortLabel: 'Audio',
    title: 'Musik & Sounddesign',
    summary:
      'Eigene Tracks aus der DAW, Beats, Synthesizer-Experimente, Mixing und Sounddesign für Videos.',
    compactDetail: 'Tracks, Beats, Synths und eigenes Sounddesign.',
    tags: ['Musikproduktion', 'Sounddesign', 'DAW', 'Mixing'],
    icon: 'audio',
    span: 'wide',
    backdrop: 'waveform',
    ctaLabel: 'Zu audio.ryzone.de',
  },
  {
    id: 'gaming',
    host: 'gaming.ryzone.de',
    url: 'https://gaming.ryzone.de',
    shortLabel: 'Gaming',
    title: 'Gaming & Setups',
    summary:
      'Lieblingsspiele, Custom-Peripherie, Mods, Clips und kleine Experimente rund ums Gaming-Setup.',
    compactDetail: 'Games, Mods, Peripherie-Mods und eigene Clips.',
    tags: ['Gaming', 'Setups', 'Mods', 'Clips'],
    icon: 'gaming',
    span: 'compact',
    backdrop: 'gaming-grid',
    ctaLabel: 'Zu gaming.ryzone.de',
  },
];

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/julian-schulte' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
  { id: 'mail', label: 'E-Mail', href: 'mailto:hi@ryzone.de' },
];
