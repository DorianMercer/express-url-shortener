// Test runner: requires every *.test.js in this folder.
var fs = require('fs');
var path = require('path');

fs.readdirSync(__dirname)
    .filter(function (f) { return /\.test\.js$/.test(f); })
    .sort()
    .forEach(function (f) { require(path.join(__dirname, f)); });

console.log('all tests passed');
