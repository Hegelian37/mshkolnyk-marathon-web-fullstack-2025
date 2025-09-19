const express = require('express');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const htmlTemplate = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');

function renderPage(session) {
    const { hash, hacked, accessDenied } = session;
    let messages = '';
    let form = '';

    if (hacked) {
        messages += `<p style="color: green;">Hacked!</p>`;
    }
    if (accessDenied) {
        messages += `<p style="color: red;">Access denied!</p>`;
    }

    if (hash && !hacked) {
        form = `
            <p>Password saved at session.</p>
            <p>Hash is ${hash}</p>
            <form method="POST" action="/guess">
                Try to guess: 
                <input type="password" name="guess" placeholder="Password to session"/>
                <button type="submit">Check password</button>
            </form>
            <form method="POST" action="/clear">
                <br><button type="submit">Clear</button>
            </form>
        `;
    } else {
        form = `
            <p>Password not saved at session.</p>
            <form method="POST" action="/save">
                Password for saving to session: 
                <input type="password" name="password" placeholder="Password to session"/>
                <br/>
                Salt for saving to session: 
                <input type="text" name="salt" placeholder="Salt to session"/>
                <br/><br/>
                <button type="submit">Save</button>
            </form>
        `;
    }

    return htmlTemplate
        .replace('<div id="messages"></div>', messages)
        .replace('<div id="form-container"></div>', form);
}

router.get('/', (req, res) => {
    res.send(renderPage(req.session));
});

router.post('/save', (req, res) => {
    const { password, salt } = req.body;
    if (password && salt) {
        const saltedPassword = password + salt;
        const hash = bcrypt.hashSync(saltedPassword, 10);
        req.session.hash = hash;
        req.session.salt = salt;
    }
    req.session.hacked = false;
    req.session.accessDenied = false;
    res.redirect('/');
});

router.post('/guess', (req, res) => {
    const { guess } = req.body;
    const { hash, salt } = req.session;
    if (hash && salt && guess) {
        const saltedGuess = guess + salt;
        if (bcrypt.compareSync(saltedGuess, hash)) {
            req.session.hacked = true;
            req.session.accessDenied = false;
        } else {
            req.session.accessDenied = true;
        }
    }
    res.redirect('/');
});

router.post('/clear', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

module.exports = router;
