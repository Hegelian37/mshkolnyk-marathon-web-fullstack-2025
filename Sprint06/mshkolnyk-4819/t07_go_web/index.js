const express = require('express');
const path = require('path');
const app = express();

const normalRouter = require('./normal-router');
const quantumRouter = require('./quantum-router');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // we are already in t07_go_web

app.use('/normal', normalRouter);
app.use('/quantum', quantumRouter);

app.get('/', (req, res) => {
    res.send('<h1>Welcome</h1><p>Visit <a href="/normal">Normal</a> or <a href="/quantum">Quantum</a> time.</p>');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
