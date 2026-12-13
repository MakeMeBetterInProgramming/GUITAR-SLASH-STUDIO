# Lizenzen & Asset-Nachweise — Guitar Slash Studio v1.0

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

### 3a. Konzertgitarren-, Salon-, Opernhaus- & Orchester-Motive (`.webp` & `stage_*.jpg`)
- **Umfang:** `concert_guitar.webp`, `opera_house.webp`, `symphony_orchestra.webp`, `chamber_hall.webp` sowie die 10 Konzertgitarren-/Salon-Szenen (`stage_spanish_salon.jpg`, `stage_vienna_salon.jpg`, `stage_florence_parlor.jpg`, `stage_vienna_chamber.jpg`, `stage_cathedral_hall.jpg`, `stage_rio_concert.jpg`, `stage_alhambra_night.jpg`, `stage_aranjuez_stage.jpg`, `stage_havana_modern.jpg`, `stage_luthier_workshop.jpg`).
- **Herkunft:** Eigene bzw. KI-generierte Motive, exklusiv erstellt für **Guitar Slash Studio** (Copyright © 2026 Frank Kuempel).

### 3b. Komponisten-Portraits (`.jpg` via Wikimedia Commons)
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

## 4. Lizenz-Kompatibilitätsprüfung

| Komponente | Pfad | Urheber | Lizenz | GPLv3-kompatibel |
| :--- | :--- | :--- | :--- | :--- |
| Web-App & Musiktheorie-Engine | `index.html` | Frank Kuempel | GNU GPLv3 | Ja (Quellcode) |
| Automatisierte Testskripte | `scripts/*.mjs` | Frank Kuempel | GNU GPLv3 | Ja (Node-Built-ins) |
| Konzertgitarren-Multi-Samples | `samples/*.ogg` | Gisbert Keller | CC BY 4.0 | Ja (Medien-Asset, sauber getrennt dokumentiert) |
| Konzertsaal-Hintergründe | `assets/stage-bg/*.webp` | Frank Kuempel | Eigene / KI-Motive | Ja |
| Komponisten-Portraits | `assets/stage-bg/*.jpg` | Wikimedia Commons (s. Tabelle 3b) | Public Domain / CC0 / CC BY-SA 4.0 | Ja (sauber attribuiert) |
