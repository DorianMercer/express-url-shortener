// Rough benchmark: generate codes while the store fills up.
var shortener = require('../src/core/shortener');
var MemoryStore = require('../src/store/memory-store');

[1000, 100000].forEach(function (n) {
    var store = new MemoryStore();
    var start = Date.now();
    for (var i = 0; i < n; i++) {
        shortener.shorten(store, 'http://example.com/' + i, function () {});
    }
    var ms = Date.now() - start;
    console.log(n + ' links in ' + ms + 'ms (' + (ms / n).toFixed(4) + ' ms/link)');
});
