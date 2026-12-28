const express = require('express');
const path = require ('path');
const app = express();

app.use(express.static('public'));

app.post('/contact', function (req, res) {
    res.sendFile("thanks.html", {"root": path.join(__dirname, 'public')});
});

app.use(function(req, res, next) {
    res.status(404).sendFile("404.html", {"root": path.join(__dirname, 'public')});
});

// If the environment variable is set, use it. Otherwise, use default.
const port = process.env.PORT || 3000;
const listener = app.listen(port, () => {
    console.log(`The web application is listening on port ${port}`);
});
