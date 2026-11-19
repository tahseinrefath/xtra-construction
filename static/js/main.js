/* ==========================================================================
   MAIN - preloader, sticky header, menus, scroll effects, accordion, modal
   ========================================================================== */
(function () {
    "use strict";

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    /* ---- preloader ---- */
    const hidePreloader = () => {
        const p = $("#preloader");
        if (p) { p.classList.add("done"); }
    };
    window.addEventListener("load", () => setTimeout(hidePreloader, 250));
    setTimeout(hidePreloader, 3000); // safety net

    /* ---- sticky header: hides on scroll down, shows on scroll up ---- */
    const header = $("#siteHeader");
    const toTop = $("#toTop");
    const topbarH = 55;
    let lastY = window.scrollY;

    function onScroll() {
        const y = window.scrollY;
        const fixedAt = topbarH + 140;

        if (y > fixedAt) {
            header.classList.add("is-fixed");
            header.classList.toggle("is-hidden", y > lastY && y > fixedAt + 120);
        } else {
            header.classList.remove("is-fixed", "is-hidden");
        }
        toTop.classList.toggle("show", y > 400);
        lastY = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    /* ---- mobile menu + dropdown ---- */
    const navToggle = $("#navToggle");
    const mainNav = $("#mainNav");
    navToggle.addEventListener("click", () => mainNav.classList.toggle("open"));

    $$(".sub-toggle").forEach((a) => {
        a.addEventListener("click", (e) => {
            e.preventDefault();
            a.parentElement.classList.toggle("open");
        });
    });

    /* ---- search box ---- */
    const searchBtn = $("#searchBtn");
    const searchBox = $("#searchBox");
    searchBtn.addEventListener("click", () => {
        searchBox.classList.toggle("open");
        if (searchBox.classList.contains("open")) { $("input", searchBox).focus(); }
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") { searchBox.classList.remove("open"); closeVideo(); }
    });

    /* ---- reveal on scroll ---- */
    const revealEls = $$(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add("in-view");
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach((el, i) => {
            el.style.transitionDelay = (i % 4) * 0.08 + "s";
            io.observe(el);
        });
    } else {
        revealEls.forEach((el) => el.classList.add("in-view"));
    }

    /* ---- FAQ accordion ---- */
    $$(".acc-item").forEach((item) => {
        const q = $(".acc-q", item);
        const a = $(".acc-a", item);
        q.addEventListener("click", () => {
            const open = item.classList.toggle("open");
            q.setAttribute("aria-expanded", open);
            a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
        });
    });

    /* ---- video modal ---- */
    const modal = $("#videoModal");
    function closeVideo() { if (modal) { modal.classList.remove("open"); } }
    const watch = $("#watchBtn");
    if (watch && modal) {
        watch.addEventListener("click", (e) => { e.preventDefault(); modal.classList.add("open"); });
        $("#videoClose").addEventListener("click", closeVideo);
        modal.addEventListener("click", (e) => { if (e.target === modal) { closeVideo(); } });
    }
})();
