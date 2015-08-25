var assert = require('assert');
var shortener = require('../src/shortener');
var MemoryStore = require('../src/store/memory-store');

// happy path
var store = new MemoryStore();
shortener.shorten(store, 'http://example.com/a/very/long/path', function (err, link) {
    assert.ok(!err);
    assert.strictEqual(link.code.length, 6);
    assert.strictEqual(link.url, 'http://example.com/a/very/long/path');
});

// collision retry: store reports the first two codes as taken
var calls = 0;
var fakeStore = {
    exists: function (code, cb) { calls += 1; cb(null, calls <= 2); },
    save: function (code, url, cb) { cb(null, { code: code, url: url }); }
};
shortener.shorten(fakeStore, 'http://x.com', function (err, link) {
    assert.ok(!err);
    assert.strictEqual(calls, 3);
    // resolve counts clicks
var store2 = new MemoryStore();
shortener.shorten(store2, 'http://docs.example.com', function (err, link) {
    shortener.resolve(store2, link.code, function (err2, resolved) {
        assert.strictEqual(resolved.url, 'http://docs.example.com');
        store2.get(link.code, function (e, l) {
            assert.strictEqual(l.clicks, 1);
            console.log('shortener + collision retry ok');
        });
    });
});
});
