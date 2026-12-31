export interface CrimsonTreeSpotlight {
  id: string;
  labelDe: string;
  labelEn: string;
  badgeDe: string;
  badgeEn: string;
  descDe: string;
  descEn: string;
  tags: string[];
  rect?: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
}

export interface CrimsonTreeFeaturePillar {
  id: string;
  badgeDe: string;
  badgeEn: string;
  titleDe: string;
  titleEn: string;
  shortDe: string;
  shortEn: string;
  detailDe: string;
  detailEn: string;
  highlightsDe: string[];
  highlightsEn: string[];
  tags: string[];
}

export interface CrimsonTreeComparisonRow {
  metricDe: string;
  metricEn: string;
  rustDe: string;
  rustEn: string;
  bloodDe: string;
  bloodEn: string;
}

export interface CrimsonTreeModule {
  file: string;
  roleDe: string;
  roleEn: string;
}

export interface CrimsonTreeSecurityItem {
  id: string;
  titleDe: string;
  titleEn: string;
  badge: string;
  detailDe: string;
  detailEn: string;
}

export interface CrimsonTreeCliCommand {
  cmd: string;
  descDe: string;
  descEn: string;
}

export const CRIMSONTREE_LINKS = {
  repo: 'https://github.com/julian-schulte/crimson-tree',
  installerDownload:
    'https://github.com/julian-schulte/crimson-tree/raw/main/releases/v0.2.0/CrimsonTree-0.2.0-Setup.exe',
  checksums:
    'https://github.com/julian-schulte/crimson-tree/blob/main/releases/v0.2.0/SHA256SUMS.txt',
  securityDoc:
    'https://github.com/julian-schulte/crimson-tree/blob/main/SECURITY.md',
  bloodLang: 'https://blood-lang.org',
} as const;

export const CRIMSONTREE_RELEASE = {
  version: 'v0.2.0',
  toolchain: 'Blood v0.0.28',
  binarySize: '~3,6 MB',
  binarySizeEn: '~3.6 MB',
  setupFile: 'CrimsonTree-0.2.0-Setup.exe',
  setupSha256:
    '3de142be9cd9b890e5033bfce04a883b8b585e083988922f8db71094d48552f0',
  portableSha256:
    '4fda46c6830fa918332bcb8e296cc4abd319760a0ad3dd490cbfa84de852d83b',
} as const;

