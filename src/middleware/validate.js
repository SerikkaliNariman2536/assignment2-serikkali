const { validateTask } = require('../models/tasks.model');

function validate(options) {
    return (req, res, next) => {
        const body = req.body;
        const isObject = body !== null &&
            typeof body === 'object' &&
            !Array.isArray(body);

        const details = isObject
            ? validateTask(body, options)
            : ['Expected a JSON object'];

        if (details.length > 0) {
            return res.status(400).json({
                error: { status: 400, message: 'Validation failed', details },
            });
        }

        return next();
    };
}

module.exports = validate;