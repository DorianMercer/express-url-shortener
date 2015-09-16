// Tag/folder organisation for links.
function Tags() {
    this.byCode = {};
}

Tags.prototype.tag = function (code, name) {
    this.byCode[code] = this.byCode[code] || [];
    if (this.byCode[code].indexOf(name) < 0) { this.byCode[code].push(name); }
};

Tags.prototype.forCode = function (code) {
    return this.byCode[code] || [];
};

Tags.prototype.byTag = function (name) {
    var self = this;
    return Object.keys(this.byCode).filter(function (c) {
        return self.byCode[c].indexOf(name) >= 0;
    });
};

module.exports = Tags;
