const express = require('express');
const session = require('express-session');
const path = require('path');
const nodemailer = require('nodemailer');
const app = express();

const User = require('./models/user');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: false
}));

// Nodemailer transporter (for testing, we’ll use ethereal.email)
const transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    auth: {
        user: 'kenyon.crona@ethereal.email',
        pass: 'zF1SCRFq5uUmTJHrQP'
    }
});

const senderEmail = 'kenyon.crona@ethereal.email';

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
                <link rel="stylesheet" href="/style.css">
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
        res.sendFile(__dirname + '/views/login.html');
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

// Show password reminder form
app.get('/reminder', (req, res) => {
    res.sendFile(__dirname + '/views/reminder.html');
});

// Handle password reminder request
app.post('/reminder', async (req, res) => {
    const { email } = req.body;
    const user = await User.findByField('email', email);
    if (!user) {
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>No User Found</title>
                <meta name="description" content="No User Found">
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <p>No user found with this email.</p>
                <a href="/reminder">Try again</a>
            </body>
            </html>
        `);
        return;
    }

    const mailOptions = {
        from: `"Password Reminder" <${senderEmail}>`,
        to: user.attributes.email,
        subject: 'Password Reminder',
        text: `Hello ${user.attributes.full_name},\n\nYour password is: ${user.attributes.password}\n\nDo not share it with anyone.\n`
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Reminder Sent</title>
                <meta name="description" content="Reminder Sent">
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <p>Password reminder sent to your email.</p>
                <a href="/">Back to login</a>
            </body>
            </html>
        `);
        console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
    } catch (err) {
        console.error(err);
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Reminder Send Fail</title>
                <meta name="description" content="Reminder Send Fail">
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <p>Failed to send email. Please try again later.</p>
                <a href="/reminder">Back</a>
            </body>
            </html>
        `);
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
