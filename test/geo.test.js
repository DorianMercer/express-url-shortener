var assert = require('assert');
var geo = require('../src/core/geo');

assert.strictEqual(geo.countryFor('google.co.uk'), 'GB');
assert.strictEqual(geo.countryFor('unknown.io'), 'XX');
console.log('geo ok');
