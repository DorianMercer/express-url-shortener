// Custom short domains.
function Domains() {
    this.domains = {};
}

Domains.prototype.add = function (host) {
    this.domains[host] = { host: host, addedAt: Date.now() };
};

Domains.prototype.has = function (host) {
    return Object.prototype.hasOwnProperty.call(this.domains, host);
};

Domains.prototype.shortUrl = function (host, code) {
    return 'https://' + (this.has(host) ? host : 'short.ly') + '/' + code;
};

module.exports = Domains;
