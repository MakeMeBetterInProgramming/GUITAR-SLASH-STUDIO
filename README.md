# Guitar Slash Studio v2.0

<p align="center">
  <strong><a href="#deutsch">🇩🇪 Deutsch</a></strong> &nbsp;|&nbsp;
  <strong><a href="#english">🇬🇧 English</a></strong>
</p>

---

<a id="deutsch"></a>

## 🇩🇪 Deutsch

**Guitar Slash Studio v2.0 (v2.0.0)** ist eine vollständig offline-fähige, 6-sprachige (`de`, `en`, `es`, `it`, `pt`, `fr`) **Progressive Web App (PWA)** für klassische Konzertgitarre mit **G8-Notenschrift & interaktivem Noten-zu-Akkord-Analyzer (Tab 4)**, 2D/3D-Spinnennetz, Hochformat-Griffbrett Chord Editor, 3-Ebenen-Bass-Achse, Sketch-Speicherverwaltung sowie **MIDI / MusicXML / JSON Import & Export** — umgesetzt in 100 % eigenständigem HTML5, CSS3, Vanilla JavaScript, SVG und der Web Audio API (ohne externe CDNs oder Drittanbieter-Bibliotheken).

### Highlights

- **Klassische Gitarren-Notenschrift (G8) & Tab 4 „Noten → Akkord“:**
  - Dynamische, RAM-gecachte SVG-Notengrafik im oktavierenden Gitarren-Violinschlüssel (`G8`, 1 Oktave höher notiert als klingend) mit automatischen Hilfslinien bis zum tiefen `E6`, farblich hervorgehobenem Basston, Sekunden-Versatz und kollisionsfreien Vorzeichen (`♯`/`♭`).
  - Flexibel steuerbar über den globalen Schalter (**„🎼 Noten: EIN / AUS“** in der Kopfzeile, `localStorage`-persistiert), eigene Bereichs-Schalter in **Ebene a / b / c** sowie der **Sketch-Leiste** und Einzel-Schalter (**`𝄞▾ / 𝄞▸`**) auf jeder Mini-Griffbrett-Kachel.
  - **Tab 4 (Interaktiver Noten-Editor):** Töne direkt per Klick auf Linien/Zwischenräume (`E2–G#5`) setzen, live anhören und sofort Akkordsymbole, Slash-Chords sowie spielbare Gitarren-Voicings inkl. `p-i-m-a`-Zupfmuster erkennen.
- **2D/3D-Spinnennetz & Lagen-Inspektor (Tab 1):**
  - Interaktive 360°-Drehung über alle Raumachsen (X, Y, Z), halbtransparente 3D-Glaskugeln, rotierende Erdkugel als Zentrum, stufenlos skalierbare Bühne und 24 Konzertsaal-, Gitarren- & Komponisten-Hintergründe mit Depth-of-Field, 3D-Parallax und Klang-Reaktion.
- **Hochformat-Griffbrett Chord Editor (Tab 2):**
  - 6 Saiten × 14 Bünde (`O`/`X`-Schalter) mit Live-Akkord- & Slash-Erkennung, G8-Notenschrift und `p-i-m-a`-Anzeige.
- **3-Ebenen-Bass-Achse (`a / b / c`, Tab 3):**
  - 23-Halbton-Chromatik, harmonische Slash-Kadenzen und Pedalbass/Orgelpunkt — mit pro Ebene und pro Kachel umschaltbaren Mini-Griffbrettern (`🎸`) und Notenbildern (`🎼` / `𝄞`).
- **Sketch-Leiste, Lokaler Speicher & MIDI / MusicXML / JSON:**
  - Bis zu 12 Takte mit individueller Griff-Lage, Live-BPM-Steuerung während laufender Sketch-Loop, lokaler Speicherverwaltung (`localStorage`, bis zu 30 Sketches) sowie gehärtetem Import & Export für **MIDI (`.mid`)**, **MusicXML 3.1 (`.musicxml`)** und **Studio-JSON (`.json`)**.
- **Konzertgitarren-Audio-Engine & 3D-Diagnose:**
  - 111 dynamisch geschichtete Multi-Samples (`p`, `mf`, `f`, Round-Robin, 48 kHz / 192 kbps Ogg Vorbis) mit homogenem Down-Strum, 7 Raum-Presets (Standard: *Chamber*), EQ, De-Esser, Stereo-Breite, JSON-Setup-Import/-Export sowie 9s-3D-Wasserfall-Spektrogramm, Delta-Solo-Abhöre und 48-kHz-WAV-Export.
- **Offline-PWA & Mehrsprachigkeit:**
  - Installierbar auf iPadOS/iOS, Android und Desktop via `manifest.webmanifest` und Service Worker (`sw.js`), vollständig übersetzt in **Deutsch, English, Español, Italiano, Português und Français** (inkl. 10-Kapitel-Bedienungsanleitung).

### Lokal starten

```bash
python -m http.server 8080
```

Anschließend im Browser öffnen: `http://localhost:8080/`

### Lizenzen & Credits

- **Quellcode (`index.html`, `sw.js`, `manifest.webmanifest`, `scripts/`):**  
  Copyright © 2026 **Frank Kuempel** — lizenziert unter der **GNU General Public License v3.0 (GPLv3)**. Der rechtsverbindliche englische Originaltext befindet sich in [`LICENSE`](./LICENSE) sowie direkt in der App unter **„⚖️ Credits & Lic.“**.
