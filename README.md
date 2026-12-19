# ryzone.de

Central hub for all **RYZONES**. Connects six separate project zones from a single landing page:

- **Dev** (`dev.ryzone.de`): software, web apps, CLI tools, and code experiments
- **Tech** (`tech.ryzone.de`): hardware setups, smart home, networking, and DIY electronics
- **Prints** (`3d.ryzone.de`): 3D printing, CAD designs, and functional parts
- **Design** (`design.ryzone.de`): graphics, video editing, 3D visuals, and UI work
- **Audio** (`audio.ryzone.de`): music production, sound design, DAW projects, and mixing
- **Gaming** (`gaming.ryzone.de`): games, setups, mods, and clips

## Structure & Features

- **Header**: Sticky glass navigation bar with the RYZONE logo, section anchor links (`Hub`, `Über RYZO`, `Kontakt`), a `DE / EN` language toggle, and a direct `RYZONES` switcher menu.
- **Localization (`i18next`)**: Automatic browser language detection (`de` and `en`) with manual switching persisted in `localStorage` and local JSON catalogs under `src/locales/`.
- **Interactive Hexagon Hero**: Each of the six hexagon corners maps to one zone. Hovering highlights the corner, its sector, and the matching blueprint axis while updating the preview card smoothly without layout jumps. Clicking opens the selected zone directly.
- **RYZONE Hub**: Six modular frosted-glass cards with technical blueprint vector backdrops and a cursor-localized 3D lift hover effect.
- **About RYZO**: Elevated dark band with a 4:5 portrait placeholder and a compact profile summary.
- **Contact**: Form with a visual math captcha, honeypot field, and server-side PHP mail delivery to `hi@ryzone.de`.
- **Footer**: Direct links to all RYZONES, social links, and protected legal notice / privacy policy modals (bilingual DE/EN with Canvas + click-to-reveal anti-scraper protection).
- **Subdomain Landing Pages**: Shared Tech-Noir layout automatically generated for all six RYZONES (`dev`, `tech`, `3d`, `design`, `audio`, `gaming`) with custom animated blueprint backdrops, kinetic hero headers, and local `?zone=<slug>` preview support.

## Directory Layout

```text
index.html                  Entry HTML document
agytmpl/                    AGY Templates subsite (agytmpl.ryzone.de, Git submodule)
public/
  .htaccess                 Apache HTTPS redirect, caching, and security headers
  api/contact.php           Server-side mail handler for hi@ryzone.de (with captcha check)
  brand/                    RYZONE SVG logos (full lockup and icon mark)
src/
  App.tsx                   Main page composition
  i18n.ts                   i18next setup with browser language detection (de / en)
  locales/                  Translation JSON files (de, en)
  data/zones.ts             Central configuration for all RYZONES and social links
  components/               UI sections (Header, Hero, HubGrid, VisionSection, ContactSection, Footer)
  styles/                   Central color, typography, and layout tokens (Teko & Inter)
  assets/fonts/             Self-hosted WOFF2 font subsets
```

## Customization

- **Add or edit zones**: Update `src/data/zones.ts`. The header switcher, hub grid, and footer update automatically.
- **Replace the portrait placeholder**: Swap the placeholder frame in `src/components/VisionSection.tsx` with a 4:5 portrait image.
- **Legal notice & privacy policy**: Personal imprint/privacy details are injected at build time from a local gitignored `.env` (`PUBLIC_LEGAL_*`) and rendered via Canvas + click-to-reveal to protect against automated scraping.

## Contact

Email: [hi@ryzone.de](mailto:hi@ryzone.de)  
GitHub: [github.com/julian-schulte](https://github.com/julian-schulte)
