var assert = require('assert');
var expiry = require('../src/core/expiry');

assert.strictEqual(expiry.expiryDate('2015-09-01', 7), '2015-09-08');
assert.strictEqual(expiry.isExpired('2015-09-08', '2015-09-10'), true);
assert.strictEqual(expiry.isExpired('2015-09-08', '2015-09-07'), false);
assert.strictEqual(expiry.isExpired(null, '2015-09-07'), false);
console.log('expiry ok');
