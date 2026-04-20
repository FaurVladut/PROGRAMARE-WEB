module.exports = (req, res, next) => {
    const userLog = req.user ? req.user : 'guest';
    console.log(`${req.method} ${req.url} - user: ${userLog}`);
    next();
};