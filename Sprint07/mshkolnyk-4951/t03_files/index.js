const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

const File = require('./File');
const FileList = require('./FileList');

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    const fileList = new FileList();
    const list = fileList.getHTMLList();
    res.send(`
        <h1>File manager</h1>
        <form action="/create-file" method="POST">
            <label>Filename <input name="filename" required /></label><br>
            <label>Content <textarea name="content" required></textarea></label><br>
            <button type="submit">Create file</button>
        </form>
        <h3>Files:</h3>
        ${list}
    `);
});

app.post('/create-file', (req, res) => {
    const { filename, content } = req.body;
    const file = new File(filename);
    file.write(content);
    res.redirect('/');
});

app.get('/select-file', (req, res) => {
    const { file } = req.query;
    const fileObj = new File(file);
    const content = fileObj.read();

    const fileList = new FileList();
    const list = fileList.getHTMLList();

    res.send(`
        <h1>File manager</h1>
        <form action="/create-file" method="POST">
            <label>Filename <input name="filename" required /></label><br>
            <label>Content <textarea name="content" required></textarea></label><br>
            <button type="submit">Create file</button>
        </form>

        <h3>Files:</h3>
        ${list}

        <h3>Selected File:</h3>
        <h4>${file}</h4>
        <pre>${content}</pre>
        <form action="/delete-file" method="POST">
            <input type="hidden" name="filename" value="${file}">
            <button type="submit">Delete file</button>
        </form>
    `);
});

app.post('/delete-file', (req, res) => {
    const { filename } = req.body;
    const file = new File(filename);
    file.delete();
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
