document.getElementById('goButton').addEventListener('click', async () => {
    const url = document.getElementById('urlInput').value.trim();
    if (!validateURL(url)) {
        alert('Please enter a valid URL.');
        return;
    }

    try {
        const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`);
        const data = await response.json();

        const parser = new DOMParser();
        const doc = parser.parseFromString(data.contents, 'text/html');
        const bodyContent = "<body>\n" + doc.body.innerHTML + "</body>";

        document.getElementById('result').innerHTML = sanitizeHTML(bodyContent);
    } catch (error) {
        console.error(error);
        alert('Failed to fetch page.');
    }
});

document.getElementById('backButton').addEventListener('click', () => {
    document.getElementById('urlInput').value = '';
    document.getElementById('result').innerHTML = 'Enter an URL...';
});

function sanitizeHTML(html) {
    const div = document.createElement('div');
    div.textContent = html;
    return div.innerHTML;
}

function validateURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}
