/* NAVBAR */ 

function initMenu() {
    const menuButton = document.querySelector(".menu-btn");
    const closeButton = document.querySelector(".close-btn");
    const navMenu = document.querySelector(".nav-menu");
    const menuOverlay = document.querySelector(".menu-overlay");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!menuButton || !closeButton || !navMenu) return;

    function openMenu() {
        navMenu.classList.add("is-open");
        document.body.classList.add("menu-open");

        navMenu.setAttribute("aria-hidden", "false");
        menuButton.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        navMenu.classList.remove("is-open");
        document.body.classList.remove("menu-open");

        navMenu.setAttribute("aria-hidden", "true");
        menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", openMenu);
    closeButton.addEventListener("click", closeMenu);

    if (menuOverlay) {
        menuOverlay.addEventListener("click", closeMenu);
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const target = document.getElementById(link.hash.slice(1));

            closeMenu();

            if (!target) return;

            event.preventDefault();
            event.stopPropagation();

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    target.scrollIntoView({
                        behavior: link.hash === "#contact" ? "instant" : "smooth",
                    });

                    history.pushState(null, "", link.hash);
                });
            });
        });
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            navMenu.classList.contains("is-open")
        ) {
            closeMenu();
        }
    });
}

function loadNavbar() {
    const navbarContainer = document.querySelector("#navbar-container");

    if (!navbarContainer) return;

    fetch("./components/navbar.html", {
        cache: "no-store",
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Navbar could not be loaded.");
            }

            return response.text();
        })
        .then((html) => {
            navbarContainer.innerHTML = html;
            initMenu();
        })
        .catch((error) => {
            console.error(error);
        });
}

// FOOTER

function initFooterReveal() {
    const footer = document.querySelector("#footer-container .footer");
    const footerHeading = document.querySelector(
        "#footer-container .footer-heading-reveal"
    );
    const footerInfo = document.querySelector(
        "#footer-container .footer-info-reveal"
    );

    if (!footer || !footerHeading || !footerInfo) {
        console.error("Footer reveal elements are missing.");
        return;
    }

    const footerObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const isMobile = window.matchMedia(
                    "(max-width: 767px)"
                ).matches;

                const footerDelay = isMobile ? 0 : 400;

                window.setTimeout(() => {
                    footerHeading.classList.add("is-visible");

                    window.setTimeout(() => {
                        footerInfo.classList.add("is-visible");
                    }, 180);
                }, footerDelay);

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -5% 0px",
        }
    );

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            footerObserver.observe(footer);
        });
    });
}

function loadFooter() {
    const footerContainer = document.querySelector("#footer-container");

    if (!footerContainer) return;

    fetch("./components/footer.html", {
        cache: "no-store",
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Footer could not be loaded.");
            }

            return response.text();
        })
        .then((html) => {
            footerContainer.innerHTML = html;
            initFooterReveal();
        })
        .catch((error) => {
            console.error(error);
        });
}

function initContactNavigation() {
    document.addEventListener("click", (event) => {
        const link = event.target.closest('a[href="./index.html#contact"]');

        if (!link) return;

        const contactSection = document.querySelector("#contact");

        if (!contactSection) return;

        event.preventDefault();

        contactSection.scrollIntoView({
            behavior: "instant",
        });

        history.pushState(null, "", "#contact");
    });
}


// INITIALIZATION

loadNavbar();
loadFooter();
initContactNavigation();