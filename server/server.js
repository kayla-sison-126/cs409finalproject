var express = require('express'),
    router = express.Router(),
    mongoose = require('mongoose');

// require('dotenv').config({ path: './.env' });

var app = express();
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
var port = process.env.PORT || 4000;

// console.log('URI:', process.env.MONGO_URI);
mongoose.connect(process.env.MONGODB_URI)
    .then(function () { console.log('MongoDB connected'); })
    .catch(function (err) { console.error('MongoDB connection error:', err.message); });

var allowCrossDomain = function (req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "X-Requested-With, X-HTTP-Method-Override, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "POST, GET, PUT, DELETE, OPTIONS");
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
};
app.use(allowCrossDomain);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

require('./routes')(app, router);

const dist = path.join(__dirname, '..', 'dist');
app.use(express.static(dist));
app.use((req, res) => res.sendFile(path.join(dist, 'index.html')));

app.use(function (err, req, res, next) {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

app.listen(port);
console.log('Server running on port ' + port);