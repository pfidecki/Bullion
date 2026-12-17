const express = require('express');
const session = require('express-session');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const app = express();
const plikAktualnosci = path.join(__dirname, 'aktualnosci.json');

const login = process.env.ADMIN_LOGIN;
const haslo = process.env.ADMIN_PASSWORD;

if (!login || !haslo) {
    throw new Error('Ustaw ADMIN_LOGIN i ADMIN_PASSWORD w pliku .env.');
}

app.use(express.urlencoded({ extended: false }));

app.use(session({
    secret: crypto.randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 1000
    }
}));

function pobierzAktualnosci() {
    if (!fs.existsSync(plikAktualnosci)) {
        return [];
    }

    return JSON.parse(fs.readFileSync(plikAktualnosci, 'utf8'));
}

function zamienNaTekstHTML(tresc) {
    return tresc
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}

// Strona główna
app.get(['/', '/index.html'], (req, res) => {
    const strona = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

    const wpisy = pobierzAktualnosci()
        .map(tresc => '<p>' + zamienNaTekstHTML(tresc) + '</p>')
        .join('');

    res.send(strona.replace('<!-- wpisy -->', () => {
        return wpisy || '<p>Brak aktualności.</p>';
    }));
});

app.get('/style.css', (req, res) => {
    res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/script.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'script.js'));
});

// Panel administratora
app.get('/admin', (req, res) => {
    res.set('Cache-Control', 'no-store');

    const plik = req.session.admin ? 'panel.html' : 'index.html';
    res.sendFile(path.join(__dirname, 'admin', plik));
});

// Logowanie
app.post('/admin/login', (req, res) => {
    if (req.body?.login !== login || req.body?.haslo !== haslo) {
        return res.status(401).send('Niepoprawny login lub hasło.');
    }

    req.session.regenerate(err => {
        if (err) {
            return res.sendStatus(500);
        }

        req.session.admin = true;
        res.redirect(303, '/admin');
    });
});

// Dodawanie aktualności
app.post('/admin/aktualnosci', (req, res) => {
    if (!req.session.admin) {
        return res.sendStatus(403);
    }

    const tresc = req.body?.tresc;
    if (typeof tresc !== 'string' || !tresc.trim() || tresc.length > 2000) {
        return res.status(400).send('Wpisz od 1 do 2000 znaków.');
    }

    const aktualnosci = pobierzAktualnosci();
    aktualnosci.unshift(tresc.trim());

    const plikTymczasowy = plikAktualnosci + '.tmp';
    fs.writeFileSync(plikTymczasowy, JSON.stringify(aktualnosci, null, 2), 'utf8');
    fs.renameSync(plikTymczasowy, plikAktualnosci);

    res.redirect(303, '/');
});

// Wylogowanie
app.post('/admin/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.sendStatus(500);
        }

        res.clearCookie('connect.sid');
        res.redirect(303, '/admin');
    });
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Bullion: http://localhost:3000/');
});