export const CRIMSONTREE_SPOTLIGHTS: CrimsonTreeSpotlight[] = [
  {
    id: 'overview',
    labelDe: 'Gesamtansicht',
    labelEn: 'Full Workspace',
    badgeDe: 'Direct3D 12 + DirectWrite',
    badgeEn: 'Direct3D 12 + DirectWrite',
    descDe:
      'Editorial-Dark-Crimson-Oberfläche direkt auf der GPU gerendert — ohne Electron, ohne WebView und ohne Konsolenfenster. Alle Zahlen nutzen ruhige Tabular-Ziffern und lokalisierte DE/EN-Formate.',
    descEn:
      'Editorial Dark Crimson interface rendered straight on the GPU — no Electron, no WebView, and no console window. All metrics use jitter-free tabular numerals and localized EN/DE formatting.',
    tags: ['~3.6 MB Binary', 'Direct3D 12', 'Zero Telemetry', 'DE / EN'],
  },
  {
    id: 'explorer',
    labelDe: 'Explorer-Baum',
    labelEn: 'Explorer Tree',
    badgeDe: 'Echte Win32-Belegung',
    badgeEn: 'True Win32 Allocation',
    descDe:
      'Zeigt echte physisch belegte Bytes via GetCompressedFileSizeW und Volume-Cluster-Größen über GetDiskFreeSpaceW — exakt auch bei NTFS-Kompression, Sparse- und Cloud-Dateien sowie Langpfaden (>260 Zeichen).',
    descEn:
      'Reads physical on-disk allocated bytes via GetCompressedFileSizeW and real volume cluster sizes via GetDiskFreeSpaceW — accurate for NTFS compression, sparse/cloud files, and \\\\?\\ long paths (>260 chars).',
    tags: ['GetCompressedFileSizeW', '\\\\?\\ Long Paths', '+300 Pagination', '13 Spalten (Advanced)'],
    rect: { left: 18.4, top: 8.2, width: 51.0, height: 85.0 },
  },
  {
    id: 'treemap',
    labelDe: 'Speicherkarte (Treemap)',
    labelEn: 'Storage Map (Treemap)',
    badgeDe: 'Squarified GPU-Treemap',
    badgeEn: 'Squarified GPU Treemap',
    descDe:
      'Interaktive Squarified-Treemap mit echtem Hover-Tooltip (Name, Größe, Anteil), Klick-Synchronisation mit dem Explorer, Doppelklick-Zoom, Dock-Umschalter (Unten/Rechts) und 7-Kategorien-Legende.',
    descEn:
      'Interactive squarified treemap with real hover tooltips (name, localized size & share %), click-to-select sync with the Explorer tree, double-click zoom, dock toggle, and 7-category legend.',
    tags: ['Hover Tooltip', 'Click-Sync', 'Double-Click Zoom', '7 Kategorien'],
    rect: { left: 69.6, top: 8.2, width: 29.8, height: 87.4 },
  },
  {
    id: 'sidebar',
    labelDe: 'Seitenleiste & Laufwerke',
    labelEn: 'Sidebar & Drives',
    badgeDe: 'Simple + Advanced Mode',
    badgeEn: 'Simple + Advanced Mode',
    descDe:
      'WCAG-AA-konformer Primär-Button (5,56:1), direkte Ansichten (Explorer, Top 100, Dateitypen), Live-Laufwerksübersicht ohne PowerShell-Startaufruf, Erweiterter Modus (Strg+Shift+A) und DE/EN-Umschalter.',
    descEn:
      'WCAG AA primary CTA (5.56:1), instant views (Explorer, Top 100, File Types), native Win32 drive capacity bars with zero startup PowerShell calls, Advanced Mode toggle (Ctrl+Shift+A), and live EN/DE switch.',
    tags: ['WCAG AA 5.56:1', 'Win32 Drives', 'Ctrl+Shift+A', 'Settings JSON'],
    rect: { left: 0.6, top: 1.0, width: 17.5, height: 97.6 },
  },
  {
    id: 'topbar',
    labelDe: 'Suche, Breadcrumbs & Einheit',
    labelEn: 'Search, Breadcrumbs & Units',
    badgeDe: 'Schnelle Navigation',
    badgeEn: 'Fast Navigation',
    descDe:
      'Klickbare Pfad-Breadcrumbs, Live-Suche per Strg+F, Einheiten-Umschalter (Auto/TB/GB/MB/KB/B) bereits im Simple Mode sowie direkter Schalter zum Ein- und Ausblenden der Speicherkarte.',
    descEn:
      'Clickable path breadcrumbs, instant Ctrl+F search, unit switcher (Auto/TB/GB/MB/KB/B) right in Simple Mode, and a one-click toggle for the interactive storage map.',
    tags: ['Strg+F Live Search', 'Breadcrumbs', 'Unit Switcher', 'WM_DROPFILES'],
    rect: { left: 18.4, top: 0.8, width: 81.0, height: 7.4 },
  },
];

