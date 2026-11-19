/* ==========================================================================
   HERO SLIDER - fades between slides, autoplay, arrows
   ========================================================================== */
(function () {
    "use strict";

    const hero = document.getElementById("hero");
    if (!hero) { return; }

    const slides = Array.from(hero.querySelectorAll(".slide"));
    const prev = document.getElementById("prevSlide");
    const next = document.getElementById("nextSlide");
    const DELAY = 6500;
    let index = 0;
    let timer = null;

    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach((s, n) => s.classList.toggle("is-active", n === index));
        hero.dataset.slide = index + 1;
    }

    function start() { stop(); timer = setInterval(() => show(index + 1), DELAY); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    prev.addEventListener("click", () => { show(index - 1); start(); });
    next.addEventListener("click", () => { show(index + 1); start(); });
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);

    show(0);
    start();
})();
