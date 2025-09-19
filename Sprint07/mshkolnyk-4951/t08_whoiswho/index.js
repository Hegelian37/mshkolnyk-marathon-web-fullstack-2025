const express = require('express');
const multer = require('multer');
const csv = require('csv-parse');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

const upload = multer({ storage: multer.memoryStorage() });

app.post('/upload', upload.single('csvFile'), (req, res) => {
    if (!req.file) return res.status(400).send('No file uploaded.');

    const csvText = req.file.buffer.toString('utf-8');
    const records = [];
    const parser = csv.parse(csvText, { columns: true, skip_empty_lines: true });

    parser.on('readable', () => {
        let record;
        while ((record = parser.read())) {
            records.push(record);
        }
    });

    parser.on('error', err => res.status(500).send('CSV parsing error: ' + err.message));

    parser.on('end', () => res.json(records));

    parser.write(csvText);
    parser.end();
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
