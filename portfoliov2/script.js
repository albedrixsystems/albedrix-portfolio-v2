/* ========================================= */
/* ALBEDRIX SYSTEMS - FUTURISTIC UI ENGINE  */
/* script.js                                */
/* ========================================= */
window.history.scrollRestoration = "manual";

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================= */
    /* LOADING SCREEN */
    /* ========================================= */

    const loader = document.querySelector(".loader-wrapper");
    const loaderBar = document.querySelector(".loader-bar");

    let loadProgress = 0;

    const loadingInterval = setInterval(() => {

        loadProgress += Math.random() * 12;

        if (loadProgress >= 100) {

            loadProgress = 100;

            clearInterval(loadingInterval);

            setTimeout(() => {

                loader.style.opacity = "0";

                loader.style.visibility = "hidden";

                loader.style.transition = "1s ease";

            }, 500);

        }

        loaderBar.style.width = loadProgress + "%";

    }, 120);

    /* ========================================= */
    /* CUSTOM CURSOR */
    /* ========================================= */

    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    window.addEventListener("mousemove", (e) => {

        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, {
            duration: 300,
            fill: "forwards"
        });

    });

    /* ========================================= */
    /* SCROLL PROGRESS BAR */
    /* ========================================= */

    const progressBar = document.querySelector(".scroll-progress-bar");

    window.addEventListener("scroll", () => {

        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = (scrollTop / scrollHeight) * 100;

        progressBar.style.width = progress + "%";

    });

    /* ========================================= */
    /* NAVBAR GLASS EFFECT */
    /* ========================================= */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });

    /* ========================================= */
    /* THEME TOGGLE + LOCAL STORAGE */
    /* ========================================= */

    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;

    // Load saved theme
    // const savedTheme = localStorage.getItem("albedrix-theme");

    // if (savedTheme === "light") {

    //     body.classList.add("light-theme");

    // }

    // Toggle Theme
    themeToggle.addEventListener("click", () => {

        body.classList.toggle("light-theme");

        const currentTheme =
            body.classList.contains("light-theme")
                ? "light"
                : "dark";

        // localStorage.setItem("albedrix-theme", currentTheme);

    });

    /* ========================================= */
    /* HERO TYPING EFFECT */
    /* ========================================= */

    const typingElement = document.querySelector(".typing-text");

    const words = [
        "Embedded Systems",
        "Edge AI",
        "IoT Innovation",
        "Intelligent Engineering"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingElement.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;

            }

        } else {

            typingElement.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeEffect, deleting ? 50 : 100);

    }

    typeEffect();

    /* ========================================= */
    /* SMOOTH SCROLL LINKS */
    /* ========================================= */

    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

    /* ========================================= */
    /* SCROLL REVEAL ANIMATIONS */
    /* ========================================= */

    const revealElements = document.querySelectorAll(
        ".service-card, .about-card, .project-card, .tech-card, .dashboard-card, .social-card"
    );

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {

        el.classList.add("hidden-reveal");

        revealObserver.observe(el);

    });

    /* ========================================= */
    /* FLOATING PARTICLES */
    /* ========================================= */

    const particlesContainer =
        document.querySelector(".particles-container");

    function createParticle() {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const size = Math.random() * 4 + 2;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${Math.random() * 10 + 10}s`;

        particle.style.opacity = Math.random();

        particlesContainer.appendChild(particle);

        setTimeout(() => {

            particle.remove();

        }, 20000);

    }

    setInterval(createParticle, 250);

    /* ========================================= */
    /* HERO PARALLAX EFFECT */
    /* ========================================= */

    const heroSection = document.querySelector(".hero-section");

    window.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 40;
        const y = (window.innerHeight / 2 - e.clientY) / 40;

        heroSection.style.transform =
            `translate(${x}px, ${y}px)`;

    });

    /* ========================================= */
    /* MOBILE MENU TOGGLE */
    /* ========================================= */

    const mobileBtn = document.querySelector(".mobile-menu-btn");
    const navMenu = document.querySelector(".nav-menu");

    mobileBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        mobileBtn.classList.toggle("active");

    });

    document.addEventListener("click", (e) => {

    if (
        !navMenu.contains(e.target) &&
        !mobileBtn.contains(e.target)
    ) {

        navMenu.classList.remove("active");
        mobileBtn.classList.remove("active");

    }

});

    /* ========================================= */
    /* PROJECT CARD HOVER GLOW */
    /* ========================================= */

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.background =
                `radial-gradient(circle at ${x}px ${y}px,
                rgba(255,43,43,0.15),
                rgba(255,255,255,0.03))`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.background = "";

        });

    });

    /* ========================================= */
    /* RANDOM DASHBOARD VALUES */
    /* ========================================= */

    const dashboardBars =
        document.querySelectorAll(".dashboard-fill");

    dashboardBars.forEach(bar => {

        const randomWidth =
            Math.floor(Math.random() * 25) + 70;

        bar.style.width = randomWidth + "%";

    });

    /* ========================================= */
    /* BUTTON MAGNETIC EFFECT */
    /* ========================================= */

    // const buttons = document.querySelectorAll(
    //     ".primary-btn, .secondary-btn"
    // );

    // buttons.forEach(button => {

    //     button.addEventListener("mousemove", (e) => {

    //         const rect = button.getBoundingClientRect();

    //         const x = e.clientX - rect.left - rect.width / 2;
    //         const y = e.clientY - rect.top - rect.height / 2;

    //         button.style.transform =
    //             `translate(${x * 0.15}px, ${y * 0.15}px)`;

    //     });

    //     button.addEventListener("mouseleave", () => {

    //         button.style.transform = "translate(0px,0px)";

    //     });

    // });

    /* ========================================= */
    /* ACTIVE NAVIGATION HIGHLIGHT */
    /* ========================================= */

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;

            if (pageYOffset >= sectionTop - 200) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active-link");

            if (link.getAttribute("href") === `#${current}`) {

                link.classList.add("active-link");

            }

        });

    });

});

/* ========================================= */
/* DYNAMIC PARTICLE STYLES */
/* ========================================= */

const particleStyle = document.createElement("style");

particleStyle.innerHTML = `

.particle {

    position: absolute;

    bottom: -20px;

    background: rgba(255,255,255,0.5);

    border-radius: 50%;

    animation: particleFloat linear forwards;

}

@keyframes particleFloat {

    from {

        transform:
            translateY(0px)
            scale(1);

    }

    to {

        transform:
            translateY(-120vh)
            scale(0);

    }

}

.hidden-reveal {

    opacity: 0;

    transform:
        translateY(60px);

    transition:
        opacity 1s ease,
        transform 1s ease;

}

.revealed {

    opacity: 1;

    transform:
        translateY(0px);

}

.nav-menu.active {

    display: flex !important;

    position: absolute;

    top: 90px;
    right: 20px;

    flex-direction: column;

    background: rgba(0,0,0,0.92);

    padding: 25px;

    border-radius: 20px;

    border: 1px solid rgba(255,255,255,0.08);

    backdrop-filter: blur(20px);

}

.active-link {

    color: var(--accent) !important;

}

`;

document.head.appendChild(particleStyle);