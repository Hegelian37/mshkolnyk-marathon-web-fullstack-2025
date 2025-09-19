const noteList = document.getElementById("noteList");
const noteDetail = document.getElementById("noteDetail");

async function fetchNotes() {
    const res = await fetch('/api/notes');
    return res.json();
}

async function createNote() {
    const name = document.getElementById("noteName").value;
    const importance = document.getElementById("noteImportance").value;
    const content = document.getElementById("noteContent").value;
    
    const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, importance, content })
    });

    if (res.ok) {
        document.getElementById("noteName").value = "";
        document.getElementById("noteContent").value = "";
        renderNotes();
    } else {
        alert("Error creating note");
    }
}

async function deleteNote(index) {
    await fetch(`/api/notes/${index}`, { method: 'DELETE' });
    renderNotes();
    noteDetail.innerHTML = "";
}

async function showNote(index) {
    const notes = await fetchNotes();
    const note = notes[index];
    noteDetail.innerHTML = `
        <h2>Detail of "${note.name}"</h2>
        <ul>
            <li><strong>date:</strong> ${note.date}</li>
            <li><strong>name:</strong> ${note.name}</li>
            <li><strong>importance:</strong> ${note.importance}</li>
            <li><strong>text:</strong> ${note.content}</li>
        </ul>
    `;
}

async function renderNotes() {
    const notes = await fetchNotes();
    noteList.innerHTML = notes.map((note, i) => `
        <li>
            ${note.date} > 
            <a href="#" onclick="showNote(${i})">${note.name}</a> 
            <a href="#" onclick="deleteNote(${i})">DELETE</a>
        </li>
    `).join("");
}

renderNotes();