export const CRIMSONTREE_FEATURES: CrimsonTreeFeaturePillar[] = [
  {
    id: 'scanner',
    badgeDe: 'Kern-Engine',
    badgeEn: 'Core Engine',
    titleDe: 'Non-Blocking Scanner & Crimson Roots',
    titleEn: 'Non-Blocking Scanner & Crimson Roots',
    shortDe: 'Stack- & NTFS-Junction-sicherer Hintergrund-Scan mit sofortigem Stopp.',
    shortEn: 'Stack- and NTFS-junction-safe background scanning with instant cancel.',
    detailDe:
      'Läuft auf einem eigenen PoolTasks-Hintergrundthread mit iterativer Traversierung, überspringt NTFS-Reparse-Points/Junctions gegen Endlosschleifen und rendert während des Scans eine filigrane Crimson-Roots-GPU-Animation.',
    detailEn:
      'Runs on a dedicated PoolTasks background thread using iterative traversal, skips NTFS reparse points/junctions to prevent infinite loops, and renders a filigree fractal crimson-roots GPU canvas while scanning.',
    highlightsDe: [
      'Echte physische Belegung über Win32 GetCompressedFileSizeW & GetDiskFreeSpaceW',
      'Dynamische \\\\?\\- und \\\\?\\UNC\\-Langpfade über 260 Zeichen',
      'Null PowerShell-Aufrufe beim Start (Locale, Laufwerke, CWD, UAC, Drag & Drop nativ)',
      'Smarter UAC-Hinweis nur vor geschützten Systempfaden (C:\\Windows, Program Files)',
    ],
    highlightsEn: [
      'True allocated size via Win32 GetCompressedFileSizeW & GetDiskFreeSpaceW',
      'Dynamic \\\\?\\ and \\\\?\\UNC\\ long-path support beyond 260 characters',
      'Zero startup PowerShell calls (native Win32 locale, drives, CWD, UAC, WM_DROPFILES)',
      'Smart UAC elevation prompt only before protected Windows system locations',
    ],
    tags: ['PoolTasks', 'Win32 FFI', 'Junction-Safe', 'GPU Canvas'],
  },
  {
    id: 'duplicates',
    badgeDe: 'Analyse',
    badgeEn: 'Analytics',
    titleDe: 'Streaming-SHA-256-Duplikatsuche',
    titleEn: 'Streaming SHA-256 Duplicate Finder',
    shortDe: 'Hasht Multi-GB-Dateien in konstanten 256-KiB-Chunks ohne RAM-Spitzen.',
    shortEn: 'Hashes multi-GB files in constant 256 KiB chunks with zero RAM spikes.',
    detailDe:
      'Die Duplikatsuche arbeitet vollständig abseits des UI-Threads mit Live-Fortschritt und Abbruch-Button. Dateien beliebiger Größe werden über std.crypto.Sha256 gestreamt — ohne 64-MB-Limit, mit Gruppen-Pagination und CSV/JSON-Export.',
    detailEn:
      'Duplicate detection runs off the UI thread with live progress and cancellation. Files of any size (>64 MB / multi-GB) are hashed in bounded 256 KiB chunks via std.crypto.Sha256, with paginated group loading and CSV/JSON export.',
    highlightsDe: [
      'Konstanter 256-KiB-Streaming-Puffer statt komplettem Einlesen in den Arbeitsspeicher',
      'Live-Fortschrittsanzeige und sofort abbrechbarer Hintergrund-Worker',
      'Paginierte Gruppenansicht für tausende Treffer ohne UI-Stotterer',
      'Direkter CSV- und JSON-Duplikat-Report mit Formelschutz (CWE-1236)',
    ],
    highlightsEn: [
      'Constant 256 KiB streaming buffer instead of loading whole files into RAM',
      'Live progress feedback and instantly cancellable background worker',
      'Paginated duplicate groups so large result sets stay responsive',
      'One-click CSV and JSON duplicate reports with formula neutralization (CWE-1236)',
    ],
    tags: ['std.crypto.Sha256', '256 KiB Chunks', 'Cancellable', 'CSV / JSON'],
  },
  {
    id: 'modes',
    badgeDe: 'Workflow',
    badgeEn: 'Workflow',
    titleDe: 'Simple Mode & Advanced Mode',
    titleEn: 'Simple Mode & Advanced Mode',
    shortDe: 'Aufgeräumter Standard-Workspace plus 13 Spalten, Regex-Filter & Exporte per Klick.',
    shortEn: 'Calm default workspace plus 13 columns, regex filters & exports in one click.',
    detailDe:
      'Standardmäßig startet CrimsonTree ruhig im Simple Mode (Explorer, Einheiten, Top 100, Dateitypen, Laufwerke, Live-Suche). Per Schalter oder Strg+Shift+A öffnet sich der Advanced Mode für tiefe Speicheranalysen.',
    detailEn:
      'By default, CrimsonTree opens in a calm Simple Mode (Explorer, Unit Switcher, Top 100, File Types, Drives, Live Search). Flip the sidebar switch or press Ctrl+Shift+A to unlock deep power-user tools.',
    highlightsDe: [
      'Alle 13 Explorer-Spalten inkl. Kompression, Attribute, Dateityp, Ø-Datei & Pfadlänge',
      'Vorkompilierte PCRE-Regex- und Wildcard-Filter für Namen und Ordner',
      'Speicheralter-Auswertung, Ebenen-Steuerung und Anzeigemodi',
      'Vollständige Persistenz in %APPDATA%\\CrimsonTree\\settings.json',
    ],
    highlightsEn: [
      'All 13 Explorer columns including Compression, Attributes, File Type, Avg. File & Path Len',
      'Pre-compiled PCRE regex and wildcard filters across file and folder names',
      'Storage age breakdown, expand-level controls, and display mode switches',
      'Full preference persistence in %APPDATA%\\CrimsonTree\\settings.json',
    ],
    tags: ['Simple Default', '13 Columns', 'PCRE Regex', 'i18next DE/EN'],
  },
  {
    id: 'exports',
    badgeDe: 'Reporting',
    badgeEn: 'Reporting',
    titleDe: 'Gehärtete Exporte & Papierkorb-Schutz',
    titleEn: 'Hardened Exports & Safe Deletion',
    shortDe: 'HTML mit CSP, CSV gegen Formel-Injection, JSON & sauberes Markdown.',
    shortEn: 'CSP-protected HTML, CWE-1236 safe CSV, RFC-8259 JSON & sanitized Markdown.',
    detailDe:
      'Alle Exporte sind gegen unsichere Dateinamen gehärtet und melden transparente Zeilen-/Tiefen-Limits. Löschen landet ausschließlich im Windows-Papierkorb mit konkreter Bestätigung statt stillem Entfernen.',
    detailEn:
      'Every export format is hardened against untrusted filenames and explicitly discloses depth or row truncation limits. Deletion routes strictly to the Windows Recycle Bin with clear human-readable confirmations.',
    highlightsDe: [
      'HTML-Berichte mit striktem Entity-Escaping und Content-Security-Policy (CWE-79)',
      'CSV-Export neutralisiert Formel-Präfixe (=, +, -, @, |) nach CWE-1236',
      'Markdown-Export bereinigt Zeilenumbrüche, Pipes und Backticks',
      'Papierkorb-only-Löschen, Explorer-Sprung und klare Fehlermeldungen ohne rohe OS-Codes',
    ],
    highlightsEn: [
      'HTML reports with strict entity escaping and Content-Security-Policy (CWE-79)',
      'CSV export neutralizes formula prefixes (=, +, -, @, |) per CWE-1236',
      'Markdown export sanitizes line breaks, pipes, and backticks',
      'Recycle-Bin-only deletion, Reveal in Explorer, and human-readable error copy',
    ],
    tags: ['HTML + CSP', 'CSV CWE-1236', 'JSON / MD', 'Recycle Bin'],
  },
];

