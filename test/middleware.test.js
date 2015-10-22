var assert = require('assert');
var ApiKeys = require('../src/core/api-keys');
var mw = require('../src/core/middleware');

var keys = new ApiKeys();
var raw = keys.create('acme');
var guard = mw.apiGuard(keys, 2, 1);

function run(headers) {
    var status = 200, body = null, nexted = false;
    var req = { headers: headers };
    var res = { status: function (s) { status = s; return this; }, json: function (b) { body = b; } };
    guard(req, res, function () { nexted = true; });
    return { status: status, body: body, nexted: nexted, owner: req.apiOwner };
}

assert.strictEqual(run({}).status, 401);                         // no key
var ok = run({ 'x-api-key': raw });
assert.ok(ok.nexted && ok.owner === 'acme');                     // valid
run({ 'x-api-key': raw });                                       // 2nd token
assert.strictEqual(run({ 'x-api-key': raw }).status, 429);       // rate limited
console.log('middleware ok');
