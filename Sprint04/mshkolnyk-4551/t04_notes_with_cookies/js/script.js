function setCookie(name, value, days) {
    let expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = name + "=" + encodeURIComponent(value) + ";expires=" + expires.toUTCString() + ";path=/";
}

function getCookie(name) {
    let cookies = document.cookie.split("; ");
    for (let cookie of cookies) {
        let [cookieName, cookieValue] = cookie.split("=");
        if (cookieName === name) {
            return decodeURIComponent(cookieValue);
        }
    }
    return "";
}

function updateNotesDisplay() {
    let notes = getCookie("notes");
    document.getElementById("notesArchive").innerHTML = notes ? notes.split("\n").map(note => `--> ${note}`).join("<br>") : "[Empty]";
}

document.getElementById("addNote").addEventListener("click", () => {
    let noteInput = document.getElementById("noteInput").value.trim();
    if (noteInput === "") {
        alert("It's empty. Try to input something in 'Text input'");
        return;
    }
    let existingNotes = getCookie("notes");
    let newNotes = existingNotes ? existingNotes + "\n" + noteInput : noteInput;
    
    setCookie("notes", newNotes, 30);
    document.getElementById("noteInput").value = "";
    updateNotesDisplay();
});

document.getElementById("clearNotes").addEventListener("click", () => {
    if (confirm("Are you sure?")) {
        setCookie("notes", "", -1);
        updateNotesDisplay();
    }
});

updateNotesDisplay();
