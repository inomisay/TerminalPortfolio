// Image-to-ASCII conversion reads and writes files on disk, so it only works in the SSH version.
module.exports = {
  async imageToAscii() {
    throw new Error('convert only works in the SSH version of this site');
  },
};