export const CRIMSONTREE_COMPARISON: CrimsonTreeComparisonRow[] = [
  {
    metricDe: 'Direkte externe Pakete',
    metricEn: 'Direct external packages',
    rustDe: '12 Crates (eframe, egui, rayon, rfd, serde, …)',
    rustEn: '12 crates (eframe, egui, rayon, rfd, serde, …)',
    bloodDe: '5 offizielle Pakete (ui, ui.app, image, regex, csv)',
    bloodEn: '5 official packages (ui, ui.app, image, regex, csv)',
  },
  {
    metricDe: 'Native Binary-Größe',
    metricEn: 'Native binary size',
    rustDe: '~10–15 MB (Release)',
    rustEn: '~10–15 MB (release)',
    bloodDe: '~3,6 MB (natives Direct3D 12 + DirectWrite)',
    bloodEn: '~3.6 MB (native Direct3D 12 + DirectWrite)',
  },
  {
    metricDe: 'Inkrementelle Build-Zeit',
    metricEn: 'Incremental build time',
    rustDe: '~8–15 s (Cold ~45–90 s)',
    rustEn: '~8–15 s (cold ~45–90 s)',
    bloodDe: '~3–5 s',
    bloodEn: '~3–5 s',
  },
  {
    metricDe: 'Rendering-Backend',
    metricEn: 'Rendering backend',
    rustDe: 'egui (OpenGL / wgpu)',
    rustEn: 'egui (OpenGL / wgpu)',
    bloodDe: 'Natives pkg/ui (D3D12 + DirectWrite + GPU-Bézier-Canvas)',
    bloodEn: 'Native pkg/ui (D3D12 + DirectWrite + GPU Bezier canvas)',
  },
  {
    metricDe: 'Speicher- & Effektsicherheit',
    metricEn: 'Memory & effect safety',
    rustDe: 'Ownership / Borrow Checker, Result<T, E>',
    rustEn: 'Ownership / borrow checker, Result<T, E>',
    bloodDe: 'Ownership + lineare Typen + explizite needs/fails-Effekte',
    bloodEn: 'Ownership + linear types + explicit needs/fails effects',
  },
];

