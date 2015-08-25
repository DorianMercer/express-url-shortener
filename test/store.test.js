var assert = require('assert');
var MemoryStore = require('../src/store/memory-store');

var store = new MemoryStore();
store.exists('abc', function (err, exists) {
    assert.ok(!err);
    assert.strictEqual(exists, false);
});

store.save('abc', 'http://example.com', function (err, link) {
    assert.ok(!err);
    assert.strictEqual(link.clicks, 0);
});

store.exists('abc', function (err, exists) {
    assert.strictEqual(exists, true);
});

store.incrementClicks('abc', function () {
    store.get('abc', function (err, link) {
        assert.strictEqual(link.clicks, 1);
        console.log('memory store ok');
    });
});
