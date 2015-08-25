// In-memory link store. Callback-based to match the Mongo store interface.
function MemoryStore() {
    this.links = {};
}

MemoryStore.prototype.exists = function (code, cb) {
    cb(null, Object.prototype.hasOwnProperty.call(this.links, code));
};

MemoryStore.prototype.save = function (code, url, cb) {
    var link = { code: code, url: url, clicks: 0, created_at: new Date() };
    this.links[code] = link;
    cb(null, link);
};

MemoryStore.prototype.get = function (code, cb) {
    cb(null, this.links[code] || null);
};

MemoryStore.prototype.all = function (cb) {
    var out = [];
    for (var code in this.links) {
        out.push(this.links[code]);
    }
    out.sort(function (a, b) { return b.created_at - a.created_at; });
    cb(null, out);
};

MemoryStore.prototype.incrementClicks = function (code, cb) {
    if (this.links[code]) {
        this.links[code].clicks += 1;
    }
    cb(null);
};

module.exports = MemoryStore;
