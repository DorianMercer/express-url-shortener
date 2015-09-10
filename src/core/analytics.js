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

module.exports = Analytics;
