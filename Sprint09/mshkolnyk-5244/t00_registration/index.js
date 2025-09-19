const express = require('express');
const path = require('path');
const app = express();

const User = require('./models/user');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Show register page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/register.html');
});

// Handle registration
app.post('/register', async (req, res) => {
    const { login, password, confirmPassword, full_name, email } = req.body;

    // Server-side validation
    if (password !== confirmPassword) {
        return res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>User Registration</title>
                <meta name="description" content="User Registration">
                <link rel="stylesheet" href="style.css">
            </head>
            <body>
                <p>Passwords do not match. Try again.</p>
                <a href="/">Go back</a>
            </body>
            </html>
        `);
    }

    const newUser = new User({ login, password, full_name, email });

    try {
        await newUser.save();
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Registration Successful</title>
                <meta name="description" content="Registration Successful">
                <link rel="stylesheet" href="style.css">
            </head>
            <body>
                <p>User successfully registered!</p>
                <a href="/">Go back</a>
            </body>
            </html>
        `);
    } catch (err) {
        let msg = 'Error: ' + err.message;
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Registration Error</title>
                <meta name="description" content="Registration Error">
                <link rel="stylesheet" href="style.css">
            </head>
            <body>
                <p>${msg}</p>
                <a href="/">Go back</a>
            </body>
            </html>
        `);
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
