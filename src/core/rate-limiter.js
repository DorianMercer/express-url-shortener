// Token-bucket rate limiter.
function TokenBucket(capacity, refillPerSec) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.refillPerSec = refillPerSec;
    this.last = 0;
}

TokenBucket.prototype.take = function (now) {
    this.tokens = Math.min(this.capacity, this.tokens + (now - this.last) / 1000 * this.refillPerSec);
    this.last = now;
    if (this.tokens >= 1) {
        this.tokens -= 1;
        return true;
    }
    return false;
};

module.exports = { TokenBucket: TokenBucket };
