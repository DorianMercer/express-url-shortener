// Bulk import: parse a CSV of "url,alias" lines.
function parseCsv(text) {
    return text.trim().split('\n').filter(function (l) { return l.trim(); }).map(function (line) {
        var parts = line.split(',');
        return { url: parts[0].trim(), alias: (parts[1] || '').trim() || null };
    });
}

module.exports = { parseCsv: parseCsv };
