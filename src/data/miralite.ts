export interface MiraLiteTheme {
  id: string;
  nameDe: string;
  nameEn: string;
  mode: 'dark' | 'light';
  accent: string;
  imagePath: string;
  descDe: string;
  descEn: string;
}

export interface MiraLiteWidget {
  id: string;
  nameDe: string;
  nameEn: string;
  category: 'core' | 'media' | 'hardware' | 'gaming';
  optional: boolean;
  imagePath: string;
  shortDe: string;
  shortEn: string;
  detailDe: string;
  detailEn: string;
  captionDe: string;
  captionEn: string;
  tags: string[];
}

export interface MiraLiteDisplayTarget {
  id: string;
  nameDe: string;
  nameEn: string;
  transport: string;
  detailDe: string;
  detailEn: string;
}

export interface MiraLiteComparisonRow {
  metricDe: string;
  metricEn: string;
  originalDe: string;
  originalEn: string;
  miraliteDe: string;
  miraliteEn: string;
}

export interface MiraLiteCliFlag {
  flag: string;
  descDe: string;
  descEn: string;
}

export const MIRALITE_LINKS = {
  repo: 'https://github.com/julian-schulte/MiraLite',
  pluginsRepo: 'https://github.com/julian-schulte/MiraLite-Plugins',
  protocolDoc: 'https://github.com/julian-schulte/MiraLite/blob/main/PROTOCOL.md',
  contributingDoc: 'https://github.com/julian-schulte/MiraLite/blob/main/CONTRIBUTING.md',
  themeCreatorSkill: 'https://agytmpl.ryzone.de/skills/miralite-theme-creator',
} as const;

export const MIRALITE_THEMES: MiraLiteTheme[] = [
  {
    id: 'ryzone-original',
    nameDe: 'RYZONE Original',
    nameEn: 'RYZONE Original',
    mode: 'dark',
    accent: '#00fe00',
    imagePath: 'media/miralite/themes/ryzone-original.png',
    descDe:
      'RYZONE-Look direkt auf dem Display: Frosted-Glass-Karten auf dunklem Raster, gezieltes #00FE00-Kantenlicht sowie Teko Bold und Inter.',
    descEn:
      'RYZONE aesthetic right on the display: #1A1A1A frosted cards on a blueprint grid, #00FE00 rim lighting, and Teko Bold + Inter typography.',
  },
  {
    id: 'tech-noir',
    nameDe: 'Tech Noir',
    nameEn: 'Tech Noir',
    mode: 'dark',
    accent: '#2ee6a6',
    imagePath: 'media/miralite/themes/tech-noir.png',
    descDe:
      'Obsidian-OLED-Instrumenten-Look mit 1px-Haarlinien, Eckmarken, segmentierten LED-Balken und Phosphor-Mint-Akzent.',
    descEn:
      'Obsidian OLED instrument aesthetic with 1px corner reticles, segmented LED meters, and cold phosphor mint telemetry.',
  },
  {
    id: 'liquid-metal',
    nameDe: 'Liquid Metal',
    nameEn: 'Liquid Metal',
    mode: 'dark',
    accent: '#a5d8ff',
    imagePath: 'media/miralite/themes/liquid-metal.png',
    descDe:
      'Gebürstetes Flüssigmetall-Design mit diagonalem Chrom-Lichtreflex, metallischen Kanten und Audiowide-Uhrschrift.',
    descEn:
      'Sculpted dark titanium-mercury cards with diagonal brushed chrome sheen, metallic rim bevels, and Audiowide clock typography.',
  },
  {
    id: 'bold-minimal',
    nameDe: 'Bold Minimal',
    nameEn: 'Bold Minimal',
    mode: 'dark',
    accent: '#ffe600',
    imagePath: 'media/miralite/themes/bold-minimal.png',
    descDe:
      'Extra gut lesbares, minimalistisches Layout mit großer, fetter Archivo-Black-Schrift, wenig Weißraum und maximalem Kontrast.',
    descEn:
      'Maximum-legibility minimalist layout with oversized Archivo Black typography, tight spacing, and 20:1 pure white contrast.',
  },
  {
    id: 'nordic-slate',
    nameDe: 'Nordic Slate',
    nameEn: 'Nordic Slate',
    mode: 'dark',
    accent: '#88c0d0',
    imagePath: 'media/miralite/themes/nordic-slate.png',
    descDe:
      'Ruhige skandinavische Schiefer-Karten mit abgerundeten Ecken, glatten Balken und Frost-Cyan für entspanntes Arbeiten.',
    descEn:
      'Calm Scandinavian slate cards with rounded geometry, smooth progress bars, and frost-cyan accents for all-day focus.',
  },
  {
    id: 'amber-cockpit',
    nameDe: 'Amber Cockpit',
    nameEn: 'Amber Cockpit',
    mode: 'dark',
    accent: '#ff9f1c',
    imagePath: 'media/miralite/themes/amber-cockpit.png',
    descDe:
      'Blaulichtfreie Avionik-Telemetrie in warmem Bernstein-Phosphor auf mattem Anthrazit mit Doppelrahmen.',
    descEn:
      'Zero-blue-light avionics telemetry in warm amber phosphor on matte charcoal with machined double bezels.',
  },
  {
    id: 'swiss-editorial',
    nameDe: 'Swiss Editorial (Hell)',
    nameEn: 'Swiss Editorial (Light)',
    mode: 'light',
    accent: '#e0441f',
    imagePath: 'media/miralite/themes/swiss-editorial.png',
    descDe:
      'Kontrastreiches Tageslicht-Theme inspiriert von Schweizer Typografie & Braun-Uhren — warmes Papier, tiefe Tinte und Zinnoberrot.',
    descEn:
      'High-contrast daylight theme inspired by Swiss typography and Braun desk clocks — warm paper, deep ink, and vermilion rails.',
  },
  {
    id: 'cobalt-glass',
    nameDe: 'Cobalt Glass',
    nameEn: 'Cobalt Glass',
    mode: 'dark',
    accent: '#38bdf8',
    imagePath: 'media/miralite/themes/cobalt-glass.png',
    descDe:
      'Tiefes Mitternachts-Saphir-HUD mit schwebenden blauen Karten, Pill-Indikatoren und elektrischem Cyan.',
    descEn:
      'Deep midnight sapphire aerospace HUD with floating slate-blue cards, pill indicators, and electric sky-cyan readouts.',
  },
];

