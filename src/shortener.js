var base62 = require('./base62');

// Generate a random Base62 code of the given length.
function randomCode(length) {
    var code = '';
    for (var i = 0; i < length; i++) {
        code += base62.ALPHABET[Math.floor(Math.random() * 62)];
    }
    return code;
}

module.exports = {
    randomCode: randomCode
};
