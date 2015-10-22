var assert = require('assert');
var Webhooks = require('../src/core/webhooks');

var wh = new Webhooks();
wh.register('https://hooks.example.com/a', 'click');
wh.register('https://hooks.example.com/b', 'create');
var out = wh.payloadsFor('click', { code: 'abc' });
assert.strictEqual(out.length, 1);
assert.strictEqual(out[0].body.data.code, 'abc');
console.log('webhooks ok');
