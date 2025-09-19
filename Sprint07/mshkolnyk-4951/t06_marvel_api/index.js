const express = require('express');
const fetch = require('node-fetch');
const timeout = 120000;
const md5 = require('md5');
const path = require('path');
const app = express();
const PORT = 3000;

const publicKey = "297d3e351dde755bd83b53041e42bee0";
const privateKey = "6bea059bb925ad31dbae1f3aed84529797da9491";

app.use(express.static(path.join(__dirname)));

app.get('/api/comics', async (req, res) => {
    const ts = new Date().getTime();

    const hash = md5(ts + privateKey + publicKey);

    const url = `https://gateway.marvel.com/v1/public/comics?ts=${ts}&apikey=${publicKey}&hash=${hash}`;

    // console.log("url: ", url);

    try {
        const response = await fetch(url, { timeout: timeout });
        
        if (!response.ok) {
            const errorBody = await response.text();
            console.error('Marvel API error:', response.status, errorBody);
            return res.status(500).json({ error: 'Failed to fetch from Marvel API', details: errorBody });
        }

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ error: 'Server error', details: error.toString() });
    }
});  

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
