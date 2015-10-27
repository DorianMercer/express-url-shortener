// QR helper: builds a QR image URL for a short link.
function qrUrl(data, size) {
    size = size || 200;
    return 'https://api.qrserver.com/v1/create-qr-code/?size=' + size + 'x' + size +
        '&data=' + encodeURIComponent(data);
}

module.exports = { qrUrl: qrUrl };
