class Note {
    constructor(name, importance, content) {
    if (!name || !content) throw new Error('Name and content are required');
        this.date = new Date().toISOString().replace("T", " ").split(".")[0];
        this.name = name;
        this.importance = importance;
        this.content = content;
    }
}
    
module.exports = Note;
    