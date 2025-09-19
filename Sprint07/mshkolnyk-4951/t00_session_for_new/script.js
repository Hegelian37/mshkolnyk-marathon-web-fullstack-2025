document.addEventListener('DOMContentLoaded', () => {
    const controlLevel = document.getElementById('control-level');
    const controlLabel = document.getElementById('control-label');
    const photoInput = document.getElementById('photo');

    // Display live range value
    if (controlLevel) {
        const rangeOutput = document.createElement('span');
        rangeOutput.style.marginLeft = '10px';
        rangeOutput.textContent = controlLevel.value;
        controlLabel.appendChild(rangeOutput);

        controlLevel.addEventListener('input', () => {
            rangeOutput.textContent = controlLevel.value;
        });
    }

    // Preview photo
    if (photoInput) {
        photoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    let preview = document.getElementById('photo-preview');
                    if (!preview) {
                        preview = document.createElement('img');
                        preview.id = 'photo-preview';
                        preview.style.maxWidth = '200px';
                        photoInput.parentNode.appendChild(preview);
                    }
                    preview.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
});