export const CRIMSONTREE_MODULES: CrimsonTreeModule[] = [
  {
    file: 'main.blood',
    roleDe: 'CLI-Validierung (--screenshot), Font-/Icon-/Drag&Drop-Setup, Auto-Elevation & PoolTasks-Worker.',
    roleEn: 'CLI validation (--screenshot), font/icon/drag-drop setup, smart elevation & PoolTasks workers.',
  },
  {
    file: 'app.blood',
    roleDe: 'Deklarative GPU-UI (Simple & Advanced Mode, Explorer-Pagination, Treemap-Hit-Testing, Modals).',
    roleEn: 'Declarative GPU UI (Simple & Advanced modes, Explorer pagination, Treemap hit-testing, modals).',
  },
  {
    file: 'scanner.blood',
    roleDe: 'Iterativer, zyklussicherer Scanner, Win32-FFI-Bindings, Cluster-Größen & JSON-Persistenz.',
    roleEn: 'Iterative cycle-safe scanner, Win32 FFI bindings, real cluster sizes & JSON persistence.',
  },
  {
    file: 'analytics.blood',
    roleDe: 'Top-100-Sammler, Dateitypen, Speicheralter & Streaming-SHA-256-Duplikat-Worker.',
    roleEn: 'Bounded Top-100 collector, file types, storage age & streaming SHA-256 duplicate worker.',
  },
  {
    file: 'treemap.blood & roots.blood',
    roleDe: 'Squarified-Treemap-Layout-Engine & hochauflösende fraktale Crimson-Roots-Canvas.',
    roleEn: 'Squarified treemap layout engine & high-detail fractal crimson roots GPU canvas.',
  },
  {
    file: 'native/win_icon.c',
    roleDe: '~290 Zeilen Win32-FFI (\\\\?\\-Langpfade, Cluster-Größen, Locale, Laufwerke, UAC, WM_DROPFILES).',
    roleEn: '~290 lines of Win32 FFI (\\\\?\\ long paths, cluster sizes, locale, drives, UAC, WM_DROPFILES).',
  },
];

export const CRIMSONTREE_SECURITY: CrimsonTreeSecurityItem[] = [
  {
    id: 'zero-telemetry',
    titleDe: '100 % Offline · 0 Telemetrie · 0 Secrets',
    titleEn: '100% Offline · Zero Telemetry · Zero Secrets',
    badge: 'OFFLINE',
    detailDe:
      'Keine Netzwerkaufrufe, kein Cloud-Konto, keine eingebetteten API-Keys oder Tokens — im gesamten Quellcode und der Git-Historie geprüft.',
    detailEn:
      'Makes zero network requests, requires no cloud account, and contains zero embedded API keys or tokens across source and history.',
  },
  {
    id: 'zip-slip',
    titleDe: 'Gehärteter Setup-Stub & Zip-Slip-Guard',
    titleEn: 'Hardened Setup Stub & Zip-Slip Guard',
    badge: 'INSTALLER',
    detailDe:
      'Der selbstentpackende Rust-GUI-Installer prüft Zielpfade mit Pflicht-Backslash-Boundary, lehnt ..-Traversal & Steuerzeichen ab und validiert --dir strikt.',
    detailEn:
      'The self-extracting Rust GUI installer enforces trailing-backslash root prefix verification, rejects .. traversal & control chars, and strictly validates --dir.',
  },
  {
    id: 'uninstaller',
    titleDe: 'Injection-sicherer Base64-Uninstaller',
    titleEn: 'Injection-Safe Base64 Uninstaller',
    badge: 'ZERO CMD.EXE',
    detailDe:
      'Deinstalliert sauber über Windows-Einstellungen -> Apps per Base64-kodiertem PowerShell Remove-Item -LiteralPath — ohne cmd.exe und ohne String-Interpolation.',
    detailEn:
      'Registers clean removal in Windows Settings -> Apps using Base64-encoded PowerShell Remove-Item -LiteralPath — zero cmd.exe and zero shell interpolation.',
  },
  {
    id: 'export-hardening',
    titleDe: 'Export-Härtung & Ressourcen-Grenzen',
    titleEn: 'Export Hardening & Resource Bounds',
    badge: 'CWE-79 / 1236',
    detailDe:
      'HTML-Escaping + CSP, CSV-Formelneutralisierung, Markdown-Sanitizing, 5.000-Fehler-Cap mit dropped_errors-Zähler und 18 grüne Automatik-Tests (16 Blood + 2 Cargo).',
    detailEn:
      'HTML escaping + CSP, CSV formula neutralization, Markdown sanitization, 5,000-error cap with dropped_errors counter, and 18 passing automated tests (16 Blood + 2 Cargo).',
  },
];

