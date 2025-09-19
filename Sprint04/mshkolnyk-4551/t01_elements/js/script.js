document.addEventListener("DOMContentLoaded", function () {
    const characters = document.querySelectorAll("li");

    characters.forEach((character) => {
        const validClasses = ["good", "evil", "unknown"];
        if (!character.classList.length || !validClasses.includes(character.classList[0])) {
            character.className = "unknown";
        }
        let elements = character.getAttribute("data-element");
        if (!elements) {
            elements = "none";
        }
        elements = elements.split(" ");

        const container = document.createElement("div");

        elements.forEach((element) => {
            const circle = document.createElement("div");

            circle.classList.add("elem", element);
            if (element === "none") {
                const line = document.createElement("div");

                line.classList.add("line");
                circle.appendChild(line);
            }
            container.appendChild(circle);
        });
        character.appendChild(container);
    });
});
