const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
const NotePad = require('./NotePad');
const notepad = new NotePad('notes.json');

app.use(express.static(__dirname));

app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/notes', (req, res) => {
    res.json(notepad.getNotes());
});

app.post('/api/notes', (req, res) => {
    const { name, importance, content } = req.body;
    try {
        const newNote = notepad.addNote(name, importance, content);
        res.json(newNote);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

app.delete('/api/notes/:index', (req, res) => {
    const index = parseInt(req.params.index);
    try {
        notepad.deleteNote(index);
        res.json({ success: true });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
