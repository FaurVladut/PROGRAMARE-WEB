const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { users, getHashedPassword } = require('../db/users');

const authTokens = {}; // In-memory tokens

router.get('/login', (req, res) => res.render('login'));

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && getHashedPassword(password) === u.password);

    if (user) {
        const token = crypto.randomBytes(30).toString('hex');
        authTokens[token] = email;
        res.cookie('AuthToken', token);
        res.cookie('userGenre', 'Sci-Fi'); 
        res.redirect('/movies/catalog');
    } else {
        res.render('login', { message: 'Date incorecte!', messageClass: 'alert-danger' });
    }
});

router.get('/register', (req, res) => res.render('register'));

router.post('/register', (req, res) => {
    const { email, firstName, lastName, password, confirmPassword } = req.body;
    if (password === confirmPassword) {
        users.push({ email, firstName, lastName, password: getHashedPassword(password) });
        res.render('login', { message: 'Cont creat!', messageClass: 'alert-success' });
    } else {
        res.render('register', { message: 'Parolele nu coincid!', messageClass: 'alert-danger' });
    }
});

router.get('/logout', (req, res) => {
    res.clearCookie('AuthToken');
    req.session.destroy();
    res.redirect('/');
});

// Exportăm și authTokens pentru a fi folosit în app.js
module.exports = { router, authTokens };