export const MIRALITE_WIDGETS: MiraLiteWidget[] = [
  {
    id: 'bambu-lab',
    nameDe: 'Bambu Lab (LAN-MQTT)',
    nameEn: 'Bambu Lab (LAN-MQTT)',
    category: 'hardware',
    optional: true,
    imagePath: 'media/miralite/widgets/bambu-lab.png',
    shortDe: 'Lokaler Druckstatus über MQTT/TLS — Dual-Extruder, AMS, Layer & Restzeit.',
    shortEn: 'Local LAN print telemetry over MQTT/TLS — dual extruder, AMS, layers & ETA.',
    detailDe:
      'Verbindet sich direkt im lokalen Netzwerk per mqtts://<ip>:8883 mit Bambu-Lab-Druckern (X2D, H2D, X1C, P1S, A1) — ohne Cloud-Konto. Zeigt Fortschritt, Dateiname, Layer-Zähler, Restzeit, beide Düsen, Heizbett, Kammer und aktiven AMS-Slot.',
    detailEn:
      'Connects directly to Bambu Lab printers (X2D, H2D, X1C, P1S, A1) over local LAN mqtts://<ip>:8883 without a cloud account. Shows progress, job name, layer counter, ETA, dual-extruder/bed/chamber temps, and active AMS slot.',
    captionDe: 'Dedizierte Bambu-Lab-Ansicht (1280×480)',
    captionEn: 'Dedicated Bambu Lab dashboard view (1280×480)',
    tags: ['MQTT/TLS', 'Port 8883', 'Dual-Extruder', 'AMS'],
  },
  {
    id: 'sysmon-telemetry',
    nameDe: 'System-Monitor',
    nameEn: 'System Monitor',
    category: 'core',
    optional: false,
    imagePath: 'media/miralite/widgets/sysmon-telemetry.png',
    shortDe: 'Live-CPU-Last & Verlaufskurve, RAM, Netzwerk-Durchsatz & NVIDIA-GPU.',
    shortEn: 'Live CPU load & history trace, RAM, network throughput & NVIDIA GPU.',
    detailDe:
      'Liest lokale Systemdaten direkt über sysinfo (plus optional nvidia-smi für GPU-Last und Temperatur) aus und rendert sie als Live-Oszilloskop-Kurve und segmentierte Balken mit ruhigen Tabular-Ziffern.',
    detailEn:
      'Reads local hardware telemetry directly via sysinfo (plus optional nvidia-smi for GPU load and temperature) and renders a live oscilloscope trace alongside segmented meters with jitter-free tabular numerals.',
    captionDe: 'Vollbild-System-Monitor mit CPU-Verlaufskurve',
    captionEn: 'Full-screen System Monitor with live CPU trace',
    tags: ['sysinfo', 'CPU Trace', 'RAM & Net', 'NVIDIA GPU'],
  },
  {
    id: 'clock-weather',
    nameDe: 'Uhrzeit & Wetter',
    nameEn: 'Clock & Weather',
    category: 'core',
    optional: false,
    imagePath: 'media/miralite/widgets/clock-weather.png',
    shortDe: 'Kontrastreiche lokale Uhrzeit & Open-Meteo-Wetter ohne API-Key.',
    shortEn: 'High-contrast local clock & free Open-Meteo weather with zero API key.',
    detailDe:
      'Kombiniert lokale Uhrzeit (mit optionalen Sekunden und lokalisiertem Wochentag/Datum) mit Temperatur, Luftfeuchtigkeit, Wind und Wetterlage über Open-Meteo — komplett ohne Account oder Schlüssel.',
    detailEn:
      'Combines local time (optional seconds and localized weekday/date) with temperature, humidity, wind speed, and conditions via Open-Meteo — no account or API key required.',
    captionDe: 'Uhr & Wetter Fokus-Ansicht (1280×480)',
    captionEn: 'Clock & Weather hero layout (1280×480)',
    tags: ['Open-Meteo', 'Zero API Key', 'DE / EN'],
  },
  {
    id: 'now-playing',
    nameDe: 'Medienwiedergabe',
    nameEn: 'Now Playing',
    category: 'media',
    optional: false,
    imagePath: 'media/miralite/widgets/now-playing.png',
    shortDe: 'Aktueller Titel, Interpret & Status über Windows SMTC oder macOS.',
    shortEn: 'Current track title, artist & playback state from Windows SMTC or macOS.',
    detailDe:
      'Zeigt laufende Tracks aus Spotify, Apple Music oder dem Browser direkt auf dem Desk-Display — als eigene Vollbild-Ansicht oder kompakte Ticker-Leiste in der Übersicht.',
    detailEn:
      'Displays the active track from Spotify, Apple Music, or your browser directly on the desk screen — either as a full-width card or a compact overview bar.',
    captionDe: 'Vollbild-Medienwiedergabe (1280×480)',
    captionEn: 'Full-screen Now Playing hero card (1280×480)',
    tags: ['Windows SMTC', 'macOS Music', 'Spotify'],
  },
  {
    id: 'image-gif',
    nameDe: 'Bild / GIF',
    nameEn: 'Image / GIF',
    category: 'media',
    optional: false,
    imagePath: 'media/miralite/widgets/image-gif.png',
    shortDe: 'Statische Bilder oder animierte GIFs in beliebiger Rastergröße.',
    shortEn: 'Static artwork, photos, or animated GIFs inside any grid slot.',
    detailDe:
      'Unterstützt PNG, JPG, WebP, BMP und animierte GIFs mit Cover- oder Contain-Skalierung — sowohl als eigenes Widget in jeder Zelle des 12×4-Rasters als auch als Hintergrund mit Dimm-Overlay.',
    detailEn:
      'Supports PNG, JPG, WebP, BMP, and animated GIFs with Cover or Contain scaling — both inside any cell of the 12×4 grid editor and as full-canvas backgrounds with adjustable dimming.',
    captionDe: 'Eigene Seite mit Uhr, Wetter & Bild/GIF-Widget',
    captionEn: 'Custom dashboard page combining Clock, Weather & Image/GIF',
    tags: ['PNG / WebP', 'Animated GIF', 'Cover / Contain'],
  },
  {
    id: 'wow-forever',
    nameDe: 'WoW Bridge (Experimentell)',
    nameEn: 'WoW Bridge (Experimental)',
    category: 'gaming',
    optional: true,
    imagePath: 'media/miralite/widgets/wow-forever.png',
    shortDe: 'Live-Gold, Session-Bilanz, freie Taschen, Haltbarkeit & Post.',
    shortEn: 'Live gold, session delta, free bags, durability & mail telemetry.',
    detailDe:
      'Enthält das ToS-sichere Lua-Addon MiraD69Bridge über SavedVariables sowie eine experimentelle 36-Block-Pixel-Bridge oben links — standardmäßig deaktiviert und in den Einstellungen zuschaltbar.',
    detailEn:
      'Includes the ToS-safe Lua addon MiraD69Bridge using SavedVariables plus an experimental top-left 36-block live pixel bridge — disabled by default and toggleable in Settings.',
    captionDe: 'Vollbild-WoW-Dashboard (1280×480)',
    captionEn: 'Full-width WoW telemetry dashboard (1280×480)',
    tags: ['Lua Addon', 'SavedVariables', 'Optional'],
  },
];

