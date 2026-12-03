// Bundles the blessed UI + xterm.js into web/dist for Vercel.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// Files the browser build needs to "read from disk".
const blessedUsr = path.join(root, 'node_modules', 'blessed', 'usr');
const vfiles = {};
for (const name of ['xterm-256color', 'xterm.termcap', 'xterm.terminfo']) {
  vfiles[`usr/${name}`] = fs.readFileSync(path.join(blessedUsr, name)).toString('base64');
}
// Fake terminfo path blessed looks for first.
vfiles['terminfo/x/xterm-256color'] = vfiles['usr/xterm-256color'];
for (const name of ['profile.txt', 'profile-26.txt', 'profile-20.txt', 'profile-17.txt', 'profilePic.txt']) {
  const p = path.join(root, 'assets', name);
  if (fs.existsSync(p)) vfiles[`assets/${name}`] = fs.readFileSync(p).toString('base64');
}

const shim = (f) => path.join(here, 'shims', f);
const virtualPlugin = {
  name: 'virtual-files',
  setup(build) {
    build.onResolve({ filter: /^virtual-files$/ }, () => ({ path: 'virtual-files', namespace: 'vf' }));
    build.onLoad({ filter: /.*/, namespace: 'vf' }, () => ({
      contents: `module.exports = ${JSON.stringify(vfiles)};`, loader: 'js',
    }));
    // ui.js asks for the image converter; the browser gets a stub.
    build.onResolve({ filter: /config\/converter$/ }, () => ({ path: shim('converter.js') }));
    // blessed loads its widgets with a dynamic require; spell them out so they get bundled.
    build.onLoad({ filter: /blessed[\\/]lib[\\/]widget\.js$/ }, (args) => {
      const dir = path.join(path.dirname(args.path), 'widgets');
      const names = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
      const table = '{' + names.map((n) => `${JSON.stringify(n)}: () => require('./widgets/${n}')`).join(',') + '}';
      let src = fs.readFileSync(args.path, 'utf8');
      src = src.replace("require('./widgets/' + file)", `(${table})[file]()`);
      return { contents: src, loader: 'js', resolveDir: path.dirname(args.path) };
    });
    // blessed's optional extras that need a real OS.
    build.onResolve({ filter: /^(term\.js|pty\.js)$/ }, () => ({ path: shim('empty.js') }));
  },
};

await esbuild.build({
  entryPoints: [path.join(here, 'entry.js')],
  bundle: true,
  outdir: out,
  entryNames: 'app',
  platform: 'browser',
  format: 'iife',
  target: ['es2020'],
  minify: true,
  sourcemap: false,
  logLevel: 'info',
  loader: { '.flf': 'text', '.css': 'css' },
  inject: [shim('inject.js')],
  define: { 'process.env.NODE_ENV': '"production"', __dirname: '"/"' },
  alias: {
    fs: shim('fs.js'),
    child_process: shim('empty.js'),
    net: shim('empty.js'),
    tty: shim('empty.js'),
    os: shim('empty.js'),
    zlib: shim('empty.js'),
    figlet: shim('figlet.js'),
    path: 'path-browserify',
    stream: 'readable-stream',
    process: shim('process.js'),
  },
  plugins: [virtualPlugin],
});

fs.copyFileSync(path.join(here, 'index.html'), path.join(out, 'index.html'));
for (const f of ['favicon.svg']) {
  const p = path.join(here, f);
  if (fs.existsSync(p)) fs.copyFileSync(p, path.join(out, f));
}
console.log('built web/dist');
