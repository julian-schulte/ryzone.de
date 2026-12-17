# ryzone.de

Zentraler Hub für alle **RYZONES**. Von hier aus geht es direkt in die sechs Themenbereiche:

- **Dev** (`dev.ryzone.de`): Software, Web-Apps, CLI-Tools und Code-Experimente
- **Tech** (`tech.ryzone.de`): Hardware-Setups, Smart Home, Netzwerk und Elektronik
- **Prints** (`prints.ryzone.de`): 3D-Druck, CAD-Konstruktionen und funktionale Bauteile
- **Design** (`design.ryzone.de`): Grafik, Video, 3D-Visuals und Interface-Design
- **Audio** (`audio.ryzone.de`): Musikproduktion, Sounddesign, DAW und Mixing
- **Gaming** (`gaming.ryzone.de`): Games, Setups, Mods und Clips

## Aufbau der Seite

- **Header**: Fixierte Navigation mit RYZONE-Logo, Sprungmarken (`Hub`, `Über RYZO`, `Kontakt`) und direktem `RYZONES`-Switcher.
- **Hero mit interaktivem Hexagon**: Jede der sechs Ecken steht für eine Zone. Beim Überfahren leuchten Ecke, Sektor und die passende Blueprint-Achse auf; links erscheint eine Vorschau ohne Layout-Sprünge. Ein Klick öffnet direkt die gewählte Zone.
- **RYZONE Hub**: Sechs modulare Frosted-Glass-Karten mit technischen Blueprint-Hintergründen und 3D-Hover-Effekt.
- **Über RYZO**: Abgehobener Bereich mit 4:5-Portrait-Platzhalter und kurzem Steckbrief.
- **Kontakt**: Formular mit visuellem Rechen-Captcha, Honeypot-Schutz und PHP-Mailversand an `hi@ryzone.de`.
- **Footer**: Links zu allen RYZONES, Social-Kanälen sowie Dialoge für Impressum und Datenschutz.

## Ordnerstruktur

```text
index.html                  Einstiegspunkt der Seite
public/
  .htaccess                 HTTPS-Weiterleitung, Caching und Security-Header für Apache
  api/contact.php           Serverseitiger Mailversand an hi@ryzone.de (inkl. Captcha-Prüfung)
  brand/                    RYZONE SVG-Logos (Vollmarke und Icon)
src/
  App.tsx                   Seitenaufbau
  data/zones.ts             Zentrale Liste aller RYZONES und Social-Links
  components/               Einzelne Bereiche (Header, Hero, HubGrid, VisionSection, ContactSection, Footer)
  styles/                   Zentrale Farb-, Typografie- und Layout-Tokens (Teko & Inter)
  assets/fonts/             Lokal eingebundene WOFF2-Schriften
```

## Inhalte anpassen

- **Neue Zone hinzufügen oder Texte ändern**: Einfach einen Eintrag in `src/data/zones.ts` anpassen oder ergänzen. Header-Switcher, Hub-Karten und Footer übernehmen die Änderung automatisch.
- **Portraitfoto einfügen**: Den Platzhalter in `src/components/VisionSection.tsx` durch ein eigenes Foto (Format 4:5) ersetzen.
- **Impressum & Datenschutz**: Die Platzhaltertexte liegen in `src/components/LegalDialog.tsx` und sollten vor der endgültigen Veröffentlichung ergänzt werden.

## Kontakt

E-Mail: [hi@ryzone.de](mailto:hi@ryzone.de)  
GitHub: [github.com/julian-schulte](https://github.com/julian-schulte)
