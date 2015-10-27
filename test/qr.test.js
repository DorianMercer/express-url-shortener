var assert = require('assert');
var qr = require('../src/core/qr');

var url = qr.qrUrl('https://short.ly/abc', 150);
assert.ok(url.indexOf('150x150') >= 0);
assert.ok(url.indexOf(encodeURIComponent('https://short.ly/abc')) >= 0);
console.log('qr ok');
