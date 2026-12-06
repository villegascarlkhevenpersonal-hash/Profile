// Show the "Top" button after scrolling down a bit
const toTop = document.querySelector('.to-top');
if (toTop) {
    window.addEventListener('scroll', () => {
        toTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
}

// Sliding text: cycles the .slide items inside every .text-slider
document.querySelectorAll('.text-slider').forEach((slider) => {
    const slides = [...slider.querySelectorAll('.slide')];
    if (slides.length < 2) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const interval = Number(slider.dataset.interval) || 3000;
    let index = 0;

    // Screen readers should only read the visible slide
    const syncAria = () => slides.forEach((s, i) => s.setAttribute('aria-hidden', i === index ? 'false' : 'true'));
    syncAria();
    if (reduceMotion) return;

    setInterval(() => {
        const current = slides[index];
        index = (index + 1) % slides.length;
        const upcoming = slides[index];

        current.classList.remove('is-active');
        current.classList.add('is-leaving');
        upcoming.classList.remove('is-leaving');
        upcoming.classList.add('is-active');
        syncAria();

        // After it has slid out, quietly park it back on the right
        setTimeout(() => {
            current.style.transition = 'none';
            current.classList.remove('is-leaving');
            void current.offsetWidth; // force reflow so the jump isn't animated
            current.style.transition = '';
        }, 750);
    }, interval);
});