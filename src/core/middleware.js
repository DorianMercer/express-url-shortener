// Express middleware: require a valid API key and apply per-key rate limiting.
var rl = require('./rate-limiter');

function apiGuard(apiKeys, capacity, refillPerSec) {
    var limiter = new rl.RateLimiter(capacity, refillPerSec);
    return function (req, res, next) {
        var raw = req.headers['x-api-key'];
        var who = raw && apiKeys.validate(raw);
        if (!who) {
            return res.status(401).json({ error: 'invalid api key' });
        }
        if (!limiter.allow(raw)) {
            return res.status(429).json({ error: 'rate limit exceeded' });
        }
        req.apiOwner = who.owner;
        next();
    };
}

module.exports = { apiGuard: apiGuard };
