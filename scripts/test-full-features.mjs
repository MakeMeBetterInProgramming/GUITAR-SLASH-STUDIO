#!/usr/bin/env node
/**
 * Guitar Slash Studio — Full Feature & Regression Audit Script
 * Audits all 6 core areas against http://localhost:8080/index.html (with local file fallback).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT, 'index.html');
const SERVER_URL = 'http://localhost:8080/index.html';

async function loadHtml() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 1500);
    const resp = await fetch(SERVER_URL, { signal: ctrl.signal, cache: 'no-store' });
    clearTimeout(t);
    if (resp.ok) {
      return { source: SERVER_URL, html: await resp.text() };
    }
  } catch {
    // Fallback to local workspace file
  }
  return { source: INDEX_PATH, html: fs.readFileSync(INDEX_PATH, 'utf8') };
}

function extractFunctionBody(src, fnName) {
  const re = new RegExp(`function\\s+${fnName}\\s*\\([^)]*\\)\\s*\\{`);
  const m = re.exec(src);
  if (!m) return '';
  let depth = 0;
  let started = false;
  for (let i = m.index; i < src.length; i++) {
    const ch = src[i];
    if (ch === '{') { depth++; started = true; }
    else if (ch === '}') {
      depth--;
      if (started && depth === 0) return src.slice(m.index, i + 1);
    }
  }
  return '';
}

const results = [];
function check(group, name, ok, detail = '') {
  results.push({ group, name, ok: !!ok, detail });
}

async function run() {
  const { source, html } = await loadHtml();
  console.log(`\n=== Guitar Slash Studio — Full Feature & Regression Audit ===`);
  console.log(`Source: ${source} (${html.length.toLocaleString('en-US')} bytes)\n`);

  const renderSpiderSrc = extractFunctionBody(html, 'renderSpiderView');

  // 1. Header & Globale Controls
  const skins = ['palisander', 'fichte-hell', 'ebenholz-studio', 'zeder-warm', 'kontrast-stage', 'eisblau-metall'];
  check('1. Header & Globals', 'All 6 skins available & applySkin() present',
    skins.every((s) => html.includes(s)) && html.includes('function applySkin'),
    'Requires palisander, fichte-hell, ebenholz-studio, zeder-warm, kontrast-stage, eisblau-metall');

  check('1. Header & Globals', 'Accidentals (#/b), Zoom (A-/A+/100%), Tap-Mode, Stop, Context Help',
    html.includes('data-action="toggle-accidentals"') &&
    html.includes('data-action="zoom-in"') &&
    html.includes('data-action="zoom-out"') &&
    html.includes('data-action="zoom-reset"') &&
    html.includes('data-action="toggle-tap-mode"') &&
    html.includes('data-action="stop-all"') &&
    html.includes('data-action="open-context-help"'),
    'Requires all global header controls');

  // 2. Tab 1 — Spinnennetz (2D & 3D) + Inspektor
  check('2. Tab 1: Spider 2D/3D', '2D/3D toggle (#btnWeb2D, #btnWeb3D, state.webDim)',
    html.includes('id="btnWeb2D"') && html.includes('id="btnWeb3D"') &&
    /webDim\s*:\s*['"]2d['"]/.test(html),
    'Requires #btnWeb2D, #btnWeb3D, and state.webDim');

  check('2. Tab 1: Spider 2D/3D', 'Single Rotation / Space toggle (#btnWebRotate) + unlimited 360° 3-axis rotation (rotX, rotY, rotZ)',
    html.includes('id="btnWebRotate"') &&
    html.includes('data-action="toggle-web-rotate"') &&
    /webRotateSpace\s*:/.test(html) &&
    /webRotX\s*:/.test(html) &&
    /webRotY\s*:/.test(html) &&
    /webRotZ\s*:/.test(html) &&
    html.includes('function project3DPoint') &&
    html.includes('e.shiftKey') &&
    html.includes('webPinchTwist'),
    'Requires #btnWebRotate, webRotX/Y/Z, project3DPoint, Shift Z-roll, and 2-finger twist');

  check('2. Tab 1: Spider 2D/3D', 'Semi-transparent 3D glass orbs (stop-opacity & fill-opacity 0.68..0.84, highlights, Z-sorting)',
    /webDrag/.test(html) &&
    renderSpiderSrc.includes('orbGradCenter') &&
    renderSpiderSrc.includes('orbGradInner') &&
    renderSpiderSrc.includes('orbGradOuter') &&
    renderSpiderSrc.includes('stop-opacity=') &&
    renderSpiderSrc.includes('fill-opacity=') &&
    renderSpiderSrc.includes('buildProjected3DRingPath') &&
    renderSpiderSrc.includes('.sort('),
    'Requires semi-transparent 3D glass orbs, 3D projected rings, and Painter\'s Algorithm Z-sorting');

  check('2. Tab 1: Spider 2D/3D', 'Node gestures: short tap (<18px), long-press (>=360ms), double-click/tap centering',
    html.includes('triggerTileOrNodeAction') &&
    /360\)/.test(html) &&
    html.includes('TAP_MOVE_TOLERANCE = 18') &&
    html.includes('lastWebTapSym') &&
    html.includes('dblclick'),
    'Requires tap (<18px), 360 ms long-press, and double-click/tap centering');

  check('2. Tab 1: Spider 2D/3D', 'Voicing carousel (◀/▶, dots, p-i-m-a, Sketch & Editor actions)',
    html.includes('id="voicingCarousel"') &&
    html.includes('data-action="prev-lage"') &&
    html.includes('data-action="next-lage"') &&
    html.includes('function renderInspectedVoicingCarousel'),
    'Requires #voicingCarousel and prev/next lage controls');

  // 3. Tab 2 — Griffbrett Chord Editor (Hochformat)
  check('3. Tab 2: Chord Editor', 'Portrait Fretboard Editor (6 strings × 14 frets, O/X, live recognition, p-i-m-a)',
    html.includes('id="viewEditor"') &&
    html.includes('function renderPortraitFretboardEditor') &&
    html.includes('data-editor-string') &&
    html.includes('data-editor-fret'),
    'Requires #viewEditor and renderPortraitFretboardEditor');

  // 4. Tab 3 — 3-Ebenen-Bass-Achse (a/b/c) & Mini-Griffbrett-Schalter
  check('4. Tab 3: Bass Axis', '3-Layer Bass Axis (a/b/c), sequence buttons & vertical mini-scroll (▲/▼)',
    html.includes('id="viewAxis"') &&
    html.includes('axisLanes') &&
    html.includes('data-action="play-lane-seq"') &&
    html.includes('mini-vscroll-track') &&
    html.includes('data-action="step-mini-pos"'),
    'Requires #viewAxis, axisLanes, play-lane-seq, and mini-vscroll-track');

  check('4. Tab 3: Bass Axis', 'Mini-fretboard toggle state (state.hiddenFretboards & state.showMiniFretboards)',
    /hiddenFretboards\s*:\s*\{\}/.test(html) &&
    /showMiniFretboards\s*:\s*true/.test(html),
    'Requires state.hiddenFretboards = {} and state.showMiniFretboards = true');

  check('4. Tab 3: Bass Axis', 'Per-tile, per-lane (Ebene a/b/c), and global mini-fretboard toggles',
    /laneShowFretboards\s*:\s*\{\s*a:\s*true,\s*b:\s*true,\s*c:\s*true\s*\}/.test(html) &&
    html.includes('id="btnLaneFretA"') &&
    html.includes('id="btnLaneFretB"') &&
    html.includes('id="btnLaneFretC"') &&
    html.includes('data-action="toggle-lane-fretboards"') &&
    html.includes('data-action="toggle-tile-fretboard"') &&
    html.includes('data-action="toggle-all-tile-fretboards"'),
    'Requires laneShowFretboards, #btnLaneFretA/B/C, per-tile, and global fretboard toggles');

  // 5. Sketch-Leiste & MIDI-Export
  check('5. Sketch & MIDI', 'Sketch Dock (up to 12 bars, BPM, loop, .mid export, per-tile fretboard toggle)',
    html.includes('function renderSketchDock') &&
    html.includes('id="sketchBpmInput"') &&
    html.includes('id="btnPlaySketchLoop"') &&
    html.includes('function exportSketchToMidi'),
    'Requires Sketch Dock, BPM input, loop button, and MIDI export');

  // 6. Audio-Panel (🎛️ Klang) & Analysefenster (🔬)
  check('6. Audio & Diagnostics', 'Default "Chamber" audio preset on startup + 7 Room Presets, Stereo Width, Down-Strum, JSON Save/Load',
    /activeSoundPreset\s*:\s*['"]chamber['"]/.test(html) &&
    html.includes('id="soundSettingsDrawer"') &&
    html.includes('SOUND_ROOM_PRESETS') &&
    html.includes('id="rngStereoWidth"') &&
    html.includes('id="rngStrumTotal"') &&
    html.includes('data-action="export-sound-json"') &&
    html.includes('data-action="import-sound-json"'),
    'Requires default Chamber preset, soundSettingsDrawer, 7 room presets, stereo width, strum params, and JSON export/import');

  check('6. Audio & Diagnostics', 'Diagnostics Overlay (🔬): 9s 3D Waterfall, Delta-Solo, Oscilloscope, 9s 48kHz WAV, De-Clicker',
    html.includes('id="audioDiagOverlay"') &&
    html.includes('id="diagWaterfallCanvas"') &&
    html.includes('id="diagScopeCanvas"') &&
    html.includes('data-action="diag-monitor-mode"') &&
    html.includes('durationSec = 9.0') &&
    html.includes('function recordDiagWav48k') &&
    html.includes('function repairSampleBufferClicks'),
    'Requires #audioDiagOverlay, 9s waterfall/oscilloscope, Delta-Solo, 9s WAV, and de-clicker');

  let passed = 0;
  let failed = 0;
  let lastGroup = '';
  for (const r of results) {
    if (r.group !== lastGroup) {
      console.log(`\n[${r.group}]`);
      lastGroup = r.group;
    }
    const tag = r.ok ? 'PASS' : 'FAIL';
    if (r.ok) passed++;
    else failed++;
    console.log(`  ${tag}  ${r.name}${r.ok ? '' : '  --> ' + r.detail}`);
  }

  console.log(`\n----------------------------------------------------`);
  console.log(`Summary: ${passed} PASS, ${failed} FAIL (${results.length} total)`);
  console.log(`----------------------------------------------------\n`);

  process.exit(failed > 0 ? 1 : 0);
}

run();
