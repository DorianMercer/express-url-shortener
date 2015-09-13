var assert = require('assert');
var Analytics = require('../src/core/analytics');

var a = new Analytics();
a.record('abc', { referrer: 'twitter.com', at: '2015-09-01' });
a.record('abc', { referrer: 'twitter.com', at: '2015-09-01' });
a.record('abc', { referrer: 'google.com', at: '2015-09-02' });

assert.strictEqual(a.clicksFor('abc'), 3);
assert.strictEqual(a.daily('abc')['2015-09-01'], 2);
assert.strictEqual(a.topReferrers('abc')[0].referrer, 'twitter.com');
console.log('analytics ok');
