document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.fade-carousel img');
    let current = 0;

    if (slides.length > 1) {
        setInterval(() => {
            slides[current].classList.remove('active');
            current = (current + 1) % slides.length;
            slides[current].classList.add('active');
        }, 3000);
    }
});
