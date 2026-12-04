module.exports = function (app, router) {
    router.get('/health', function (req, res) {
        res.json({ ok: true });
    });

    require('./auth')(router);      // Member 1: auth + users
    require('./posts')(router);     // Member 2: posts, likes, comments
    require('./products')(router);  // Member 3: products, shelf, wishlist

    // Unknown /api routes return JSON 404 (keep this last)
    router.use(function (req, res) {
        res.status(404).json({ error: 'Not found' });
    });

    app.use('/api', router);
};