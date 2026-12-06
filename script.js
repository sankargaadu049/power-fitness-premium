
alert("POWER FITNESS ANIMATIONS JS LOADED!");

document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
        ".hero-content, .hero-visual, .intro"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    });

    elements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });
});
