export const process = require('./process.js');
export const Buffer = require('buffer').Buffer;
export const setImmediate = (fn, ...args) => setTimeout(fn, 0, ...args);
export const clearImmediate = (id) => clearTimeout(id);
export const global = globalThis;
