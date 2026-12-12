#!/usr/bin/env node
/**
 * Guitar Slash Studio — 2D/3D Spider Web & Regression Audit Script
 * Checks index.html (via local HTTP server http://localhost:8080 or local file fallback)
 * for all 2D/3D spider web kinematics, gestures, and intact core modules.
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
    // Fallback to local workspace file (e.g. inside sandbox without localhost access)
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
    if (ch === '{') {
      depth++;
      started = true;
    } else if (ch === '}') {
      depth--;
      if (started && depth === 0) {
        return src.slice(m.index, i + 1);
      }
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
  console.log(`\n=== Guitar Slash Studio — 2D/3D Spider Web Audit ===`);
  console.log(`Source: ${source} (${html.length.toLocaleString('en-US')} bytes)\n`);

  const renderSpiderSrc = extractFunctionBody(html, 'renderSpiderView');

  // 1. 2D/3D-Umschaltung
  check('1. 2D/3D Switch', '#btnWeb2D & #btnWeb3D buttons present',
    html.includes('id="btnWeb2D"') && html.includes('id="btnWeb3D"') &&
    html.includes('data-action="set-web-dim"'),
    'Requires #btnWeb2D, #btnWeb3D, data-action="set-web-dim"');

  check('1. 2D/3D Switch', 'state.webDim initialized & toggled',
    /webDim\s*:\s*['"]2d['"]/.test(html) && /case\s+['"]set-web-dim['"]/.test(html),
    'Requires state.webDim and set-web-dim handler');

  // 2. 2D & 3D Rotation, Pitch, Controls, Drag, Z-Sorting
  check('2. 2D/3D Kinematics', 'state.webYawDeg & state.webPitchDeg exist',
    /webYawDeg\s*:/.test(html) && /webPitchDeg\s*:/.test(html),
    'Requires webYawDeg (0-360°) and webPitchDeg (15-75°) in state');

  check('2. 2D/3D Kinematics', 'Compact rotation controls (⟲ -30°, 0° Reset, ⟳ +30°, Yaw/Pitch sliders, Auto-Rotate)',
    html.includes('data-action="web-rotate-step"') &&
    html.includes('data-action="web-rotate-reset"') &&
    html.includes('id="rngWebYaw"') &&
    html.includes('id="rngWebPitch"') &&
    html.includes('data-action="web-toggle-autorotate"'),
    'Requires step buttons, reset, #rngWebYaw, #rngWebPitch, and Auto-Rotate toggle');

  check('2. 2D/3D Kinematics', 'Pointer drag rotation directly on spider SVG (pointerdown -> pointermove -> pointerup)',
    /webDrag|spiderDrag/.test(html) &&
    html.includes('pointerdown') &&
    html.includes('pointermove') &&
    html.includes('pointerup') &&
    /spiderSvgContainer|\.web-svg/.test(html),
    'Requires interactive drag-to-rotate state on spider SVG');

  check('2. 2D/3D Kinematics', 'renderSpiderView uses webYawDeg + webPitchDeg + cos/sin projection',
    renderSpiderSrc.includes('webYawDeg') &&
    renderSpiderSrc.includes('webPitchDeg') &&
    renderSpiderSrc.includes('Math.cos') &&
    renderSpiderSrc.includes('Math.sin'),
    'renderSpiderView must compute dynamic rotated 2D/3D node coordinates');

  check('2. 2D/3D Kinematics', '3D depth scaling, opacity, and Z-sorting (Painter\'s Algorithm)',
    renderSpiderSrc.includes('.sort(') &&
    renderSpiderSrc.includes('opacity') &&
    renderSpiderSrc.includes('scale('),
    'renderSpiderView must Z-sort nodes back-to-front with depth scale and opacity');

  // 3. Gesten & Interaktion im 2D/3D-Netz
  check('3. Gestures', 'Short tap (< 10 px) opens inspector & plays chord',
    html.includes('triggerTileOrNodeAction') &&
    /Math\.abs\(.*-\s*startX\)\s*>\s*10/.test(html) &&
    html.includes('renderInspectedVoicingCarousel'),
    'Requires tap detection (< 10 px movement) opening Lagen-Griffbrett Inspektor');

  check('3. Gestures', 'Long-press (>= 340 ms) plays opposite mode (Chord <-> Arpeggio)',
    /340\)/.test(html) && html.includes('longPressTriggered'),
    'Requires 340 ms long-press timer for opposite playback mode');

  check('3. Gestures', 'Double-click on web node & "Im Netz zentrieren" center the chord',
    html.includes('dblclick') &&
    /\[data-web-symbol\]/.test(html) &&
    html.includes('setCenterChord'),
    'Requires dblclick handler on [data-web-symbol] calling setCenterChord');

  // 4. Übrige Hauptbereiche intact
  check('4. Core Modules', 'Tab 2: Portrait Fretboard Chord Editor intact',
    html.includes('id="viewEditor"') && html.includes('function renderPortraitFretboardEditor'),
    'Requires #viewEditor and renderPortraitFretboardEditor');

  check('4. Core Modules', 'Tab 3: 3-Layer Bass Axis (a/b/c) & vertical mini-scroll intact',
    html.includes('id="viewAxis"') &&
    html.includes('axisLanes') &&
    html.includes('mini-vscroll-track'),
    'Requires #viewAxis, axisLanes, and vertical mini-vscroll-track');

  check('4. Core Modules', 'Sketch Dock + MIDI (.mid) export intact',
    html.includes('function renderSketchDock') && html.includes('function exportSketchToMidi'),
    'Requires renderSketchDock and exportSketchToMidi');

  check('4. Core Modules', 'Audio Panel (🎛️ Klang), 7 Room Presets & Diagnostics Overlay (🔬) intact',
    html.includes('id="soundSettingsDrawer"') &&
    html.includes('SOUND_ROOM_PRESETS') &&
    html.includes('id="audioDiagOverlay"') &&
    html.includes('id="diagWaterfallCanvas"') &&
    html.includes('function recordDiagWav48k') &&
    html.includes('function repairSampleBufferClicks'),
    'Requires soundSettingsDrawer, SOUND_ROOM_PRESETS, audioDiagOverlay, waterfall, 9s WAV, and de-clicker');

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
