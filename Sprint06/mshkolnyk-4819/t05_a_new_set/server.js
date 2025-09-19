const http = require('http');
const fs = require('fs');
const formidable = require('formidable');
const path = require('path');

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/style.css') {
        const cssPath = path.join(__dirname, 'style.css');
        fs.readFile(cssPath, 'utf-8', (err, css) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('CSS file not found');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(css);
        });
    }
    
    // Serve the index.html file on GET request
    else if (req.method === 'GET' && req.url === '/') {
        const html = fs.readFileSync(path.join(__dirname, 'index.html'));
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    }
    
    // Handle form submission on POST /submit
    else if (req.method === 'POST' && req.url === '/submit') {
        const form = new formidable.IncomingForm();
        form.parse(req, (err, fields, files) => {
            if (err) {
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('Error parsing the form');
                return;
            }

            const result = {
                name: fields.name,
                email: fields.email,
                age: fields.age,
                about: fields.about,
                photo: files.photo[0].originalFilename
            };
            
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                    <meta charset="utf-8">
                    <title>A new set</title>
                    <meta name="description" content="t05. A new set">
                    <link rel="stylesheet" href="/style.css">
                </head>

                <body>
                    <fieldset id="field-post">
                        <label>POST</label><br>
                        <pre><code>
Array
{
    [name] => ${result.name}
    [email] => ${result.email}
    [age] => ${result.age}
    [description] => ${result.about}
    [photo] => ${result.photo}
}
                        </code></pre>
                    </fieldset>

                    <form>
                        <fieldset>
                                <legend>About candidate</legend>
                                <div class="inline-group">
                                <label for="name">Name</label>
                                <input type="text" id="name" name="name" placeholder="Tell your name" required autofocus>
                                <label for="email">E-mail</label>
                                <input type="email" id="email" name="email" placeholder="Tell your e-mail">
                                <label for="age">Age</label>
                                <input type="number" id="age" name="age" min="1" max="999" step="1">
                            </div>
                
                            <p></p>
                            <label for="about" id="label-text">About</label>
                            <textarea id="about" name="about" rows="5" maxlength="500" placeholder="Tell about yourself, max 500 symbols"></textarea>
                            <p></p>
                            <label for="photo" id="label-photo">Your photo:</label>
                            <input type="file" class="input-photo" id="photo" name="photo">
                        </fieldset>

                        <fieldset class="buttons">
                            <button type="reset">CLEAR</button>
                            <button type="submit">SEND</button>
                        </fieldset>
                        </form>
                    </body>
                </html>
            `);
        });
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page not found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
