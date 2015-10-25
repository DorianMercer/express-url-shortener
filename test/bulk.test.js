var assert = require('assert');
var bulk = require('../src/core/bulk');

var rows = bulk.parseCsv('http://a.com,promo\nhttp://b.com\n');
assert.strictEqual(rows.length, 2);
assert.strictEqual(rows[0].alias, 'promo');
assert.strictEqual(rows[1].alias, null);
console.log('bulk import ok');
