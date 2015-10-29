// Link preview metadata extracted from a fetched HTML string.
function meta(html, prop) {
    var m = html.match(new RegExp('<meta[^>]+(?:property|name)="' + prop + '"[^>]+content="([^"]*)"'));
    return m ? m[1] : null;
}

function extract(html) {
    var title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || null;
    return {
        title: title,
        description: meta(html, 'og:description') || meta(html, 'description'),
        image: meta(html, 'og:image')
    };
}

module.exports = { extract: extract };
