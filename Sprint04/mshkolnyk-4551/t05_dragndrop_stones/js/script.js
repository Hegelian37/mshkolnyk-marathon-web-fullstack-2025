document.querySelectorAll(".block").forEach(block => {
    let isDraggable = true;
    let offsetX = 0, offsetY = 0;
    let isDragging = false;
    let dragged = false;

    block.addEventListener("click", (event) => {
        if (dragged) {
            dragged = false;
            event.stopImmediatePropagation();
            return;
        }

        isDraggable = !isDraggable;
        block.classList.toggle("disabled", !isDraggable);
        event.stopPropagation();
    });

    block.addEventListener("mousedown", (event) => {
        if (!isDraggable) return;

        isDragging = true;
        dragged = false;

        const blockRect = block.getBoundingClientRect();
        offsetX = event.clientX - blockRect.left;
        offsetY = event.clientY - blockRect.top;

        block.style.position = "absolute";
        block.style.zIndex = 1000;

        function onMouseMove(e) {
            if (!isDragging) return;
            block.style.left = `${e.clientX - offsetX}px`;
            block.style.top = `${e.clientY - offsetY}px`;
            dragged = true;
        }

        function stopDrag() {
            isDragging = false;
            block.style.zIndex = '';
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", stopDrag);
        }

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", stopDrag, { once: true });
    });
});
