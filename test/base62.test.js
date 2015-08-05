var assert = require('assert');
var base62 = require('../src/base62');

assert.strictEqual(base62.encode(0), '0');
assert.strictEqual(base62.encode(10), 'a');
assert.strictEqual(base62.encode(61), 'Z');
assert.strictEqual(base62.encode(62), '10');

console.log('base62 encode ok');