export const CRIMSONTREE_BUILD_CODE = {
  installerDe: `# 1. Windows x64 Setup herunterladen (v0.2.0)
#    Installiert nach %LOCALAPPDATA%\\Programs\\CrimsonTree
#    inkl. Startmenü- & Desktop-Verknüpfung + sauberer Deinstallation

# 2. SHA-256 Prüfsumme vor dem Start verifizieren (PowerShell)
Get-FileHash .\\CrimsonTree-0.2.0-Setup.exe -Algorithm SHA256
# Erwartet:
# 3DE142BE9CD9B890E5033BFCE04A883B8B585E083988922F8DB71094D48552F0

# 3. Oder eigenes Release-Paket (Setup.exe + Portable ZIP + SHA256SUMS) bauen
powershell -ExecutionPolicy Bypass -File .\\installer\\build-release.ps1`,
  installerEn: `# 1. Download the Windows x64 installer (v0.2.0)
#    Installs to %LOCALAPPDATA%\\Programs\\CrimsonTree
#    with Start Menu & Desktop shortcuts + clean Windows uninstall

# 2. Verify SHA-256 checksum before launching (PowerShell)
Get-FileHash .\\CrimsonTree-0.2.0-Setup.exe -Algorithm SHA256
# Expected:
# 3DE142BE9CD9B890E5033BFCE04A883B8B585E083988922F8DB71094D48552F0

# 3. Or build your own release bundle (Setup.exe + Portable ZIP + SHA256SUMS)
powershell -ExecutionPolicy Bypass -File .\\installer\\build-release.ps1`,
  sourceDe: `# Voraussetzung: Blood Toolchain v0.0.28+ (blood --version)

# Typprüfung, Lint & alle 16 Tests ausführen
blood check --all-errors
blood lint
blood test

# Native Windows-GUI-Binary bauen (~3,6 MB, ohne Konsolenfenster)
blood build crimson_tree.main --release --lto=thin -o crimson-tree.exe

# Interaktiv starten oder Headless-GPU-Screenshot erstellen
.\\crimson-tree.exe
.\\crimson-tree.exe --screenshot shots/now.png`,
  sourceEn: `# Prerequisite: Blood toolchain v0.0.28+ (blood --version)

# Type-check, lint & run all 16 unit, security & async scan tests
blood check --all-errors
blood lint
blood test

# Build native Windows GUI executable (~3.6 MB, zero console window)
blood build crimson_tree.main --release --lto=thin -o crimson-tree.exe

# Launch interactively or capture a headless GPU screenshot
.\\crimson-tree.exe
.\\crimson-tree.exe --screenshot shots/now.png`,
} as const;

export const CRIMSONTREE_CLI_COMMANDS: CrimsonTreeCliCommand[] = [
  {
    cmd: 'blood check --all-errors',
    descDe: 'Strikte Typ- und Effektprüfung über alle Blood-Module.',
    descEn: 'Strict type and effect checking across all Blood modules.',
  },
  {
    cmd: 'blood lint',
    descDe: 'Statische Code-Qualitätsprüfung der Blood-Toolchain.',
    descEn: 'Static code quality checks from the Blood toolchain.',
  },
  {
    cmd: 'blood test',
    descDe: '16 Tests für Scanner, Exporte, Streaming-SHA-256 & Security.',
    descEn: '16 tests covering scanner, exports, streaming SHA-256 & security.',
  },
  {
    cmd: '--screenshot <path.png>',
    descDe: 'Erzeugt einen non-interaktiven Headless-GPU-Screenshot der App.',
    descEn: 'Captures a non-interactive headless GPU screenshot of the app.',
  },
  {
    cmd: 'installer\\build-release.ps1',
    descDe: 'Erstellt Setup.exe, Portable-ZIP und SHA256SUMS.txt in einem Schritt.',
    descEn: 'Builds Setup.exe, Portable ZIP, and SHA256SUMS.txt in one step.',
  },
];
