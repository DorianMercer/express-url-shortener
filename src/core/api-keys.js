// API keys: store only the hash; return the raw key once on creation.
var crypto = require('crypto');

function ApiKeys() {
    this.keys = {};
}

ApiKeys.prototype._hash = function (raw) {
    return crypto.createHash('sha256').update(raw).digest('hex');
};

ApiKeys.prototype.create = function (owner) {
    var raw = crypto.randomBytes(16).toString('hex');
    this.keys[this._hash(raw)] = { owner: owner, createdAt: Date.now() };
    return raw;
};

ApiKeys.prototype.validate = function (raw) {
    var rec = this.keys[this._hash(raw)];
    return rec ? { owner: rec.owner } : null;
};

ApiKeys.prototype.revoke = function (raw) {
    delete this.keys[this._hash(raw)];
};

module.exports = ApiKeys;
