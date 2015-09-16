var assert = require('assert');
var Tags = require('../src/core/tags');

var t = new Tags();
t.tag('abc', 'marketing');
t.tag('abc', 'q3');
t.tag('xyz', 'marketing');

assert.deepEqual(t.forCode('abc'), ['marketing', 'q3']);
assert.deepEqual(t.byTag('marketing').sort(), ['abc', 'xyz']);
console.log('tags ok');
