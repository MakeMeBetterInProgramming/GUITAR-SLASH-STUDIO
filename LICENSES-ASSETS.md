# Lizenzen & Asset-Nachweise — Guitar Slash Studio

Dieses Dokument führt sämtliche Bestandteile des Repositories **Guitar Slash Studio** sowie deren jeweilige Urheber und Lizenzbedingungen auf.

## 1. Quellcode (Web-App & Testskripte)

- **Umfang:** `index.html`, `scripts/test-full-features.mjs`, `scripts/test-spider-2d3d.mjs`
- **Urheber:** Copyright © 2026 **Frank Kuempel**
- **Lizenz:** **GNU General Public License v3.0 (GPLv3)** — vollständiger Lizenztext in [`LICENSE`](./LICENSE).
- **Externe Abhängigkeiten / Drittanbieter-Bibliotheken:** Keine. Die Anwendung besteht zu 100 % aus eigenständigem HTML5, CSS3, Vanilla JavaScript, SVG und der Web Audio API ohne externe CDNs, Tracker oder Fremdbibliotheken.

## 2. Konzertgitarren-Audio-Samples (`./samples/`)

- **Umfang:** Alle 111 Multi-Sample-Dateien (`samples/S01_*.ogg` bis `samples/S06_*.ogg`) sowie `samples/manifest.json` (remastered aus verlustfreien Originalaufnahmen in 48 kHz / 192 kbps Ogg Vorbis).
- **Künstler / Aufnahme:** Eingespielt und aufgenommen von **Gisbert Keller**.
- **Lizenz:** **Creative Commons Attribution 4.0 International (CC BY 4.0)**  
  (<https://creativecommons.org/licenses/by/4.0/>)
- **Hinweis zur Namensnennung:** Bei Weitergabe, Bearbeitung oder Verwendung der Audio-Samples ist der Urheber **Gisbert Keller** angemessen zu nennen und auf die Lizenz CC BY 4.0 hinzuweisen.

## 3. Bühnen-Hintergrundbilder (`./assets/stage-bg/`)

- **Umfang:** Fotorealistische Konzertsaal-, Opernhaus-, Orchester-, Gitarren- und Komponisten-Motive (`concert_guitar.webp`, `opera_house.webp`, `symphony_orchestra.webp`, `chamber_hall.webp` sowie optionale Komponisten-Motive in `assets/stage-bg/`).
- **Herkunft:** Eigene bzw. KI-generierte Motive, exklusiv erstellt für **Guitar Slash Studio** (Copyright © 2026 Frank Kuempel).
- **Verwendung:** Frei nutzbar im Rahmen von **Guitar Slash Studio**; keine fremden Stock-Lizenzen oder Drittanbieter-Bildrechte enthalten.

## 4. Lizenz-Kompatibilitätsprüfung

| Komponente | Pfad | Urheber | Lizenz | GPLv3-kompatibel |
| :--- | :--- | :--- | :--- | :--- |
| Web-App & Musiktheorie-Engine | `index.html` | Frank Kuempel | GNU GPLv3 | Ja (Quellcode) |
| Automatisierte Testskripte | `scripts/*.mjs` | Frank Kuempel | GNU GPLv3 | Ja (Node-Built-ins) |
| Konzertgitarren-Multi-Samples | `samples/*.ogg` | Gisbert Keller | CC BY 4.0 | Ja (Medien-Asset, sauber getrennt dokumentiert) |
| Bühnen-Hintergründe | `assets/stage-bg/*` | Frank Kuempel | Eigene / KI-Motive | Ja |
