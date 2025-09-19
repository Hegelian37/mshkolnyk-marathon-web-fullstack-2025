fetch('/api/data')
.then(response => response.json())

.then(data => {
    const quoteList = document.getElementById('quote-list');

    data.before.forEach(quote => {
        const quoteCard = document.createElement('div');
        quoteCard.className = 'quote-card';

        // Author
        const author = document.createElement('div');
        author.className = 'quote-author';
        author.textContent = `${quote.author}`;
        quoteCard.appendChild(author);

        // Date
        const date = document.createElement('div');
        date.className = 'quote-date';
        date.textContent = `Published on: ${quote.publishDate}`;
        quoteCard.appendChild(date);

        // Quote text
        const quoteText = document.createElement('div');
        quoteText.className = 'quote-text';
        quoteText.textContent = `"${quote.quote}"`;
        quoteCard.appendChild(quoteText);

        // Image 
        if (quote.photo && quote.photo.length > 0) {
            const image = document.createElement('img');
            image.className = 'quote-image';
            image.src = quote.photo[0];
            quoteCard.appendChild(image);
        }

        // Comments
        quote.comments.forEach(comment => {
            const commentDiv = document.createElement('div');
            commentDiv.className = 'quote-comment';
            commentDiv.textContent = `Comment: ${comment.comment} (Date: ${comment.date})`;
            quoteCard.appendChild(commentDiv);
        });

        // Append the card to the list
        quoteList.appendChild(quoteCard);
    });
})

.catch(error => console.error('Error fetching data:', error));
