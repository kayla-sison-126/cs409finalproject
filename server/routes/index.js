module.exports = function (app, router) {
    router.get('/health', function (req, res) {
        res.json({ ok: true });
    });

    require('./auth')(router);
    require('./users')(router);
    require('./posts')(router);
    require('./products')(router);
    require('./userProducts')(router);

    router.use(function (req, res) {
        res.status(404).json({ error: 'Not found' });
    });

    app.use('/api', router);
};