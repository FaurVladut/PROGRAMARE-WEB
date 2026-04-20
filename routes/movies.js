const express = require('express');
const router = express.Router();
const movies = require('../db/movies');
const requireLogin = require('../middleware/requireLogin');

router.get('/catalog', requireLogin, (req, res) => {
    req.session.views = (req.session.views || 0) + 1;
    const genre = req.cookies['userGenre'] || 'Nespecificat';
    res.render('protected', {
        mailuser: req.user,
        movies: movies,
        views: req.session.views,
        genre: genre
    });
});

router.get('/film/:id', requireLogin, (req, res) => {
    const movie = movies.find(m => m.id == req.params.id);
    res.render('protected', {
        mailuser: req.user,
        selectedMovie: movie,
        movies: movies,
        views: req.session.views
    });
});

module.exports = router;