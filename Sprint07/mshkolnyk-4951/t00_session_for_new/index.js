const express = require('express');
const session = require('express-session');
const multer = require('multer');
const path = require('path');
const app = express();
const PORT = 3000;
const upload = multer({ dest: path.join(__dirname, 'uploads') }); // Stores uploaded files in ./uploads

app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(session({
    secret: 'superhero-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 600000 }
}));

app.get('/', (req, res) => {
    if (req.session.hero) { // Show hero info if session exists
        const hero = req.session.hero;
        res.send(`
            <!DOCTYPE html>
            <html>
            <head><title>Superhero Info</title></head>
            <body>
                <h2>Superhero Information</h2>
                <p><strong>Real Name:</strong> ${hero.realName}</p>
                <p><strong>Superhero Name:</strong> ${hero.heroName}</p>
                <p><strong>Age:</strong> ${hero.age}</p>
                <p><strong>About:</strong> ${hero.about}</p>
                <p><strong>Photo:</strong> <img src="${hero.photo}" alt="Hero Photo" style="max-width:200px"></p>
                <p><strong>Powers:</strong> ${hero.powers.join(', ')}</p>
                <p><strong>Level of Control:</strong> ${hero.controlLevel}</p>
                <p><strong>Origin:</strong> ${hero.origin}</p>
                <form action="/forget" method="POST">
                    <button type="submit">FORGET</button>
                </form>
            </body>
            </html>
        `);
    } else { // Serve the form if no session
        res.sendFile(path.join(__dirname, 'index.html'));
    }
});

// Handle form submission
app.post('/submit', upload.single('photo'), (req, res) => {
    const photoPath = req.file ? `/uploads/${req.file.filename}` : null;
    const { 'real-name': realName, 'hero-name': heroName, age, about, photo, powers, 'control-level': controlLevel, origin } = req.body;

    req.session.hero = {
        realName,
        heroName,
        age,
        about,
        photo: photoPath,
        powers: Array.isArray(powers) ? powers : [powers],
        controlLevel,
        origin
    };    

    res.redirect('/');
});

app.use(express.static(__dirname));

app.post('/forget', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
