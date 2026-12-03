// process for the browser build: blessed checks a few env vars and listens for exit.
const p = require('../../node_modules/process/browser.js');
p.env = Object.assign({}, p.env, { TERM: 'xterm-256color', LANG: 'en_US.UTF-8', COLORTERM: 'truecolor' });
p.platform = 'linux';
p.pid = 1;
p.title = 'browser';
p.stdout = p.stdout || { isTTY: true, columns: 80, rows: 24, write() {}, on() {} };
p.stdin = p.stdin || { isTTY: true, on() {}, setRawMode() {}, resume() {}, pause() {} };
p.exit = function () {};
p.emitWarning = function () {};
p.hrtime = p.hrtime || function () { const t = performance.now(); return [Math.floor(t / 1000), (t % 1000) * 1e6]; };
module.exports = p;
