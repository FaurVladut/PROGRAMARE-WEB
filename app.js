const express = require('express');
const exphbs = require('express-handlebars');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const logger = require('./middleware/logger');
const { router: authRoutes, authTokens } = require('./routes/auth');
const movieRoutes = require('./routes/movies');

const app = express();

app.engine('hbs', exphbs.engine({ extname: '.hbs' }));
app.set('view engine', 'hbs');

app.use(express.urlencoded({ extended: true })); 
app.use(cookieParser());
app.use(session({
    secret: 'redcat', 
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 600000 }
}));

// Identificare user din cookie (Middleware global)
app.use((req, res, next) => {
    const token = req.cookies['AuthToken'];
    req.user = authTokens[token];
    next();
});

app.use(logger); // Logging propriu

// Utilizare rute
app.get('/', (req, res) => res.render('home'));
app.use('/', authRoutes);
app.use('/movies', movieRoutes); // Rutele de filme vor fi la /movies/catalog

app.listen(3000, () => console.log('Server running on port 3000'));