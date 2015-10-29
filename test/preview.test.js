var assert = require('assert');
var preview = require('../src/core/preview');

var html = '<html><head><title>Example</title>' +
    '<meta property="og:description" content="A demo page">' +
    '<meta property="og:image" content="https://x/y.png"></head></html>';
var p = preview.extract(html);
assert.strictEqual(p.title, 'Example');
assert.strictEqual(p.description, 'A demo page');
assert.strictEqual(p.image, 'https://x/y.png');
console.log('preview ok');
