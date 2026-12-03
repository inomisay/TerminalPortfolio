// Browser figlet. Fonts can't be read from disk here, so every font the site
// uses is bundled as text and registered before the UI starts.
const figlet = require('../../node_modules/figlet/dist/figlet.mjs').default;
const flowerPower = require('../../node_modules/figlet/fonts/Flower Power.flf');
const big = require('../../node_modules/figlet/fonts/Big.flf');
const banner3 = require('../../node_modules/figlet/fonts/Banner3.flf');
const ogre = require('../../node_modules/figlet/fonts/Ogre.flf');
const puffy = require('../../node_modules/figlet/fonts/Puffy.flf');
const standard = require('../../node_modules/figlet/fonts/Standard.flf');
const starWars = require('../../node_modules/figlet/fonts/Star Wars.flf');
const stop = require('../../node_modules/figlet/fonts/Stop.flf');
const wideTerm = require('../../node_modules/figlet/fonts/WideTerm.flf');
const slant = require('../../node_modules/figlet/fonts/Slant.flf');

const FONTS = {
  'Flower Power': flowerPower, Big: big, Banner3: banner3, Ogre: ogre, Puffy: puffy,
  Standard: standard, 'Star Wars': starWars, Stop: stop, WideTerm: wideTerm, Wideterm: wideTerm,
  Slant: slant,
};
for (const [name, data] of Object.entries(FONTS)) figlet.parseFont(name, data);

module.exports = figlet;
