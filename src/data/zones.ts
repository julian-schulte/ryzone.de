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

export interface ZoneHighlight {
  title: string;
  description: string;
}

export interface ZoneFeaturedLink {
  title: string;
  host: string;
  url: string;
  badge: string;
  description: string;
}

export interface ZoneItem {
  id: string;
  slug: string;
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
  blueprintCode: string;
  highlights: ZoneHighlight[];
  featuredProject?: ZoneFeaturedLink;
}

/**
 * Zentrale Konfiguration aller RYZONES.
 * Die ersten 6 Einträge belegen im Uhrzeigersinn die 6 Ecken des Hero-Hexagons.
 * Weitere Zonen lassen sich einfach ergänzen und erscheinen automatisch in Header, Hub und Footer.
 */
export const ZONES: ZoneItem[] = [
  {
    id: 'dev',
    slug: 'dev',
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
    blueprintCode: 'BP-01 // CODE & ARCHITECTURE',
    get highlights(): ZoneHighlight[] {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return en
        ? [
            {
              title: 'Web Apps & Interfaces',
              description: 'Fast, self-hosted frontends, dashboards, and interactive web experiments built with clean architecture.',
            },
            {
              title: 'CLI Tools & Automation',
              description: 'Small scripts, workflow helpers, and developer utilities that remove friction from daily tasks.',
            },
            {
              title: 'AI & Agent Workflows',
              description: 'Reusable skills, agents, MCP integrations, and curated prompt templates for modern coding tools.',
            },
          ]
        : [
            {
              title: 'Web-Apps & Interfaces',
              description: 'Schnelle, selbst gehostete Frontends, Dashboards und interaktive Web-Experimente mit sauberer Architektur.',
            },
            {
              title: 'CLI-Tools & Automation',
              description: 'Kleine Skripte, Workflow-Helfer und Entwickler-Tools, die wiederkehrende Aufgaben vereinfachen.',
            },
            {
              title: 'AI- & Agent-Workflows',
              description: 'Wiederverwendbare Skills, Agents, MCP-Integrationen und kuratierte Templates für moderne Dev-Workflows.',
            },
          ];
    },
    get featuredProject(): ZoneFeaturedLink {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return {
        title: 'Antigravity Templates',
        host: 'agytmpl.ryzone.de',
        url: 'https://agytmpl.ryzone.de/',
        badge: en ? 'Live Project' : 'Live-Projekt',
        description: en
          ? 'Curated registry of reusable agents, skills, commands, hooks, and MCP configurations ready for one-click import.'
          : 'Kuratierte Sammlung wiederverwendbarer Agents, Skills, Commands, Hooks und MCP-Konfigurationen zum direkten Übernehmen.',
      };
    },
  },
  {
    id: 'tech',
    slug: 'tech',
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
    blueprintCode: 'BP-02 // HARDWARE & CIRCUITRY',
    get highlights(): ZoneHighlight[] {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return en
        ? [
            {
              title: 'Homelab & Networking',
              description: 'Self-hosted services, structured VLANs, local servers, and clean monitoring dashboards.',
            },
            {
              title: 'Smart Home Control',
              description: 'Local-first automations, custom sensors, lighting scenes, and reliable home telemetry.',
            },
            {
              title: 'DIY Electronics & PCBs',
              description: 'Microcontroller builds, ESP nodes, custom wiring harnesses, and bespoke circuit experiments.',
            },
          ]
        : [
            {
              title: 'Homelab & Netzwerk',
              description: 'Selbst gehostete Dienste, strukturierte VLANs, lokale Server-Setups und übersichtliches Monitoring.',
            },
            {
              title: 'Smart-Home-Steuerung',
              description: 'Lokal laufende Automationen, eigene Sensoren, Lichtszenen und zuverlässige Heim-Telemetrie.',
            },
            {
              title: 'DIY-Elektronik & Platinen',
              description: 'Mikrocontroller-Projekte, ESP-Nodes, eigene Verkabelungen und maßgeschneiderte Schaltungen.',
            },
          ];
    },
  },
  {
    id: 'prints',
    slug: '3d',
    host: '3d.ryzone.de',
    url: 'https://3d.ryzone.de',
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
      return i18next.t('ctaVisitHost', 'Zu {{host}}', { host: '3d.ryzone.de' });
    },
    get launchLabel() {
      return i18next.t('launchPrints', 'Druck starten');
    },
    blueprintCode: 'BP-03 // CAD & ADDITIVE FABRICATION',
    get highlights(): ZoneHighlight[] {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return en
        ? [
            {
              title: 'Parametric CAD Models',
              description: 'Precision-engineered enclosures, brackets, and modular assemblies designed from scratch.',
            },
            {
              title: 'Functional Prints',
              description: 'Durable everyday helpers, workshop organizers, cable guides, and custom replacement parts.',
            },
            {
              title: 'Rapid Prototyping',
              description: 'Iterative test fits, multi-material trials, and print-ready STL/STEP files straight from the bench.',
            },
          ]
        : [
            {
              title: 'Parametrische CAD-Modelle',
              description: 'Passgenaue Gehäuse, Halterungen und modulare Baugruppen von Grund auf selbst konstruiert.',
            },
            {
              title: 'Funktionale Druckteile',
              description: 'Robuste Alltagshelfer, Werkstatt-Organizer, Kabelführungen und passgenaue Ersatzteile.',
            },
            {
              title: 'Rapid Prototyping',
              description: 'Iterative Passproben, Material-Tests und druckfertige Konstruktionen direkt von der Werkbank.',
            },
          ];
    },
  },
  {
    id: 'design',
    slug: 'design',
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
    blueprintCode: 'BP-04 // VISUAL SYSTEMS & MOTION',
    get highlights(): ZoneHighlight[] {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return en
        ? [
            {
              title: 'Brand & UI Systems',
              description: 'Cohesive visual identities, dark-mode interfaces, vector icon sets, and typography studies.',
            },
            {
              title: '3D Visuals & Renders',
              description: 'Product visualizations, lighting scenes, and architectural Tech-Noir compositions.',
            },
            {
              title: 'Video & Motion',
              description: 'Clean edits, kinetic title sequences, transitions, and visual storytelling for side projects.',
            },
          ]
        : [
            {
              title: 'Brand- & UI-Systeme',
              description: 'Stimmige Markenauftritte, Dark-Mode-Interfaces, Vektor-Grafiken und Typografie-Studien.',
            },
            {
              title: '3D-Visuals & Renderings',
              description: 'Produktvisualisierungen, Lichtstimmungen und kontraststarke Tech-Noir-Kompositionen.',
            },
            {
              title: 'Video & Motion',
              description: 'Sauberer Schnitt, animierte Titel-Sequenzen, Übergänge und visuelle Gestaltung.',
            },
          ];
    },
  },
  {
    id: 'audio',
    slug: 'audio',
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
    blueprintCode: 'BP-05 // SYNTHESIS & SOUND DESIGN',
    get highlights(): ZoneHighlight[] {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return en
        ? [
            {
              title: 'Original Tracks & Beats',
              description: 'Electronic productions, atmospheric instrumentals, and sketches straight from the DAW.',
            },
            {
              title: 'Synth & Patch Design',
              description: 'Layered textures, bass patches, modular routing ideas, and bespoke sonic experiments.',
            },
            {
              title: 'Mixing & Audio FX',
              description: 'Soundscapes, UI cues, video sound design, and clean mixdowns for personal releases.',
            },
          ]
        : [
            {
              title: 'Eigene Tracks & Beats',
              description: 'Elektronische Produktionen, atmosphärische Instrumentals und Skizzen direkt aus der DAW.',
            },
            {
              title: 'Synth- & Patch-Design',
              description: 'Vielschichtige Texturen, eigene Bass-Patches, Modulationen und Klangexperimente.',
            },
            {
              title: 'Mixing & Sounddesign',
              description: 'Soundscapes, Audio-FX für Videos und aufgeräumte Mixdowns für eigene Projekte.',
            },
          ];
    },
  },
  {
    id: 'gaming',
    slug: 'gaming',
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
    blueprintCode: 'BP-06 // TACTICAL SETUPS & MODS',
    get highlights(): ZoneHighlight[] {
      const en = (i18next.resolvedLanguage || i18next.language || 'de').toLowerCase().startsWith('en');
      return en
        ? [
            {
              title: 'Battle Station & Gear',
              description: 'Desk setups, audio routing, custom keycaps, controller tweaks, and hardware tuning.',
            },
            {
              title: 'Mods & Configs',
              description: 'Curated modpacks, performance profiles, custom HUD tweaks, and community scripts.',
            },
            {
              title: 'Highlights & Clips',
              description: 'Favorite moments, gameplay edits, and co-op sessions captured along the way.',
            },
          ]
        : [
            {
              title: 'Setup & Peripherie',
              description: 'Desk-Setups, Audio-Routing, Custom-Peripherie, Controller-Tweaks und Hardware-Feintuning.',
            },
            {
              title: 'Mods & Configs',
              description: 'Kuratierte Modpacks, Performance-Profile, eigene HUD-Anpassungen und Skripte.',
            },
            {
              title: 'Highlights & Clips',
              description: 'Lieblingsmomente, Gameplay-Edits und ausgewählte Sessions aus den aktuellen Games.',
            },
          ];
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
