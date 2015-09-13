// Link expiration helpers.
function expiryDate(fromIso, days) {
    var d = new Date(fromIso);
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
}

function isExpired(expiresAt, now) {
    if (!expiresAt) { return false; }
    return (now || new Date().toISOString().slice(0, 10)) > expiresAt;
}

module.exports = { expiryDate: expiryDate, isExpired: isExpired };
