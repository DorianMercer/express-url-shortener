var assert = require('assert');
var rl = require('../src/core/rate-limiter');

var limiter = new rl.RateLimiter(3, 1);  // 3 burst, 1/sec refill
var t0 = 1000000;
assert.ok(limiter.allow('k', t0));
assert.ok(limiter.allow('k', t0));
assert.ok(limiter.allow('k', t0));
assert.ok(!limiter.allow('k', t0));           // bucket empty
assert.ok(limiter.allow('k', t0 + 1000));     // refilled one token
assert.ok(limiter.allow('other', t0));        // separate key
console.log('rate limiter ok');
