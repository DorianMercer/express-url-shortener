var xhr = new XMLHttpRequest();
xhr.open('GET', '/api/links');
xhr.onload = function () {
    var links = JSON.parse(xhr.responseText);
    var table = document.getElementById('links');
    var html = '<tr><th>Code</th><th>Original URL</th><th>Clicks</th></tr>';
    links.forEach(function (l) {
        html += '<tr><td><a href="/' + l.code + '">' + l.code + '</a></td>' +
            '<td class="url">' + l.url + '</td>' +
            '<td class="clicks">' + l.clicks + '</td></tr>';
    });
    table.innerHTML = html;
};
xhr.send();
