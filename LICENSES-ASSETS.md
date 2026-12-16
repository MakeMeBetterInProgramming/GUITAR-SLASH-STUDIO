# Lizenzen & Asset-Nachweise / Licenses & Asset Attributions — Guitar Slash Studio v2.0.1

<p align="center">
  <strong><a href="#deutsch">🇩🇪 Deutsch</a></strong> &nbsp;|&nbsp;
  <strong><a href="#english">🇬🇧 English</a></strong>
</p>

> **Hinweis / Note on `LICENSE`:** Der rechtsverbindliche Text der **GNU General Public License v3.0 (GPLv3)** liegt unverändert im englischen Original in [`LICENSE`](./LICENSE) (gemäß den Richtlinien der Free Software Foundation). Eine inoffizielle deutsche Übersetzung stellt die FSF unter <https://www.gnu.org/licenses/gpl-3.0.de.html> bereit. / The legally binding **GNU General Public License v3.0 (GPLv3)** text is provided verbatim in [`LICENSE`](./LICENSE).

---

<a id="deutsch"></a>

## 🇩🇪 Deutsch — Lizenzen & Asset-Nachweise

Dieses Dokument führt sämtliche Bestandteile des Repositories **Guitar Slash Studio v2.0.1** sowie deren jeweilige Urheber und Lizenzbedingungen auf.

### 1. Quellcode (Web-App, PWA & Testskripte)

- **Umfang:** `index.html`, `sw.js`, `manifest.webmanifest`, `assets/icons/icon-192.png`, `assets/icons/icon-512.png`, `scripts/test-full-features.mjs`, `scripts/test-spider-2d3d.mjs`
- **Urheber:** Copyright © 2026 **Frank Kuempel**
- **Lizenz:** **GNU General Public License v3.0 (GPLv3)** — vollständiger Lizenztext in [`LICENSE`](./LICENSE).
- **Externe Abhängigkeiten / Drittanbieter-Bibliotheken:** Keine. Die Anwendung besteht zu 100 % aus eigenständigem HTML5, CSS3, Vanilla JavaScript, SVG und der Web Audio API ohne externe CDNs, Tracker oder Fremdbibliotheken.

### 2. Konzertgitarren-Audio-Samples (`./samples/`)

