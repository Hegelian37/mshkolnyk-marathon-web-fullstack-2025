const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

const AuthController = require('./AuthController');
const UserController = require('./UserController');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'secretkey',
    resave: false,
    saveUninitialized: false
}));

// Router
app.get('/', (req, res) => {
    if (req.session.userId) {
        UserController.mainPage(req, res);
    } else {
        AuthController.loginPage(req, res);
    }
});

app.post('/login', (req, res) => AuthController.login(req, res));
app.post('/logout', (req, res) => AuthController.logout(req, res));
app.get('/register', (req, res) => UserController.registerPage(req, res));
app.post('/register', (req, res) => UserController.register(req, res));
app.get('/reminder', (req, res) => AuthController.reminderPage(req, res));
app.post('/reminder', (req, res) => AuthController.sendReminder(req, res));

// 404 handler
app.use((req, res) => {
    res.status(404).sendFile(__dirname + '/views/404.html');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
