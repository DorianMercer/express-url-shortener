var express = require('express');
var bodyParser = require('body-parser');
var path = require('path');
var shortener = require('./src/core/shortener');
var MemoryStore = require('./src/store/memory-store');
var MongoStore = require('./src/store/mongo-store');

var app = express();
var store = process.env.MONGO_URL
    ? new MongoStore(process.env.MONGO_URL)
    : new MemoryStore();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/links', function (req, res) {
    var url = req.body.url;
    if (!url || !/^https?:\/\//.test(url)) {
        return res.status(400).json({ error: 'a valid http(s) url is required' });
    }
    shortener.shorten(store, url, req.body.alias || null, function (err, link) {
        if (err) { return res.status(409).json({ error: err.message }); }
        res.status(201).json(link);
    });
});

app.get('/api/links', function (req, res) {
    store.all(function (err, links) {
        res.json(links);
    });
});

app.get('/api/links/:code/stats', function (req, res) {
    store.get(req.params.code, function (err, link) {
        if (!link) { return res.status(404).json({ error: 'not found' }); }
        res.json(link);
    });
});

app.get('/health', function (req, res) {
    res.json({ status: 'ok' });
});

app.get('/:code', function (req, res) {
    shortener.resolve(store, req.params.code, function (err, link) {
        if (err || !link) {
            return res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
        }
        res.redirect(link.url);
    });
});

module.exports = app;
