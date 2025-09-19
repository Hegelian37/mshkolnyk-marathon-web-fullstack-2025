const nodemailer = require('nodemailer');

const User = require('./models/user');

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

class AuthController {
    static async loginPage(req, res) {
        res.sendFile(__dirname + '/views/login.html');
    }

    // Handle login form submission
    static async login(req, res) {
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
    }

    // Handle logout
    static async logout(req, res) {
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
    }

    // Show password reminder form
    static async reminderPage(req, res) {
        res.sendFile(__dirname + '/views/reminder.html');
    }

    // Handle password reminder request
    static async sendReminder(req, res) {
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
    }
}

module.exports = AuthController;
