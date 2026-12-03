// A tiny read-only file system for the browser build.
// blessed reads its terminfo from disk and ui.js reads the ASCII portrait,
// so those files are bundled in and served from memory. Writes do nothing.
const { Buffer } = require('buffer');
const VFILES = require('virtual-files');

function find(p) {
  p = String(p).replace(/\\/g, '/');
  for (const key of Object.keys(VFILES)) {
    if (p === key || p.endsWith('/' + key)) return key;
  }
  return null;
}

function enoent(p) {
  const e = new Error(`ENOENT: no such file or directory, open '${p}'`);
  e.code = 'ENOENT';
  return e;
}

module.exports = {
  existsSync(p) { return find(p) !== null; },
  readFileSync(p, opts) {
    const key = find(p);
    if (key === null) throw enoent(p);
    const buf = Buffer.from(VFILES[key], 'base64');
    const enc = typeof opts === 'string' ? opts : opts && opts.encoding;
    return enc ? buf.toString(enc) : buf;
  },
  readdirSync() { return []; },
  statSync(p) {
    if (find(p) === null) throw enoent(p);
    return { isFile: () => true, isDirectory: () => false };
  },
  writeFileSync() {},
  appendFileSync() {},
  mkdirSync() {},
  createWriteStream() { return { write() {}, end() {}, on() {} }; },
  readFile(p, opts, cb) {
    if (typeof opts === 'function') { cb = opts; opts = undefined; }
    try { cb(null, module.exports.readFileSync(p, opts)); } catch (e) { cb(e); }
  },
};
