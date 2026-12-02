/* ==========================================================================
   HOME3 JS - Vanilla interactions exclusively for the /home-3 style home page
   ========================================================================== */
(function () {
    "use strict";

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    /* ---- Preloader ---- */
    const hidePreloader = () => {
        const preloader = $("#preloader");
        if (preloader) { preloader.classList.add("done"); }
    };
    if (document.readyState === "complete") {
        setTimeout(hidePreloader, 150);
    } else {
        window.addEventListener("load", () => setTimeout(hidePreloader, 200));
    }
    setTimeout(hidePreloader, 2500);

    /* ---- Back to top ---- */
    const toTop = $("#toTop");
    if (toTop) {
        const syncTop = () => toTop.classList.toggle("show", window.scrollY > 400);
        window.addEventListener("scroll", syncTop, { passive: true });
        syncTop();
        toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    /* ---- Search Modal ---- */
    const searchModal = $("#h3SearchModal");
    const searchTrigger = $("#h3SearchTrigger");
    const searchClose = $("#h3SearchClose");
    const searchInput = $("#h3SearchInput");

    const closeSearch = () => {
        if (searchModal) {
            searchModal.classList.remove("open");
            searchModal.setAttribute("aria-hidden", "true");
        }
    };
    if (searchTrigger && searchModal) {
        searchTrigger.addEventListener("click", () => {
            searchModal.classList.add("open");
            searchModal.setAttribute("aria-hidden", "false");
            if (searchInput) { setTimeout(() => searchInput.focus(), 60); }
        });
        if (searchClose) { searchClose.addEventListener("click", closeSearch); }
        searchModal.addEventListener("click", (e) => {
            if (e.target === searchModal) { closeSearch(); }
        });
    }

    /* ---- Offcanvas Drawer ---- */
    const drawer = $("#h3Drawer");
    const drawerBackdrop = $("#h3DrawerBackdrop");
    const drawerOpen = $("#h3DrawerOpen");
    const drawerClose = $("#h3DrawerClose");

    const toggleDrawer = (open) => {
        if (!drawer || !drawerBackdrop) { return; }
        drawer.classList.toggle("open", open);
        drawer.setAttribute("aria-hidden", String(!open));
        drawerBackdrop.classList.toggle("open", open);
        drawerBackdrop.setAttribute("aria-hidden", String(!open));
    };
    if (drawerOpen) { drawerOpen.addEventListener("click", () => toggleDrawer(true)); }
    if (drawerClose) { drawerClose.addEventListener("click", () => toggleDrawer(false)); }
    if (drawerBackdrop) { drawerBackdrop.addEventListener("click", () => toggleDrawer(false)); }
    $$(".h3-drawer-anchor").forEach((a) => {
        a.addEventListener("click", () => toggleDrawer(false));
    });

    /* ---- Video Modal ---- */
    const videoModal = $("#h3VideoModal");
    const playVideoBtn = $("#h3PlayVideoBtn");
    const closeVideoBtn = $("#h3VideoClose");
    const closeVideo = () => {
        if (videoModal) {
            videoModal.classList.remove("open");
            videoModal.setAttribute("aria-hidden", "true");
        }
    };
    if (playVideoBtn && videoModal) {
        playVideoBtn.addEventListener("click", () => {
            videoModal.classList.add("open");
            videoModal.setAttribute("aria-hidden", "false");
        });
        if (closeVideoBtn) { closeVideoBtn.addEventListener("click", closeVideo); }
        videoModal.addEventListener("click", (e) => { if (e.target === videoModal) { closeVideo(); } });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeSearch();
            toggleDrawer(false);
            closeVideo();
        }
    });

    /* ---- Team Share Toggle (for touch/click) ---- */
    $$(".h3-team-share-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const card = btn.closest(".h3-team-card");
            if (!card) { return; }
            const wasOpen = card.classList.contains("is-open");
            $$(".h3-team-card").forEach((c) => c.classList.remove("is-open"));
            if (!wasOpen) { card.classList.add("is-open"); }
        });
    });

    /* ---- Projects 3-Up Center-Active Carousel ---- */
    const projTrack = $("#h3ProjectsTrack");
    if (projTrack) {
        const slides = $$(".h3-proj-slide", projTrack);
        const dots = $$("#h3ProjDots button");
        const prevBtn = $("#h3ProjPrev");
        const nextBtn = $("#h3ProjNext");
        let activeIdx = 1;

        const renderProjects = (idx) => {
            const total = slides.length;
            activeIdx = (idx + total) % total;
            const prevIdx = (activeIdx - 1 + total) % total;
            const nextIdx = (activeIdx + 1) % total;

            slides.forEach((slide, i) => {
                slide.classList.remove("is-center", "is-hidden");
                if (i === activeIdx) {
                    slide.classList.add("is-center");
                    slide.style.order = "2";
                } else if (i === prevIdx) {
                    slide.style.order = "1";
                } else if (i === nextIdx) {
                    slide.style.order = "3";
                } else {
                    slide.classList.add("is-hidden");
                }
            });

            dots.forEach((dot, i) => dot.classList.toggle("is-active", i === activeIdx));
        };

        slides.forEach((slide, i) => {
            slide.addEventListener("click", (e) => {
                if (!slide.classList.contains("is-center") && !e.target.closest("a")) {
                    renderProjects(i);
                }
            });
        });
        dots.forEach((dot, i) => dot.addEventListener("click", () => renderProjects(i)));
        if (prevBtn) { prevBtn.addEventListener("click", () => renderProjects(activeIdx - 1)); }
        if (nextBtn) { nextBtn.addEventListener("click", () => renderProjects(activeIdx + 1)); }

        renderProjects(1);
    }

    /* ---- Testimonials + World Map Avatar Sync ---- */
    const testiSlides = $$(".h3-testi-slide");
    const mapAvatars = $$(".h3-map-avatar");
    const testiPrev = $("#h3TestiPrev");
    const testiNext = $("#h3TestiNext");
    if (testiSlides.length) {
        let tIdx = 0;
        const showTesti = (idx) => {
            tIdx = (idx + testiSlides.length) % testiSlides.length;
            testiSlides.forEach((s, i) => s.classList.toggle("is-active", i === tIdx));
            mapAvatars.forEach((a, i) => a.classList.toggle("is-active", i === tIdx));
        };
        if (testiPrev) { testiPrev.addEventListener("click", () => showTesti(tIdx - 1)); }
        if (testiNext) { testiNext.addEventListener("click", () => showTesti(tIdx + 1)); }
        mapAvatars.forEach((av) => {
            av.addEventListener("click", () => {
                const idx = Number(av.dataset.tidx || 0);
                showTesti(idx);
            });
        });
    }

    /* ---- Newsletter Form Feedback ---- */
    const newsForm = $("#h3NewsletterForm");
    const newsEmail = $("#h3NewsletterEmail");
    const newsStatus = $("#h3NewsletterStatus");
    if (newsForm && newsEmail && newsStatus) {
        newsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const val = newsEmail.value.trim();
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) {
                newsStatus.textContent = "Please enter a valid email address.";
                newsStatus.classList.add("is-err");
                return;
            }
            newsStatus.textContent = "Subscribed! Thank you for joining our updates.";
            newsStatus.classList.remove("is-err");
            newsForm.reset();
        });
    }

    /* ---- Scroll Reveal ---- */
    const reveals = $$(".h3-reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add("is-inview");
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.1 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add("is-inview"));
    }
})();
