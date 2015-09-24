var assert = require('assert');
var ApiKeys = require('../src/core/api-keys');

var keys = new ApiKeys();
var raw = keys.create('acme');
assert.strictEqual(keys.validate(raw).owner, 'acme');
assert.strictEqual(keys.validate('nope'), null);
keys.revoke(raw);
assert.strictEqual(keys.validate(raw), null);
console.log('api keys ok');
