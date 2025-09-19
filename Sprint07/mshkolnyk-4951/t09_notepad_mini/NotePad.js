const fs = require('fs');
const Note = require('./Note');

class NotePad {
    constructor(filename) {
        this.filename = filename;
        this.notes = this.loadNotes();
    }

    loadNotes() {
        if (fs.existsSync(this.filename)) {
            const data = fs.readFileSync(this.filename);
            return JSON.parse(data);
        }
        return [];
    }

    saveNotes() {
        fs.writeFileSync(this.filename, JSON.stringify(this.notes, null, 2));
    }

    getNotes() {
        return this.notes;
    }

    addNote(name, importance, content) {
        const note = new Note(name, importance, content);
        this.notes.push(note);
        this.saveNotes();
        return note;
    }

    deleteNote(index) {
        if (index < 0 || index >= this.notes.length) {
            throw new Error('Invalid note index');
        }
        this.notes.splice(index, 1);
        this.saveNotes();
    }
}

module.exports = NotePad;