- **Umfang:** Alle 111 Multi-Sample-Dateien (`samples/S01_*.ogg` bis `samples/S06_*.ogg`) sowie `samples/manifest.json` (remastered aus verlustfreien Originalaufnahmen in 48 kHz / 192 kbps Ogg Vorbis).
- **Künstler / Aufnahme:** Eingespielt und aufgenommen von **Gisbert Keller**.
- **Lizenz:** **Creative Commons Attribution 4.0 International (CC BY 4.0)**  
  (<https://creativecommons.org/licenses/by/4.0/>)
- **Hinweis zur Namensnennung:** Bei Weitergabe, Bearbeitung oder Verwendung der Audio-Samples ist der Urheber **Gisbert Keller** angemessen zu nennen und auf die Lizenz CC BY 4.0 hinzuweisen.

### 3. Bühnen-Hintergrundbilder (`./assets/stage-bg/`)

#### 3a. Konzertgitarren-, Salon-, Opernhaus- & Orchester-Motive (`.webp` & `stage_*.jpg`)
- **Umfang:** `concert_guitar.webp`, `opera_house.webp`, `symphony_orchestra.webp`, `chamber_hall.webp` sowie die 10 Konzertgitarren-/Salon-Szenen (`stage_spanish_salon.jpg`, `stage_vienna_salon.jpg`, `stage_florence_parlor.jpg`, `stage_vienna_chamber.jpg`, `stage_cathedral_hall.jpg`, `stage_rio_concert.jpg`, `stage_alhambra_night.jpg`, `stage_aranjuez_stage.jpg`, `stage_havana_modern.jpg`, `stage_luthier_workshop.jpg`) und `assets/stage-bg/manifest.json`.
- **Herkunft:** Eigene bzw. KI-generierte Motive, exklusiv erstellt für **Guitar Slash Studio** (Copyright © 2026 Frank Kuempel).

#### 3b. Komponisten-Portraits (`.jpg` via Wikimedia Commons)
Alle 10 historischen bzw. frei lizenzierten Portraits der Gitarrenmeister wurden über **Wikimedia Commons** bezogen und für die 2D/3D-Bühne auf `1280×960` (Low-Key-Rahmen & Vignette) aufbereitet:

| Datei | Komponist | Quelle (Wikimedia Commons) | Urheber | Lizenz |
| :--- | :--- | :--- | :--- | :--- |
| `tarrega_study.jpg` | Francisco Tárrega | `File:Francisco Tárrega full.jpg` | Unbekannt (historisch) | Public Domain |
| `sor_vienna.jpg` | Fernando Sor | `File:Fernando_Sor.jpg` | Godefroy Engelmann / Joseph Bordes | Public Domain |
| `carcassi_florence.jpg` | Matteo Carcassi | `File:Matteo_Carcassi_(1792-1853).jpg` | Unbekannt (historisch) | Public Domain |
| `giuliani_chamber.jpg` | Mauro Giuliani | `File:Mauro_Giuliani.jpeg` | NYPL Digital Gallery (historisch) | Public Domain |
| `barrios_cathedral.jpg` | Agustín Barrios | `File:Agustín_Barrios_1922.jpg` | Unbekannt (1922) | Public Domain |
| `villalobos_rio.jpg` | Heitor Villa-Lobos | `File:Heitor Villa-lobos TA.jpg` | Fritz Cohen | Public Domain |
| `albeniz_alhambra.jpg` | Isaac Albéniz | `File:Isaac_Albéniz,_de_Napoleon.jpg` | Napoleón (Barcelona) | Public Domain |
| `rodrigo_aranjuez.jpg` | Joaquín Rodrigo | `File:Joaquin_Rodrigo_en_Rosario.JPG` | Mrexcel | CC BY-SA 4.0 |
| `brouwer_havana.jpg` | Leo Brouwer | `File:Leo Brouwer, 1980, Bestanddeelnr 931-1669 (cropped).jpg` | Hans van Dijk / Anefo | CC0 |
| `segovia_luthier.jpg` | Andrés Segovia | `File:Andres Segovia in het Concertgebouw, Bestanddeelnr 914-4770.jpg` | Jack de Nijs / Anefo | CC0 |

### 4. Lizenz-Kompatibilitätsprüfung

| Komponente | Pfad | Urheber | Lizenz | GPLv3-kompatibel |
| :--- | :--- | :--- | :--- | :--- |
| Web-App, PWA & Musiktheorie-Engine | `index.html`, `sw.js`, `manifest.webmanifest` | Frank Kuempel | GNU GPLv3 | Ja (Quellcode) |
| App-Icons | `assets/icons/*.png` | Frank Kuempel | GNU GPLv3 | Ja |
| Automatisierte Testskripte | `scripts/*.mjs` | Frank Kuempel | GNU GPLv3 | Ja (Node-Built-ins) |
| Konzertgitarren-Multi-Samples | `samples/*.ogg` | Gisbert Keller | CC BY 4.0 | Ja (Medien-Asset, sauber getrennt dokumentiert) |
| Konzertsaal- & Gitarren-Hintergründe | `assets/stage-bg/*.webp`, `stage_*.jpg` | Frank Kuempel | Eigene / KI-Motive | Ja |
| Komponisten-Portraits | `assets/stage-bg/*.jpg` | Wikimedia Commons (s. Tabelle 3b) | Public Domain / CC0 / CC BY-SA 4.0 | Ja (sauber attribuiert) |

---

<a id="english"></a>

## 🇬🇧 English — Licenses & Asset Attributions

This document lists all components of the **Guitar Slash Studio v2.0.1** repository along with their respective authors and license terms.

### 1. Source Code (Web App, PWA & Test Scripts)

- **Scope:** `index.html`, `sw.js`, `manifest.webmanifest`, `assets/icons/icon-192.png`, `assets/icons/icon-512.png`, `scripts/test-full-features.mjs`, `scripts/test-spider-2d3d.mjs`
- **Author:** Copyright © 2026 **Frank Kuempel**
- **License:** **GNU General Public License v3.0 (GPLv3)** — full license text in [`LICENSE`](./LICENSE).
- **External Dependencies / Third-Party Libraries:** None. The application is 100% self-contained HTML5, CSS3, Vanilla JavaScript, SVG, and the Web Audio API with no external CDNs, trackers, or third-party runtime libraries.

### 2. Classical Guitar Audio Samples (`./samples/`)

- **Scope:** All 111 multi-sample files (`samples/S01_*.ogg` through `samples/S06_*.ogg`) plus `samples/manifest.json` (remastered from lossless original recordings at 48 kHz / 192 kbps Ogg Vorbis).
- **Artist / Recording:** Performed and recorded by **Gisbert Keller**.
- **License:** **Creative Commons Attribution 4.0 International (CC BY 4.0)**  
  (<https://creativecommons.org/licenses/by/4.0/>)
- **Attribution Requirement:** When redistributing, adapting, or reusing the audio samples, appropriate credit must be given to **Gisbert Keller** along with a reference to the CC BY 4.0 license.

### 3. Stage Background Images (`./assets/stage-bg/`)

#### 3a. Concert Guitar, Salon, Opera House & Orchestra Scenes (`.webp` & `stage_*.jpg`)
- **Scope:** `concert_guitar.webp`, `opera_house.webp`, `symphony_orchestra.webp`, `chamber_hall.webp`, plus the 10 concert guitar / salon scenes (`stage_spanish_salon.jpg`, `stage_vienna_salon.jpg`, `stage_florence_parlor.jpg`, `stage_vienna_chamber.jpg`, `stage_cathedral_hall.jpg`, `stage_rio_concert.jpg`, `stage_alhambra_night.jpg`, `stage_aranjuez_stage.jpg`, `stage_havana_modern.jpg`, `stage_luthier_workshop.jpg`) and `assets/stage-bg/manifest.json`.
- **Origin:** Original / AI-generated visuals created exclusively for **Guitar Slash Studio** (Copyright © 2026 Frank Kuempel).

#### 3b. Composer Portraits (`.jpg` via Wikimedia Commons)
All 10 historical or freely licensed portraits of classical guitar masters were sourced from **Wikimedia Commons** and prepared for the 2D/3D stage at `1280×960` (low-key framing & vignette):

| File | Composer | Source (Wikimedia Commons) | Author | License |
| :--- | :--- | :--- | :--- | :--- |
| `tarrega_study.jpg` | Francisco Tárrega | `File:Francisco Tárrega full.jpg` | Unknown (historical) | Public Domain |
| `sor_vienna.jpg` | Fernando Sor | `File:Fernando_Sor.jpg` | Godefroy Engelmann / Joseph Bordes | Public Domain |
| `carcassi_florence.jpg` | Matteo Carcassi | `File:Matteo_Carcassi_(1792-1853).jpg` | Unknown (historical) | Public Domain |
| `giuliani_chamber.jpg` | Mauro Giuliani | `File:Mauro_Giuliani.jpeg` | NYPL Digital Gallery (historical) | Public Domain |
| `barrios_cathedral.jpg` | Agustín Barrios | `File:Agustín_Barrios_1922.jpg` | Unknown (1922) | Public Domain |
| `villalobos_rio.jpg` | Heitor Villa-Lobos | `File:Heitor Villa-lobos TA.jpg` | Fritz Cohen | Public Domain |
| `albeniz_alhambra.jpg` | Isaac Albéniz | `File:Isaac_Albéniz,_de_Napoleon.jpg` | Napoleón (Barcelona) | Public Domain |
| `rodrigo_aranjuez.jpg` | Joaquín Rodrigo | `File:Joaquin_Rodrigo_en_Rosario.JPG` | Mrexcel | CC BY-SA 4.0 |
| `brouwer_havana.jpg` | Leo Brouwer | `File:Leo Brouwer, 1980, Bestanddeelnr 931-1669 (cropped).jpg` | Hans van Dijk / Anefo | CC0 |
| `segovia_luthier.jpg` | Andrés Segovia | `File:Andres Segovia in het Concertgebouw, Bestanddeelnr 914-4770.jpg` | Jack de Nijs / Anefo | CC0 |

### 4. License Compatibility Audit

| Component | Path | Author | License | GPLv3 Compatible |
| :--- | :--- | :--- | :--- | :--- |
| Web App, PWA & Music Theory Engine | `index.html`, `sw.js`, `manifest.webmanifest` | Frank Kuempel | GNU GPLv3 | Yes (source code) |
| App Icons | `assets/icons/*.png` | Frank Kuempel | GNU GPLv3 | Yes |
| Automated Test Scripts | `scripts/*.mjs` | Frank Kuempel | GNU GPLv3 | Yes (Node built-ins) |
| Classical Guitar Multi-Samples | `samples/*.ogg` | Gisbert Keller | CC BY 4.0 | Yes (media asset, separately attributed) |
| Concert Hall & Guitar Backdrops | `assets/stage-bg/*.webp`, `stage_*.jpg` | Frank Kuempel | Original / AI visuals | Yes |
| Composer Portraits | `assets/stage-bg/*.jpg` | Wikimedia Commons (see Table 3b) | Public Domain / CC0 / CC BY-SA 4.0 | Yes (properly attributed) |
