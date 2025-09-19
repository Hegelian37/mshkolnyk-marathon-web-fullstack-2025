document.getElementById('quiz-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const answer = document.querySelector('input[name="answer"]:checked');
    const result = document.getElementById('result');

    if (!answer) {
        result.textContent = 'Please select an answer!';
        return;
    }
    
    try {
        const response = await fetch('/submit-answer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ answer: answer.value })
        });
        
        const data = await response.json();

        if (data.correct) {
            result.textContent = 'This is correct! You did well!';
        } else {
            result.textContent = 'Shame on you! Go watch Avengers!';
        }
    } catch (error) {
        result.textContent = 'There was an error submitting your answer.';
        result.style.color = 'gray';
        console.error('Fetch error:', error);
    }
});
