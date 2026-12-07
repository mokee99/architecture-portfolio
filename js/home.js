/* HERO */

async function initHeroAnimation() {
    if (!document.documentElement.classList.contains("hero-intro")) {
        return;
    }

    const heroImage = document.querySelector(".hero-image");

    if (heroImage) {
        await Promise.race([
            heroImage.decode().catch(() => {}),
            new Promise((resolve) => {
                window.setTimeout(resolve, 1000);
            })
        ]);
    }

    requestAnimationFrame(() => {
        document.body.classList.add("is-loaded");

        window.setTimeout(() => {
            document.documentElement.classList.remove("hero-intro");
        }, 2400);
    });
}

initHeroAnimation();


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".reveal-up, .reveal-project, .reveal-cta"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.05,
        rootMargin: "0px 0px -5% 0px"
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* ABOUT */

const aboutSection = document.querySelector(".section-about");
const aboutSticky = document.querySelector(".about-sticky");

let aboutScrollDistance = 0;

function setAboutSectionHeight() {
    if (!aboutSection || !aboutSticky) {
        return;
    }

    const isLandscape = window.matchMedia(
        "(max-width: 992px) and (orientation: landscape) and (max-height: 500px)"
    ).matches;

    const isMobile = window.innerWidth <= 767 || isLandscape;

    if (!isMobile) {
        aboutSection.style.height = "";
        aboutScrollDistance = aboutSection.offsetHeight - window.innerHeight;
        return;
    }

    aboutScrollDistance = isLandscape ? 140 : 180;

    const stickyHeight = aboutSticky.offsetHeight;

    aboutSection.style.height = `${stickyHeight + aboutScrollDistance}px`;
}

function updateAboutSection() {
    if (!aboutSection || aboutScrollDistance <= 0) {
        return;
    }

    const sectionRect = aboutSection.getBoundingClientRect();

    const progress = Math.min(
        Math.max(-sectionRect.top / aboutScrollDistance, 0),
        1
    );

    if (progress >= 0.4) {
        aboutSection.classList.add("is-second-text");
    } else {
        aboutSection.classList.remove("is-second-text");
    }
}

function initializeAboutSection() {
    setAboutSectionHeight();
    updateAboutSection();
}

window.addEventListener("scroll", updateAboutSection, {
    passive: true
});

window.addEventListener("resize", initializeAboutSection);

window.addEventListener("load", initializeAboutSection);

initializeAboutSection();


/* CONTACT NAVIGATION */

window.addEventListener("load", () => {
    if (window.location.hash === "#contact") {
        const contactSection = document.querySelector("#contact");

        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: "instant",
            });
        }
    }
});