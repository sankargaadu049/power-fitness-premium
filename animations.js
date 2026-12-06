
document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .intro, .section-padding, .coach-card, .pricing-card, .transform-card"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });

    revealElements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });

});

