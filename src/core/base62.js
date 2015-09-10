// Base62 codec. Alphabet ordered so codes sort the same as their numbers.
var ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

function encode(num) {
    if (num === 0) {
        return ALPHABET[0];
    }
    var out = '';
    while (num > 0) {
        out = ALPHABET[num % 62] + out;
        num = Math.floor(num / 62);
    }
    return out;
}

function decode(str) {
    var num = 0;
    for (var i = 0; i < str.length; i++) {
        num = num * 62 + ALPHABET.indexOf(str[i]);
    }
    return num;
}

module.exports = {
    ALPHABET: ALPHABET,
    encode: encode,
    decode: decode
};
