document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent full-page reload

    const formData = new FormData(this);

    fetch('/submit', {
        method: 'POST',
        body: formData
    })
    .then(res => res.text())
    .then(html => {
        console.log('Server response:', html);
        const parser = new DOMParser();
        const newDoc = parser.parseFromString(html, 'text/html');
        const newFieldset = newDoc.querySelector('#field-post');
        
        if (newFieldset) {
            document.getElementById('field-post').replaceWith(newFieldset);
        } else {
            console.error('No #field-post found in server response.');
        }
    })    
    .catch(err => {
        alert('Submission failed.');
        console.error(err);
    });
});