export const MIRALITE_DISPLAYS: MiraLiteDisplayTarget[] = [
  {
    id: 'mirabox-d69',
    nameDe: 'Mirabox D69 / D69SE',
    nameEn: 'Mirabox D69 / D69SE',
    transport: 'USB-HID · VID 0x2100 / PID 0x0027',
    detailDe:
      'Treiberlos über Standard-USB-HID (hidapi). Reverse-engineertes DRA 4:2:0-JPEG-Streaming, Helligkeit, Wake/Sleep, automatische 90°-Rotation und 5s-Keepalive.',
    detailEn:
      'Driverless standard USB-HID (hidapi). Reverse-engineered DRA 4:2:0 JPEG streaming, brightness control, wake/sleep, automatic 90° rotation, and 5 s keepalive.',
  },
  {
    id: 'turing-smart-screen',
    nameDe: 'Turing Smart Screen (3.5" & 8.8")',
    nameEn: 'Turing Smart Screen (3.5" & 8.8")',
    transport: 'USB-Serial · RGB565',
    detailDe:
      'Direkte serielle Ansteuerung für kompakte 3,5-Zoll- und breite 8,8-Zoll-Desk-Panels ohne Hersteller-Software.',
    detailEn:
      'Direct serial RGB565 output for compact 3.5" and panoramic 8.8" panels without vendor bloatware.',
  },
  {
    id: 'hdmi-monitor',
    nameDe: 'HDMI / Zweitmonitor',
    nameEn: 'HDMI / Secondary Monitor',
    transport: 'Natives Fenster · Borderless & Fullscreen',
    detailDe:
      'Rahmenloses Display-Fenster per Drag-to-Move und Vollbildmodus — ideal für kleine HDMI-Mini-Monitore auf dem Schreibtisch.',
    detailEn:
      'Native borderless window with drag-to-move and fullscreen support — built for dedicated HDMI mini-monitors.',
  },
  {
    id: 'browser-tablet',
    nameDe: 'Browser / Tablet',
    nameEn: 'Browser / Tablet',
    transport: 'Lokaler MJPEG-Live-Stream',
    detailDe:
      'Streamt das gerenderte Dashboard direkt an ein altes Tablet oder jeden Browser im lokalen Netzwerk (LAN-Zugriff nur per Opt-in).',
    detailEn:
      'Streams the rendered dashboard to any tablet or browser via local MJPEG (LAN access is opt-in only).',
  },
];

