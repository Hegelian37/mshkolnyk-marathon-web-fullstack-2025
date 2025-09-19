const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

const User = require('./models/user');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: false
}));

// Main route
app.get('/', async (req, res) => {
    if (req.session.userId) {
        const user = await User.find(req.session.userId);
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Main</title>
                <meta name="description" content="Main Page">
                <link rel="stylesheet" href="style.css">
            </head>
            <body>
                <h1>Welcome to the Main Page</h1>
                <h2>Welcome, ${user.attributes.login}!</h2>
                <p>Status: ${user.attributes.status}</p>
                <form action="/logout" method="POST">
                    <button type="submit">Log Out</button>
                </form>
            </body>
            </html>
        `);
    } else {
        res.sendFile(__dirname + '/public/login.html');
    }
});

// Handle login form submission
app.post('/login', async (req, res) => {
    const { login, password } = req.body;
    const user = await User.findByField('login', login);
    if (user && user.attributes.password === password) {
        req.session.userId = user.attributes.id;
        res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Login Successful</title>
            <meta name="description" content="Login Successful">
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <p>User successfully logged in!</p>
            <a href="/">Go to home</a>
        </body>
        </html>
        `);
    } else {
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Login Unsuccessful</title>
                <meta name="description" content="Login Unsuccessful">
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <p>Invalid login or password</p>
                <a href="/">Go back</a>
            </body>
            </html>
        `);
    }
});

// Handle logout
app.post('/logout', (req, res) => {
    req.session.destroy(() => {
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Logout Successful</title>
                <meta name="description" content="Logout Successful">
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <p>Logged out successfully</p>
                <a href="/">Go back to login</a>
            </body>
            </html>
        `);
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
