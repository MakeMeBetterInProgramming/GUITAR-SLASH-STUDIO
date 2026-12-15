# Guitar Slash Studio v2.0

**Guitar Slash Studio v2.0 (v2.0.0)** ist eine vollständig offline-fähige, 6-sprachige (`de`, `en`, `es`, `it`, `pt`, `fr`) Progressive Web App (PWA) für klassische Konzertgitarre mit **G8-Notenschrift & interaktivem Noten-zu-Akkord-Analyzer (Tab 4)**, 2D/3D-Spinnennetz, Griffbrett Chord Editor, 3-Ebenen-Bass-Achse, Sketch-Speicherung und **MIDI / MusicXML / JSON Import & Export** — umgesetzt in 100 % eigenständigem HTML5, CSS3, Vanilla JavaScript, SVG und der Web Audio API.

## Highlights

- **2D/3D-Spinnennetz & Lagen-Inspektor:** Interaktive 360°-Drehung über alle Raumachsen (X, Y, Z), halbtransparente 3D-Glaskugeln, rotierende Erdkugel als Zentrum, stufenlos skalierbare Bühne und frei konfigurierbare Konzertsaal-/Komponisten-Hintergründe mit Depth-of-Field & 3D-Parallax.
- **Hochformat-Griffbrett Chord Editor:** 6 Saiten × 14 Bünde mit Live-Akkord- & Slash-Erkennung sowie `p-i-m-a`-Zupfmuster-Anzeige.
- **3-Ebenen-Bass-Achse (`a / b / c`):** Chromatik, Kadenzen und Pedalbass mit einzeln und pro Ebene umschaltbaren Mini-Griffbrettern.
- **Sketch-Leiste & MIDI-Export:** Bis zu 12 Takte mit individueller Griff-Lage, BPM-Steuerung, Loop-Wiedergabe und `.mid`-Export.
- **Konzertgitarren-Audio-Engine:** 111 dynamisch geschichtete Multi-Samples (`p`, `mf`, `f`, Round-Robin) mit homogenem Down-Strum, 7 Raum-Presets (Standard: *Chamber*), EQ, De-Esser, Stereo-Breite, JSON-Setup-Import/-Export sowie 9s-3D-Wasserfall-Spektrogramm, Delta-Solo-Abhöre und 48-kHz-WAV-Export.

## Lokal starten

```bash
python -m http.server 8080
```

Anschließend im Browser öffnen: `http://localhost:8080/`

## Lizenzen & Credits

- **Quellcode (`index.html`, `scripts/`):**  
  Copyright © 2026 **Frank Kuempel** — lizenziert unter der **GNU General Public License v3.0 (GPLv3)**. Den vollständigen Lizenztext findest du in [`LICENSE`](./LICENSE) sowie direkt in der App unter **„⚖️ Credits & Lic.“**.
- **Konzertgitarren-Audio-Samples (`./samples/`):**  
  Eingespielt und aufgenommen von **Gisbert Keller** — lizenziert unter **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
- **Bühnen-Hintergrundbilder (`./assets/stage-bg/`):**  
  Eigene / KI-generierte Konzertsaal- & Komponisten-Motive für *Guitar Slash Studio*.

Weitere Details zur Lizenzierung aller Assets findest du in [`LICENSES-ASSETS.md`](./LICENSES-ASSETS.md).
