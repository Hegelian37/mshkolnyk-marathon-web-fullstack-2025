function saveNotes(notes) {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
    let notes = localStorage.getItem("notes");
    return notes ? JSON.parse(notes) : [];
}

function updateNotesDisplay() {
    let notes = loadNotes();
    let notesContainer = document.getElementById("notesArchive");

    if (notes.length === 0) {
        notesContainer.innerHTML = "[Empty]";
        return;
    }
    notesContainer.innerHTML = notes
        .map(note => `--> ${note.text} [${note.date}]`)
        .join("<br>");
}

document.getElementById("addNote").addEventListener("click", () => {
    let noteInput = document.getElementById("noteInput").value.trim();
    if (noteInput === "") {
        alert("It's empty. Try to input something in 'Text input'");
        return;
    }

    let notes = loadNotes();
    let currentDate = new Date().toLocaleString();
    notes.push({ text: noteInput, date: currentDate });
    saveNotes(notes);
    document.getElementById("noteInput").value = "";
    updateNotesDisplay();
});

document.getElementById("clearNotes").addEventListener("click", () => {
    if (confirm("Are you sure?")) {
        localStorage.removeItem("notes");
        updateNotesDisplay();
    }
});

updateNotesDisplay();
