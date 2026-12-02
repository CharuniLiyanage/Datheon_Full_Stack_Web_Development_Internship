
// ==========================================
// INTERNSHIP SHOWCASE - JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. INITIALIZE LUCIDE ICONS
    // ==========================================

    function initializeIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    initializeIcons();

    // ==========================================
    // 2. MOBILE NAVIGATION
    // ==========================================

    const menuButton = document.getElementById("menuButton");
    const navLinks = document.getElementById("navLinks");
    const navigationLinks = document.querySelectorAll(".nav-link");

    function setMenuState(isOpen) {
        if (!menuButton || !navLinks) return;

        navLinks.classList.toggle("open", isOpen);

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuButton.innerHTML = `
            <i data-lucide="${isOpen ? "x" : "menu"}"></i>
        `;

        initializeIcons();
    }

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.contains("open");

            setMenuState(!isOpen);
        });

        navigationLinks.forEach((link) => {
            link.addEventListener("click", () => {
                setMenuState(false);
            });
        });

        // Close menu when clicking outside

        document.addEventListener("click", (event) => {
            if (
                navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                setMenuState(false);
            }
        });

        // Close menu using Escape key

        document.addEventListener("keydown", (event) => {
            if (
                event.key === "Escape" &&
                navLinks.classList.contains("open")
            ) {
                setMenuState(false);
                menuButton.focus();
            }
        });

        // Reset menu on desktop

        window.addEventListener("resize", () => {
            if (
                window.innerWidth > 800 &&
                navLinks.classList.contains("open")
            ) {
                setMenuState(false);
            }
        });
    }

    // ==========================================
    // 3. LIVE PROJECT LINKS
    // ==========================================

    const baseURL =
        "https://charuniliyanage.github.io/Datheon_Full_Stack_Web_Development_Internship/";

    const projectLinks = {
        portfolio: `${baseURL}portfolio/`,
        taskflow: `${baseURL}taskflow/`,
        skycast: `${baseURL}skycast/`
    };

    document.querySelectorAll("[data-project]").forEach((link) => {

        const projectName = link.dataset.project;

        if (projectLinks[projectName]) {
            link.href = projectLinks[projectName];
        }
    });

    // ==========================================
    // 4. REDUCED MOTION PREFERENCE
    // ==========================================

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // ==========================================
    // 5. SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealElements = document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -20px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });

        document.body.classList.add("js-ready");

    } else {

        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    // ==========================================
    // 6. ACTIVE NAVIGATION LINKS
    // ==========================================

    const sections = Array.from(
        document.querySelectorAll("main section[id]")
    );

    function updateActiveNavigation() {

        const scrollPosition = window.scrollY + 150;

        let currentSection = "home";

        sections.forEach((section) => {

            const sectionTop =
                section.getBoundingClientRect().top +
                window.scrollY;

            if (scrollPosition >= sectionTop) {
                currentSection = section.id;
            }
        });

        // Internship section belongs to About

        if (currentSection === "internship") {
            currentSection = "about";
        }

        navigationLinks.forEach((link) => {

            const isActive =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    // ==========================================
    // 7. BACK TO TOP BUTTON
    // ==========================================

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {

        if (!backToTop) return;

        const isVisible = window.scrollY > 500;

        backToTop.classList.toggle("visible", isVisible);

        backToTop.tabIndex = isVisible ? 0 : -1;
    }

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth"
            });
        });
    }

    // ==========================================
    // 8. OPTIMIZED SCROLL HANDLER
    // ==========================================

    let scrollScheduled = false;

    window.addEventListener(
        "scroll",
        () => {

            if (scrollScheduled) return;

            scrollScheduled = true;

            window.requestAnimationFrame(() => {

                updateActiveNavigation();

                updateBackToTop();

                scrollScheduled = false;
            });
        },
        { passive: true }
    );

    updateActiveNavigation();
    updateBackToTop();

    // ==========================================
    // 9. PROJECT IMAGE FALLBACK
    // ==========================================

    const projectImages = document.querySelectorAll(
        ".preview-browser img"
    );

    projectImages.forEach((image) => {

        function showImageFallback() {

            if (image.dataset.fallbackApplied === "true") {
                return;
            }

            image.dataset.fallbackApplied = "true";

            const fallback = document.createElement("div");

            fallback.style.cssText = `
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 12px;
                aspect-ratio: 16 / 10;
                padding: 20px;
                background: #0f172a;
                color: #94a3b8;
                text-align: center;
                font-size: 12px;
            `;

            fallback.innerHTML = `
                <i data-lucide="image"></i>
                <span>Project preview unavailable</span>
            `;

            image.replaceWith(fallback);

            initializeIcons();
        }

        image.addEventListener("error", showImageFallback);

        if (image.complete && image.naturalWidth === 0) {
            showImageFallback();
        }
    });

    // ==========================================
    // 10. DYNAMIC COPYRIGHT YEAR
    // ==========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});
