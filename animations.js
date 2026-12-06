
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .intro, .section-padding, .coach-card, .pricing-card, .transform-card"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => observer.observe(element));
});
