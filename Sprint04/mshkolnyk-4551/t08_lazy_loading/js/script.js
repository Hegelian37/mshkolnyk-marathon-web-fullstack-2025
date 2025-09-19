document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".lazy");
    const counter = document.getElementById("counter");
    const countDisplay = document.getElementById("loaded-count");
    let loadedImages = 0;
    const totalImages = images.length;

    counter.style.display = "block";

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute("data-src");
                img.classList.add("loaded");
                img.removeAttribute("data-src");
                observer.unobserve(img);
                loadedImages++;
                countDisplay.textContent = loadedImages;

                // if all images are loaded
                if (loadedImages === totalImages) {
                    counter.classList.add("complete");
                    setTimeout(() => {
                        counter.style.display = "none";
                    }, 3000);
                }
            }
        });
    }, { rootMargin: "50px" });

    images.forEach(img => observer.observe(img));
});
