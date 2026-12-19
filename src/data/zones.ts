import i18next from 'i18next';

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
  launchLabel: string;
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
    get title() {
      return i18next.t('softwareCode', 'Software & Code');
    },
    get summary() {
      return i18next.t(
        'eigeneProgrammeWebappsKleineHelferFurDie',
        'Eigene Programme, Web-Apps, kleine Helfer für die Kommandozeile und laufende Code-Experimente.',
      );
    },
    get compactDetail() {
      return i18next.t(
        'skripteWebappsUndKleineToolsFur',
        'Skripte, Web-Apps und kleine Tools für wiederkehrende Aufgaben.',
      );
    },
    get tags() {
      return [
        i18next.t('tagSoftware', 'Software'),
        i18next.t('tagWebApps', 'Web-Apps'),
        i18next.t('tagCliTools', 'CLI-Tools'),
        i18next.t('tagCode', 'Code'),
      ];
    },
    icon: 'code',
    span: 'wide',
    backdrop: 'code-grid',
    get ctaLabel() {
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: 'dev.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchDev', 'Run Code');
    },
  },
  {
    id: 'tech',
    host: 'tech.ryzone.de',
    url: 'https://tech.ryzone.de',
    shortLabel: 'Tech',
    get title() {
      return i18next.t('hardwareSmartHome', 'Hardware & Smart Home');
    },
    get summary() {
      return i18next.t(
        'heimnetzwerkSmarthomesteuerung',
        'Heimnetzwerk, Smart-Home-Steuerung, Server-Setups und selbst gebaute Elektronik-Schaltungen.',
      );
    },
    get compactDetail() {
      return i18next.t(
        'sensorenHomelabHeimnetzUndEigenePlatinen',
        'Sensoren, Homelab, Heimnetz und eigene Platinen.',
      );
    },
    get tags() {
      return [
        i18next.t('tagSmartHome', 'Smart Home'),
        i18next.t('tagNetzwerk', 'Netzwerk'),
        i18next.t('tagHomelab', 'Homelab'),
        i18next.t('tagElektronik', 'Elektronik'),
      ];
    },
    icon: 'cpu',
    span: 'compact',
    backdrop: 'tech-grid',
    get ctaLabel() {
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: 'tech.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchTech', 'System booten');
    },
  },
  {
    id: 'prints',
    host: 'prints.ryzone.de',
    url: 'https://prints.ryzone.de',
    shortLabel: 'Prints',
    get title() {
      return i18next.t('3ddruckCad', '3D-Druck & CAD');
    },
    get summary() {
      return i18next.t(
        'eigeneCadkonstruktionenErsatzteile',
        'Eigene CAD-Konstruktionen, Ersatzteile, Halterungen und gedruckte Alltagshelfer direkt aus dem Drucker.',
      );
    },
    get compactDetail() {
      return i18next.t(
        'passgenaueGehauseHalterungenUnd',
        'Passgenaue Gehäuse, Halterungen und funktionale Druckteile.',
      );
    },
    get tags() {
      return [
        i18next.t('tag3dDruck', '3D-Druck'),
        i18next.t('tagCad', 'CAD'),
        i18next.t('tagBauteile', 'Bauteile'),
        i18next.t('tagPrototypen', 'Prototypen'),
      ];
    },
    icon: 'box',
    span: 'compact',
    backdrop: 'prints-grid',
    get ctaLabel() {
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: 'prints.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchPrints', 'Druck starten');
    },
  },
  {
    id: 'design',
    host: 'design.ryzone.de',
    url: 'https://design.ryzone.de',
    shortLabel: 'Design',
    get title() {
      return i18next.t('designVisuals', 'Design & Visuals');
    },
    get summary() {
      return i18next.t(
        'grafikVideoschnitt3drenderings',
        'Grafik, Video-Schnitt, 3D-Renderings, Interface-Entwürfe und visuelle Gestaltung für eigene Projekte.',
      );
    },
    get compactDetail() {
      return i18next.t(
        'grafikVideo3dvisualsUndSaubereGestaltung',
        'Grafik, Video, 3D-Visuals und saubere Gestaltung.',
      );
    },
    get tags() {
      return [
        i18next.t('tagGrafik', 'Grafik'),
        i18next.t('tagVideo', 'Video'),
        i18next.t('tag3dVisuals', '3D-Visuals'),
        i18next.t('tagUiDesign', 'UI-Design'),
      ];
    },
    icon: 'design',
    span: 'wide',
    backdrop: 'design-grid',
    get ctaLabel() {
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: 'design.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchDesign', 'Canvas öffnen');
    },
  },
  {
    id: 'audio',
    host: 'audio.ryzone.de',
    url: 'https://audio.ryzone.de',
    shortLabel: 'Audio',
    get title() {
      return i18next.t('musikSounddesign', 'Musik & Sounddesign');
    },
    get summary() {
      return i18next.t(
        'eigeneTracksAusDerDawBeats',
        'Eigene Tracks aus der DAW, Beats, Synthesizer-Experimente, Mixing und Sounddesign für Videos.',
      );
    },
    get compactDetail() {
      return i18next.t(
        'tracksBeatsSynthsUndEigenesSounddesign',
        'Tracks, Beats, Synths und eigenes Sounddesign.',
      );
    },
    get tags() {
      return [
        i18next.t('tagMusikproduktion', 'Musikproduktion'),
        i18next.t('tagSounddesign', 'Sounddesign'),
        i18next.t('tagDaw', 'DAW'),
        i18next.t('tagMixing', 'Mixing'),
      ];
    },
    icon: 'audio',
    span: 'wide',
    backdrop: 'waveform',
    get ctaLabel() {
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: 'audio.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchAudio', 'Play Now');
    },
  },
  {
    id: 'gaming',
    host: 'gaming.ryzone.de',
    url: 'https://gaming.ryzone.de',
    shortLabel: 'Gaming',
    get title() {
      return i18next.t('gamingSetups', 'Gaming & Setups');
    },
    get summary() {
      return i18next.t(
        'lieblingsspieleCustomperipherieModsClips',
        'Lieblingsspiele, Custom-Peripherie, Mods, Clips und kleine Experimente rund ums Gaming-Setup.',
      );
    },
    get compactDetail() {
      return i18next.t(
        'gamesModsPeripheriemodsUndEigeneClips',
        'Games, Mods, Peripherie-Mods und eigene Clips.',
      );
    },
    get tags() {
      return [
        i18next.t('tagGaming', 'Gaming'),
        i18next.t('tagSetups', 'Setups'),
        i18next.t('tagMods', 'Mods'),
        i18next.t('tagClips', 'Clips'),
      ];
    },
    icon: 'gaming',
    span: 'compact',
    backdrop: 'gaming-grid',
    get ctaLabel() {
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: 'gaming.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchGaming', 'Start Game');
    },
  },
];

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    get label() {
      return i18next.t('github', 'GitHub');
    },
    href: 'https://github.com/julian-schulte',
  },
  {
    id: 'youtube',
    get label() {
      return i18next.t('youtube', 'YouTube');
    },
    href: 'https://youtube.com',
  },
  {
    id: 'instagram',
    get label() {
      return i18next.t('instagram', 'Instagram');
    },
    href: 'https://instagram.com',
  },
  {
    id: 'mail',
    get label() {
      return i18next.t('email', 'E-Mail');
    },
    href: 'mailto:hi@ryzone.de',
  },
];
