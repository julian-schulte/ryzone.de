export type TechLabelKind = 'language' | 'tool' | 'stack';

export interface TechLabel {
  name: string;
  kind: TechLabelKind;
  color?: string;
}

export type ProjectPreviewKind = 'agytmpl' | 'bambu-calc';

export interface DevPinnedProject {
  id: string;
  repoName: string;
  repoPath: string;
  repoUrl: string;
  liveUrl?: string;
  liveHost?: string;
  badgeDe: string;
  badgeEn: string;
  title: string;
  descriptionDe: string;
  descriptionEn: string;
  previewKind: ProjectPreviewKind;
  videoSrc?: string;
  labels: TechLabel[];
}

export const GITHUB_PROFILE_URL = 'https://github.com/julian-schulte';

export const DEV_PINNED_PROJECTS: DevPinnedProject[] = [
  {
    id: 'antigravity-templates',
    repoName: 'antigravity-templates',
    repoPath: 'julian-schulte/antigravity-templates',
    repoUrl: 'https://github.com/julian-schulte/antigravity-templates',
    liveUrl: 'https://agytmpl.ryzone.de/',
    liveHost: 'agytmpl.ryzone.de',
    badgeDe: 'Pinned · Live',
    badgeEn: 'Pinned · Live',
    title: 'ANTIGRAVITY TEMPLATES',
    descriptionDe:
      'Open-Source-Registry und CLI für wiederverwendbare Antigravity-Komponenten: Agents, Skills, Commands, Hooks, MCPs, Plugins und Settings — inklusive One-Click-Installationsskripten und statischem Web-Katalog unter agytmpl.ryzone.de.',
    descriptionEn:
      'Open-source registry and CLI for reusable Antigravity components: agents, skills, commands, hooks, MCPs, plugins, and settings — complete with one-click install scripts and a fast static catalog at agytmpl.ryzone.de.',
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
    badgeDe: 'Pinned · v1.1',
    badgeEn: 'Pinned · v1.1',
    title: 'BAMBU FILAMENT COST CALC',
    descriptionDe:
      'Handgeschriebener Python-Kostenrechner für den 3D-Druck: berechnet die tatsächlichen Druckkosten inklusive Filament-Verbrauch, Stromkosten, Arbeitszeit, Puffer und individueller Gewinnmarge — mit sauberer Eingabe-Validierung und geplantem .3mf-Parser.',
    descriptionEn:
      'Hand-crafted Python cost calculator for 3D printing: computes actual print costs including filament usage, energy, labor time, safety buffers, and custom profit margins — featuring reusable input validation and a .3mf parser on the roadmap.',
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