export const MIRALITE_COMPARISON: MiraLiteComparisonRow[] = [
  {
    metricDe: 'Speicherbedarf',
    metricEn: 'Footprint',
    originalDe: '~1.500 MB (QtWebEngine / Chromium)',
    originalEn: '~1,500 MB (QtWebEngine / Chromium)',
    miraliteDe: '~12 MB native Einzel-Binary',
    miraliteEn: '~12 MB single native binary',
  },
  {
    metricDe: 'Treiber',
    metricEn: 'Driver',
    originalDe: 'Eigener virtueller Treiber (MiraboxVDD)',
    originalEn: 'Custom virtual display driver (MiraboxVDD)',
    miraliteDe: 'Treiberlos über Standard-USB-HID (hidapi)',
    miraliteEn: 'Driverless standard USB-HID (hidapi)',
  },
  {
    metricDe: 'Plattformen',
    metricEn: 'Platforms',
    originalDe: 'Nur Windows',
    originalEn: 'Windows only',
    miraliteDe: 'Windows & macOS',
    miraliteEn: 'Windows & macOS',
  },
  {
    metricDe: 'Datenschutz',
    metricEn: 'Privacy',
    originalDe: 'Cloud-Konto & gebündelte Runtimes',
    originalEn: 'Cloud & bundled runtimes',
    miraliteDe: '100 % lokal (nur optionales Open-Meteo)',
    miraliteEn: '100% local (only optional Open-Meteo)',
  },
  {
    metricDe: 'Live-Vorschau',
    metricEn: 'Live Preview',
    originalDe: 'Hardware zwingend nötig',
    originalEn: 'Requires hardware',
    miraliteDe: 'Mit & ohne Hardware (Demo, HDMI & Web)',
    miraliteEn: 'With or without hardware (Demo, HDMI & Web)',
  },
];

