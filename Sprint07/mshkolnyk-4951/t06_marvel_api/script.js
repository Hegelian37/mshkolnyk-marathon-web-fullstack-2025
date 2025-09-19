async function fetchComics() {
    const res = await fetch('/api/comics');
    const data = await res.json();
    
    const output = document.getElementById('output');
    output.innerHTML = '';
    
    if (data && data.data && data.data.results) {
        const results = data.data.results;
        
        results.forEach(comic => {
            const comicDiv = document.createElement('div');
            comicDiv.className = 'box';
            
            comicDiv.innerHTML = `
                <p><span class="label">id:</span> ${comic.id}</p>
                <p><span class="label">title:</span> ${comic.title}</p>
                <p><span class="label">format:</span> ${comic.format || 'N/A'}</p>
                <p><span class="label">pageCount:</span> ${comic.pageCount}</p>
            `;
            
            output.appendChild(comicDiv);
        });
    } else {
        output.innerHTML = `<p style="color:red;">Error loading comics: ${data.error || 'Unknown error'}</p>`;
        console.error('No comics data:', data);
    }
}
    
fetchComics();
    