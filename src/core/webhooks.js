// Outbound webhooks fired on events (payloads built; delivery is the app's job).
function Webhooks() {
    this.hooks = [];
}

Webhooks.prototype.register = function (url, event) {
    this.hooks.push({ url: url, event: event });
};

Webhooks.prototype.payloadsFor = function (event, data) {
    return this.hooks.filter(function (h) { return h.event === event; })
        .map(function (h) { return { url: h.url, body: { event: event, data: data } }; });
};

module.exports = Webhooks;
