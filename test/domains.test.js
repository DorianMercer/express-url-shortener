var assert = require('assert');
var Domains = require('../src/core/domains');

var d = new Domains();
d.add('go.acme.com');
assert.ok(d.has('go.acme.com'));
assert.strictEqual(d.shortUrl('go.acme.com', 'abc'), 'https://go.acme.com/abc');
assert.strictEqual(d.shortUrl('unknown.com', 'abc'), 'https://short.ly/abc');
console.log('domains ok');
