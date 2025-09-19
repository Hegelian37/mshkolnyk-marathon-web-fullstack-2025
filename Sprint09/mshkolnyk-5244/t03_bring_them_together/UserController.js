const fs = require('fs');

const User = require('./models/user');

class UserController {
    // Show register page
    static async registerPage(req, res) {
        res.sendFile(__dirname + '/views/register.html');
    }

    // Handle registration
    static async register(req, res) {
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

        try {
            const newUser = new User({ login, password, full_name, email });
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
    }

    // Main route
    static async mainPage(req, res) {
        if (!req.session.userId) {
            return res.redirect('/');
        }

        const user = await User.find(req.session.userId);

        const filePath = __dirname + '/views/main.html';
        let html = fs.readFileSync(filePath, 'utf8');

        // Signwords replacement for attributes
        html = html.replace('{{username}}', user.attributes.login);
        html = html.replace('{{status}}', user.attributes.status);

        res.send(html);
    }
}

module.exports = UserController;
