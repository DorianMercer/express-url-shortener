var form = document.getElementById('shorten-form');
var input = document.getElementById('url');
var result = document.getElementById('result');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    var xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/links');
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = function () {
        var data = JSON.parse(xhr.responseText);
        if (xhr.status === 201) {
            var short = location.origin + '/' + data.code;
            result.innerHTML = '<div class="short">' +
                '<a href="' + short + '">' + short + '</a>' +
                '<button onclick="navigator.clipboard.writeText(\'' + short + '\')">Copy</button>' +
                '</div>';
        } else {
            result.innerHTML = '<div class="error">' + data.error + '</div>';
        }
    };
    xhr.send(JSON.stringify({ url: input.value }));
});
