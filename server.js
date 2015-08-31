var app = require('./app');

var port = process.env.PORT || 3000;
app.listen(port, function () {
    console.log('url shortener listening on ' + port);
});
