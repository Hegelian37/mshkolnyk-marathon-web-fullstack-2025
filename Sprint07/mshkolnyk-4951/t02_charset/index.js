const express = require('express');
const iconv = require('iconv-lite');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));
app.use(express.json());

app.post('/convert', (req, res) => {
    const { input, charsets } = req.body;
    const results = {};

    charsets.forEach(charset => {
        try {
            const buffer = iconv.encode(input, charset);
            const decoded = iconv.decode(buffer, charset);
            results[charset] = decoded;
        } catch (e) {
            results[charset] = `Error encoding with ${charset}`;
        }
    });

    res.json(results);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
