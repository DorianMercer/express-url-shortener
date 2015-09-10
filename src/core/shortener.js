var base62 = require('./base62');

var CODE_LENGTH = 6;
var MAX_RETRIES = 10;

function randomCode(length) {
    var code = '';
    for (var i = 0; i < length; i++) {
        code += base62.ALPHABET[Math.floor(Math.random() * 62)];
    }
    return code;
}

// Generate a code that is not already in the store, retrying on collision.
function generateUniqueCode(store, cb) {
    var attempts = 0;
    function tryOnce() {
        var code = randomCode(CODE_LENGTH);
        store.exists(code, function (err, exists) {
            if (err) { return cb(err); }
            if (!exists) { return cb(null, code); }
            attempts += 1;
            if (attempts >= MAX_RETRIES) {
                return cb(new Error('could not generate a unique code'));
            }
            tryOnce();
        });
    }
    tryOnce();
}

function shorten(store, url, alias, cb) {
    if (typeof alias === 'function') {
        cb = alias;
        alias = null;
    }
    if (alias) {
        return store.exists(alias, function (err, exists) {
            if (err) { return cb(err); }
            if (exists) { return cb(new Error('alias already taken')); }
            store.save(alias, url, cb);
        });
    }
    generateUniqueCode(store, function (err, code) {
        if (err) { return cb(err); }
        store.save(code, url, cb);
    });
}

// Resolve a code to its link and count the click.
function resolve(store, code, cb) {
    store.get(code, function (err, link) {
        if (err) { return cb(err); }
        if (!link) { return cb(null, null); }
        store.incrementClicks(code, function (err2) {
            if (err2) { return cb(err2); }
            cb(null, link);
        });
    });
}

module.exports = {
    randomCode: randomCode,
    generateUniqueCode: generateUniqueCode,
    shorten: shorten,
    resolve: resolve
};
