// MongoDB-backed link store (production). Same callback interface as MemoryStore.
var MongoClient = require('mongodb').MongoClient;

function MongoStore(url) {
    this.url = url;
    this.collection = null;
}

MongoStore.prototype.ready = function (cb) {
    var self = this;
    if (this.collection) { return cb(null, this.collection); }
    MongoClient.connect(this.url, function (err, db) {
        if (err) { return cb(err); }
        self.collection = db.collection('links');
        self.collection.createIndex({ code: 1 }, { unique: true });
        cb(null, self.collection);
    });
};

MongoStore.prototype.exists = function (code, cb) {
    this.ready(function (err, col) {
        if (err) { return cb(err); }
        col.count({ code: code }, function (err2, n) { cb(err2, n > 0); });
    });
};

MongoStore.prototype.save = function (code, url, cb) {
    var link = { code: code, url: url, clicks: 0, created_at: new Date() };
    this.ready(function (err, col) {
        if (err) { return cb(err); }
        col.insertOne(link, function (err2) { cb(err2, link); });
    });
};

MongoStore.prototype.get = function (code, cb) {
    this.ready(function (err, col) {
        if (err) { return cb(err); }
        col.findOne({ code: code }, cb);
    });
};

MongoStore.prototype.incrementClicks = function (code, cb) {
    this.ready(function (err, col) {
        if (err) { return cb(err); }
        col.updateOne({ code: code }, { $inc: { clicks: 1 } }, cb);
    });
};

MongoStore.prototype.all = function (cb) {
    this.ready(function (err, col) {
        if (err) { return cb(err); }
        col.find({}).sort({ created_at: -1 }).toArray(cb);
    });
};

module.exports = MongoStore;
