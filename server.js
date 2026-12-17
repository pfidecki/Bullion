const express = require('express');
const session = require('express-session');
const crypto = require('crypto');

const app = express();

const login = process.env.ADMIN_LOGIN;
const haslo = process.env.ADMIN_PASSWORD;

if (!login || !haslo) {
    throw new Error('Brak loginu lub hasła w .env');
}

app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: crypto.randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 3600000
    }
}));

// Strona główna
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Style CSS
app.get('/style.css', (req, res) => {
    res.sendFile(__dirname + '/style.css');
});

// JavaScript
app.get('/script.js', (req, res) => {
    res.sendFile(__dirname + '/script.js');
});

// Podstrona administratora
app.get('/admin', (req, res) => {
    res.set('Cache-Control', 'no-store');

    if (req.session.admin) {
        res.sendFile(__dirname + '/admin/panel.html');
    } else {
        res.sendFile(__dirname + '/admin/index.html');
    }
});

// Logowanie
app.post('/admin/login', (req, res) => {
    const podanyLogin = req.body.login;
    const podaneHaslo = req.body.haslo;

    if (podanyLogin === login && podaneHaslo === haslo) {

        req.session.regenerate((err) => {
            if (err) {
                return res.sendStatus(500);
            }

            req.session.admin = true;
            res.redirect('/admin');
        });

    } else {
        res.status(401).send('Niepoprawny login lub hasło');
    }
});

// Wylogowanie
app.post('/admin/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.sendStatus(500);
        }

        res.clearCookie('connect.sid');
        res.redirect('/admin');
    });
});

// Uruchomienie serwera
app.listen(3000, '127.0.0.1', () => {
    console.log('http://localhost:3000');
});