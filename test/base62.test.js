var assert = require('assert');
var base62 = require('../src/core/base62');

assert.strictEqual(base62.encode(0), '0');
assert.strictEqual(base62.encode(61), 'Z');
assert.strictEqual(base62.encode(62), '10');

assert.strictEqual(base62.decode('0'), 0);
assert.strictEqual(base62.decode('Z'), 61);
assert.strictEqual(base62.decode('10'), 62);

for (var i = 0; i < 5000; i += 137) {
    assert.strictEqual(base62.decode(base62.encode(i)), i);
}

console.log('base62 roundtrip ok');
