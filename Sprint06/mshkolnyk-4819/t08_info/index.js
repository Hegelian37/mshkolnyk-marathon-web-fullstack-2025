const express = require('express');
const app = express();

console.log("Script filename:", __filename);
console.log("Arguments passed to the script:", process.argv.slice(2));
console.log("|| Please, follow the link to finalize the request.");

app.get('/', (req, res) => {    
    console.log("Host invoking script:", req.hostname);
    console.log("Protocol name and version:", req.protocol.toUpperCase() + "/" + req.httpVersion);
    console.log("Query method:", req.method);
    console.log("User-Agent:", req.get('User-Agent'));
    console.log("Client IP address:", req.ip);
    console.log("Query parameters:", req.query);

    res.send("Check the console for request info.");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
