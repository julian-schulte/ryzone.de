import type { DevProductSlug } from '../utils/zoneRouting';

export type TechLabelKind = 'language' | 'tool' | 'stack';

export interface TechLabel {
  name: string;
  kind: TechLabelKind;
  color?: string;
}

export type ProjectPreviewKind = 'crimsontree' | 'miralite' | 'agytmpl' | 'bambu-calc';

export interface DevPinnedProject {
  id: string;
  repoName: string;
  repoPath: string;
  repoUrl: string;
  liveUrl?: string;
  liveHost?: string;
  productSlug?: DevProductSlug;
  featured?: boolean;
  badgeDe: string;
  badgeEn: string;
  title: string;
  descriptionDe: string;
  descriptionEn: string;
  previewKind: ProjectPreviewKind;
  previewImage?: string;
  videoSrc?: string;
  labels: TechLabel[];
}

export const GITHUB_PROFILE_URL = 'https://github.com/julian-schulte';

export const DEV_PINNED_PROJECTS: DevPinnedProject[] = [
  {
    id: 'crimsontree',
    repoName: 'crimson-tree',
    repoPath: 'julian-schulte/crimson-tree',
    repoUrl: 'https://github.com/julian-schulte/crimson-tree',
    productSlug: 'crimsontree',
    featured: true,
    badgeDe: 'Neu · v0.2.0 Produktseite',
    badgeEn: 'New · v0.2.0 Product Page',
    title: 'CRIMSONTREE',
    descriptionDe:
      'Nativer Windows-Speicherplatz-Analyzer in Blood (v0.0.28) mit Direct3D 12 + DirectWrite GPU-UI — als ~3,6 MB Binary ohne Electron oder Telemetrie. Mit echter Win32-Belegung, interaktiver Speicherkarte (Treemap), Simple/Advanced Mode und Streaming-SHA-256-Duplikatsuche.',
    descriptionEn:
      'Native Windows disk space analyzer written in Blood (v0.0.28) with a Direct3D 12 + DirectWrite GPU UI — a ~3.6 MB standalone binary with zero Electron or telemetry. Ships with true Win32 allocation, interactive treemap, Simple/Advanced modes, and streaming SHA-256 duplicate search.',
    previewKind: 'crimsontree',
    previewImage: 'media/crimsontree/app-overview.png',
    labels: [
      { name: 'Blood', kind: 'language', color: '#DC1F3A' },
      { name: 'Direct3D 12', kind: 'stack' },
      { name: 'Win32 C-FFI', kind: 'tool' },
      { name: 'Windows x64', kind: 'tool' },
      { name: 'SHA-256 Streaming', kind: 'stack' },
      { name: 'MIT License', kind: 'stack' },
    ],
  },
  {
    id: 'miralite',
    repoName: 'MiraLite',
    repoPath: 'julian-schulte/MiraLite',
    repoUrl: 'https://github.com/julian-schulte/MiraLite',
    productSlug: 'miralite',
    featured: true,
    badgeDe: 'Neu · Produktseite',
    badgeEn: 'New · Product Page',
    title: 'MIRALITE',
    descriptionDe:
      'Nativer Rust-Controller für Desk-Displays wie das Mirabox D69 / D69SE, Turing Smart Screen, HDMI-Mini-Monitore und Tablets — als ~12 MB Binary statt 1,5 GB Electron-Software. Mit 12×4-Grid-Editor, 8 Display-Themes, Plugin-Registry und lokalem Bambu-Lab-MQTT.',
    descriptionEn:
      'Native Rust controller for desk displays like Mirabox D69 / D69SE, Turing Smart Screen, HDMI mini-monitors, and tablets — a ~12 MB binary instead of 1.5 GB of Electron bloat. Ships with a 12×4 grid editor, 8 display themes, plugin registry, and local Bambu Lab MQTT.',
    previewKind: 'miralite',
    previewImage: 'media/miralite/themes/ryzone-original.png',
    labels: [
      { name: 'Rust', kind: 'language', color: '#DEA584' },
      { name: 'egui / eframe', kind: 'stack' },
      { name: 'USB-HID', kind: 'tool' },
      { name: 'Windows & macOS', kind: 'tool' },
      { name: 'MQTT / TLS', kind: 'stack' },
      { name: 'MIT License', kind: 'stack' },
    ],
  },
  {
    id: 'antigravity-templates',
    repoName: 'antigravity-templates',
    repoPath: 'julian-schulte/antigravity-templates',
    repoUrl: 'https://github.com/julian-schulte/antigravity-templates',
    liveUrl: 'https://agytmpl.ryzone.de/',
    liveHost: 'agytmpl.ryzone.de',
    badgeDe: 'Angepinnt · Live',
    badgeEn: 'Pinned · Live',
    title: 'ANTIGRAVITY TEMPLATES',
    descriptionDe:
      'Offene Sammlung und CLI für Antigravity-Komponenten wie Agents, Skills, Commands, Hooks, MCPs, Plugins und Settings. Alles lässt sich direkt unter agytmpl.ryzone.de durchsuchen und per Befehl ins eigene Projekt übernehmen.',
    descriptionEn:
      'Open-source catalog and CLI for Antigravity components like agents, skills, commands, hooks, MCPs, plugins, and settings. You can browse everything at agytmpl.ryzone.de and pull it straight into your project.',
    previewKind: 'agytmpl',
    labels: [
      { name: 'Python', kind: 'language', color: '#3572A5' },
      { name: 'TypeScript', kind: 'language', color: '#3178C6' },
      { name: 'Astro', kind: 'stack', color: '#FF5D01' },
      { name: 'Shell / CLI', kind: 'tool' },
      { name: 'Antigravity', kind: 'tool' },
      { name: 'MCP', kind: 'stack' },
      { name: 'Tailwind CSS', kind: 'stack' },
    ],
  },
  {
    id: 'bambu-filament-cost-calc',
    repoName: 'bambu-filament-cost-calc',
    repoPath: 'julian-schulte/bambu-filament-cost-calc',
    repoUrl: 'https://github.com/julian-schulte/bambu-filament-cost-calc',
    badgeDe: 'Angepinnt · v1.1',
    badgeEn: 'Pinned · v1.1',
    title: 'BAMBU FILAMENT COST CALC',
    descriptionDe:
      'Kleines Python-Tool für den 3D-Druck, das die tatsächlichen Druckkosten berechnet. Mit dabei sind Filament, Strom, Arbeitszeit, Puffer und eigene Marge. Aktuell bei v1.1 mit Eingabeprüfung, ein .3mf-Parser ist als Nächstes geplant.',
    descriptionEn:
      'A small Python CLI tool that calculates the actual cost of a 3D print, covering filament, power, labor, buffers, and custom margins. Currently at v1.1 with input validation, with a .3mf parser planned next.',
    previewKind: 'bambu-calc',
    labels: [
      { name: 'Python', kind: 'language', color: '#3572A5' },
      { name: 'CLI', kind: 'tool' },
      { name: 'Bambu Studio', kind: 'tool' },
      { name: '3D-Druck / .3mf', kind: 'stack' },
      { name: 'Input Validation', kind: 'stack' },
    ],
  },
];