- **Konzertgitarren-Audio-Samples (`./samples/`):**  
  Eingespielt und aufgenommen von **Gisbert Keller** — lizenziert unter **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
- **Bühnen-Hintergrundbilder (`./assets/stage-bg/`):**  
  Eigene / KI-generierte Konzertsaal- & Gitarrenmotive sowie frei lizenzierte Komponisten-Portraits über Wikimedia Commons.

Alle Details und Einzelnachweise zu den Lizenzen findest du zweisprachig in [`LICENSES-ASSETS.md`](./LICENSES-ASSETS.md).

---

<a id="english"></a>

## 🇬🇧 English

**Guitar Slash Studio v2.0 (v2.0.0)** is a fully offline-capable, 6-language (`de`, `en`, `es`, `it`, `pt`, `fr`) **Progressive Web App (PWA)** for classical concert guitar featuring **G8 staff notation & an interactive Notes → Chord Analyzer (Tab 4)**, a 2D/3D harmonic chord web, a portrait fretboard chord editor, a 3-layer bass axis, local sketch management, and **MIDI / MusicXML / JSON import & export** — built in 100% self-contained HTML5, CSS3, Vanilla JavaScript, SVG, and the Web Audio API (zero external CDNs or third-party runtime libraries).

### Highlights

- **Classical Guitar Staff Notation (G8) & Tab 4 “Notes → Chord”:**
  - Dynamic, RAM-cached SVG engraving in octaving treble clef (`G8`, written one octave higher than sounding pitch) with automatic ledger lines down to low `E6`, brass bass-note highlight, second-interval cluster offsets, and collision-free accidentals (`♯`/`♭`).
  - Flexible visibility controls via the global header toggle (**“🎼 Notation: ON / OFF”**, persisted in `localStorage`), dedicated section toggles for **Layer a / b / c** and the **Sketch Bar**, plus individual per-tile toggles (**`𝄞▾ / 𝄞▸`**) on every mini-fretboard card.
  - **Tab 4 (Interactive Staff Editor):** Click staff lines or spaces (`E2–G#5`) to place notes, audition chords/arpeggios live, and automatically detect chord symbols, slash chords, and playable guitar voicings with `p-i-m-a` right-hand fingerings.
- **2D/3D Harmonic Web & Voicing Inspector (Tab 1):**
  - Interactive unlimited 360° rotation across all three axes (X, Y, Z), semi-transparent 3D glass orbs, a rotating Earth centerpiece, steplessly resizable stage, and 24 concert hall, guitar, and composer backdrops with Depth-of-Field, 3D parallax, and harmonic light response.
- **Portrait Fretboard Chord Editor (Tab 2):**
  - 6 strings × 14 frets (`O`/`X` toggles) with live chord & slash-chord recognition, G8 notation, and `p-i-m-a` fingering display.
- **3-Layer Bass Axis (`a / b / c`, Tab 3):**
  - 23-semitone chromatic bass axis, harmonic slash cadences, and pedal bass / organ point — with per-layer and per-tile toggles for both mini-fretboards (`🎸`) and staff notation (`🎼` / `𝄞`).
- **Sketch Bar, Local Storage & MIDI / MusicXML / JSON:**
  - Up to 12 bars with per-bar voicing positions, live BPM adjustment during an active Sketch Loop, local sketch library (`localStorage`, up to 30 sketches), and hardened import & export for **MIDI (`.mid`)**, **MusicXML 3.1 (`.musicxml`)**, and **Studio JSON (`.json`)**.
- **Classical Guitar Audio Engine & 3D Diagnostics:**
  - 111 velocity-layered multi-samples (`p`, `mf`, `f`, round-robin, 48 kHz / 192 kbps Ogg Vorbis) with homogeneous down-strum, 7 room presets (default: *Chamber*), EQ, de-esser, stereo width, JSON audio setup import/export, plus a 9-second 3D waterfall spectrogram, Delta-Solo monitoring, and 48 kHz WAV export.
- **Offline PWA & Multilingual UI:**
  - Installable on iPadOS/iOS, Android, and desktop via `manifest.webmanifest` and Service Worker (`sw.js`), fully localized in **Deutsch, English, Español, Italiano, Português, and Français** (including a complete 10-chapter user manual).

### Run Locally

```bash
python -m http.server 8080
```

Then open in your browser: `http://localhost:8080/`

### Licenses & Credits

- **Source Code (`index.html`, `sw.js`, `manifest.webmanifest`, `scripts/`):**  
  Copyright © 2026 **Frank Kuempel** — licensed under the **GNU General Public License v3.0 (GPLv3)**. The legally binding full license text is included in [`LICENSE`](./LICENSE) and accessible directly inside the app under **“⚖️ Credits & Lic.”**.
- **Classical Guitar Audio Samples (`./samples/`):**  
  Performed and recorded by **Gisbert Keller** — licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
- **Stage Background Images (`./assets/stage-bg/`):**  
  Original / AI-generated concert hall & guitar scenes plus freely licensed composer portraits via Wikimedia Commons.

For complete bilingual license and attribution details, see [`LICENSES-ASSETS.md`](./LICENSES-ASSETS.md).
