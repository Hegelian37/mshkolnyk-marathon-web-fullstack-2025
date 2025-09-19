async function changeCharset() {
    const input = document.getElementById('inputString').value;
    const select = document.getElementById('charsetSelect');
    const selectedCharsets = Array.from(select.options)
                                  .filter(opt => opt.selected)
                                  .map(opt => opt.value);

    // Don't show output area if no input or no charsets selected
    if (selectedCharsets.length === 0 || input.trim() === '') {
        alert('Please input string and select at least one charset.');
        return;
    }

    document.getElementById('outputArea').style.display = 'block';
    document.getElementById('inputDisplay').value = input;
    document.getElementById('outputUtf8').value = '';
    document.getElementById('outputIso').value = '';
    document.getElementById('outputWin').value = '';

    const res = await fetch('/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input, charsets: selectedCharsets })
    });
    const data = await res.json();

    if (data['utf-8']) document.getElementById('outputUtf8').value = data['utf-8'];
    if (data['iso-8859-1']) document.getElementById('outputIso').value = data['iso-8859-1'];
    if (data['windows-1252']) document.getElementById('outputWin').value = data['windows-1252'];
}

function clearFields() {
    document.getElementById('inputString').value = '';
    document.getElementById('charsetSelect').selectedIndex = -1;
    document.getElementById('inputDisplay').value = '';
    document.getElementById('outputUtf8').value = '';
    document.getElementById('outputIso').value = '';
    document.getElementById('outputWin').value = '';
    document.getElementById('outputArea').style.display = 'none'; // Hide output again
}
