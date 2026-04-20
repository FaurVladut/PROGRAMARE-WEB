module.exports = (req, res, next) => {
    if (req.user) {
        next();
    } else {
        res.render('login', {
            message: 'Trebuie să fii logat pentru a vedea catalogul!',
            messageClass: 'alert-danger'
        });
    }
};