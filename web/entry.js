// Browser version of the terminal site.
// It runs the same blessed UI as the SSH server (src/ui.js), but the "SSH
// stream" is an xterm.js terminal in the page instead of a network socket.
import '@xterm/xterm/css/xterm.css';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { WebLinksAddon } from '@xterm/addon-web-links';

const { EventEmitter } = require('events');
const { Buffer } = require('buffer');
const { createUI } = require('../src/ui');

const C = { bg: '#130a21', text: '#e6d5f7', accent: '#ff7eb6' };

// blessed rounds the hex colours in ui.js down to the nearest of the 256
// terminal colours, which turns the purples into greys. Here the browser can
// show the real colours, so those palette slots are pointed back at the hex
// values from ui.js. (Slot numbers come from blessed's colors.match.)
const PALETTE_FIX = {
  103: '#997db8', 115: '#82ebb3', 117: '#7cd5f2', 147: '#a3b8ff', 189: '#e6d5f7',
  211: '#ff7eb6', 221: '#ffdb70', 232: '#130a21', 233: '#1c0f2e', 234: '#2b1b42',
  236: '#452c63', 239: '#5c457a',
};
function extendedPalette() {
  const hex = (n) => n.toString(16).padStart(2, '0');
  const out = [];
  const steps = [0, 95, 135, 175, 215, 255];
  for (let i = 16; i < 232; i++) {
    const n = i - 16;
    out.push('#' + hex(steps[Math.floor(n / 36)]) + hex(steps[Math.floor(n / 6) % 6]) + hex(steps[n % 6]));
  }
  for (let i = 232; i < 256; i++) { const v = 8 + (i - 232) * 10; out.push('#' + hex(v) + hex(v) + hex(v)); }
  for (const [i, c] of Object.entries(PALETTE_FIX)) out[i - 16] = c;
  return out;
}

// Pick a font size so a laptop screen gets about 120 columns and a phone
// still gets something readable.
function pickFontSize() {
  const w = window.innerWidth;
  if (w < 420) return 8;
  if (w < 500) return 9;
  if (w < 800) return 11;
  return Math.max(12, Math.min(16, Math.floor(w / 120 / 0.6)));
}

const term = new Terminal({
  fontFamily: '"JetBrains Mono", "Cascadia Mono", Menlo, Consolas, monospace',
  fontSize: pickFontSize(),
  lineHeight: 1.05,
  cursorBlink: false,
  cursorStyle: 'bar',
  cursorInactiveStyle: 'none',
  allowProposedApi: true,
  scrollback: 0,
  theme: {
    background: C.bg,
    foreground: C.text,
    cursor: C.bg,
    cursorAccent: C.bg,
    selectionBackground: '#452c63',
    extendedAnsi: extendedPalette(),
  },
});
const fit = new FitAddon();
term.loadAddon(fit);
term.loadAddon(new WebLinksAddon((_e, uri) => window.open(uri, '_blank', 'noopener')));
term.open(document.getElementById('term'));
fit.fit();

let stream = null;
let screen = null;

// A stand-in for the ssh2 channel that ui.js normally gets.
function makeStream() {
  const s = new EventEmitter();
  s.isTTY = true;
  s.columns = term.cols;
  s.rows = term.rows;
  s.writable = true;
  s.readable = true;
  s.write = (data) => { term.write(typeof data === 'string' ? data : new Uint8Array(data)); return true; };
  s.end = () => { s.emit('end'); s.emit('close'); };
  s.setRawMode = () => {};
  s.resume = () => {};
  s.pause = () => {};
  s.setEncoding = () => {};
  s.isRaw = true;
  return s;
}

async function start() {
  term.reset();
  stream = makeStream();
  stream.on('close', () => {
    screen = null;
    // Ctrl+C ends the SSH session; in the browser, start a fresh one instead.
    setTimeout(start, 150);
  });
  const ptyInfo = { cols: term.cols, rows: term.rows, term: 'xterm-256color' };
  ({ screen } = await createUI(stream, ptyInfo));
}

term.onData((d) => { if (stream) stream.emit('data', Buffer.from(d, 'utf8')); });

term.onResize(({ cols, rows }) => {
  if (!stream) return;
  stream.columns = cols;
  stream.rows = rows;
  stream.emit('resize');
  if (screen) screen.emit('resize');
});

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const size = pickFontSize();
    if (term.options.fontSize !== size) term.options.fontSize = size;
    fit.fit();
  }, 80);
});

document.fonts?.ready.then(() => fit.fit());
start().then(() => term.focus());
// Clicking a section name in the tab bar opens it. Phones have no Tab key,
// so this is how people get around there.
const SECTIONS = ['home', 'about', 'work', 'projects', 'publications', 'contact'];
document.getElementById('term').addEventListener('click', (ev) => {
  term.focus();
  const screenEl = term.element && term.element.querySelector('.xterm-screen');
  if (!screenEl || !stream) return;
  const r = screenEl.getBoundingClientRect();
  const col = Math.floor((ev.clientX - r.left) / (r.width / term.cols));
  const row = Math.floor((ev.clientY - r.top) / (r.height / term.rows));
  if (row !== 2) return; // the tab bar is the third line
  const line = term.buffer.active.getLine(row)?.translateToString(true) ?? '';
  const lower = line.toLowerCase();
  for (const name of SECTIONS) {
    const at = lower.indexOf(name);
    if (at !== -1 && col >= at - 2 && col <= at + name.length + 1) {
      stream.emit('data', Buffer.from(name + '\r', 'utf8'));
      return;
    }
  }
});
