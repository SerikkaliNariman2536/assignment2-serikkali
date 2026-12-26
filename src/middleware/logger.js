function logger(req, res, next) {
    const startedAt = Date.now();
    const path = req.path;

    res.on('finish', () => {
        const duration = Date.now() - startedAt;
        console.log(
            `[${new Date().toISOString()}] ${req.id.slice(0, 8)} ` +
            `${req.method} ${path} ${res.statusCode} - ${duration}ms`
        );
    });

    next();
}

module.exports = logger;