export const MIRALITE_QUICKSTART = {
  windows: `cargo build --release

# Angeschlossene HID-Geräte prüfen (Mirabox D69 erkennen)
.\\target\\release\\miralite.exe --probe

# Test-Dashboard an das Display senden
.\\target\\release\\miralite.exe --test-frame

# Desktop-App mit Live-Vorschau & System-Tray starten
.\\target\\release\\miralite.exe

# Minimiert im Tray starten (z. B. für Autostart)
.\\target\\release\\miralite.exe --minimized`,
  macos: `cargo build --release

# Angeschlossene HID-Geräte prüfen (IOKit, keine Zusatztreiber)
./target/release/miralite --probe

# Test-Dashboard an das Display senden
./target/release/miralite --test-frame

# Desktop-App mit Live-Vorschau & Menüleisten-Tray starten
./target/release/miralite`,
};

export const MIRALITE_QUICKSTART_EN = {
  windows: `cargo build --release

# Inspect connected HID devices and verify the D69 is detected
.\\target\\release\\miralite.exe --probe

# Push a single test dashboard frame to the display
.\\target\\release\\miralite.exe --test-frame

# Launch the desktop app with live preview & system tray
.\\target\\release\\miralite.exe

# Start hidden in the system tray (used by OS Autostart)
.\\target\\release\\miralite.exe --minimized`,
  macos: `cargo build --release

# Inspect connected HID devices (native IOKit, no extra drivers)
./target/release/miralite --probe

# Push a single test dashboard frame to the display
./target/release/miralite --test-frame

# Launch the desktop app with live preview & menu bar tray
./target/release/miralite`,
};

export const MIRALITE_CLI_FLAGS: MiraLiteCliFlag[] = [
  {
    flag: '--probe',
    descDe: 'Listet alle USB-HID-Geräte auf und markiert das Mirabox D69.',
    descEn: 'Lists all USB-HID devices and highlights the Mirabox D69.',
  },
  {
    flag: '--test-frame',
    descDe: 'Sendet ein gerendertes Demo-Frame (DRA + STP) mit 5s Keepalive.',
    descEn: 'Pushes a rendered demo frame (DRA + STP) and holds keepalive for 5 s.',
  },
  {
    flag: '--diag',
    descDe: 'Voller Init-Handshake, Helligkeitstest und Hex-Dump des ersten Pakets.',
    descEn: 'Full init handshake, brightness blink test, and hex dump of the first packet.',
  },
  {
    flag: '--render-theme-previews <dir>',
    descDe: 'Rendert 1280×480-Vorschau-PNGs aller eingebauten Display-Themes.',
    descEn: 'Renders 1280×480 demo PNG previews of all built-in display themes.',
  },
  {
    flag: '--headless',
    descDe: 'Startet den Display-Controller ohne Desktop-Fenster im Hintergrund.',
    descEn: 'Runs the display controller as a background service without a window.',
  },
];
