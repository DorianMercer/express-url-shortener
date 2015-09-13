// Click analytics, kept in memory and injectable for tests.
function Analytics() {
    this.clicks = [];
}

Analytics.prototype.record = function (code, info) {
    info = info || {};
    this.clicks.push({
        code: code,
        referrer: info.referrer || 'direct',
        at: info.at || new Date().toISOString().slice(0, 10)
    });
};

Analytics.prototype.clicksFor = function (code) {
    return this.clicks.filter(function (c) { return c.code === code; }).length;
};

Analytics.prototype.daily = function (code) {
    var out = {};
    this.clicks.forEach(function (c) {
        if (c.code === code) { out[c.at] = (out[c.at] || 0) + 1; }
    });
    return out;
};

Analytics.prototype.topReferrers = function (code) {
    var out = {};
    this.clicks.forEach(function (c) {
        if (c.code === code) { out[c.referrer] = (out[c.referrer] || 0) + 1; }
    });
    return Object.keys(out).map(function (k) { return { referrer: k, count: out[k] }; })
        .sort(function (a, b) { return b.count - a.count; });
};

module.exports = Analytics;
