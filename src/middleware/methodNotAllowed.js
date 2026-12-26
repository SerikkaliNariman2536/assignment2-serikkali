function methodNotAllowed(allowedMethods) {
    return (req, res) => {
        return res.set('Allow', allowedMethods).status(405).json({
            error: { status: 405, message: 'Method not allowed' },
        });
    };
}

module.exports = methodNotAllowed;