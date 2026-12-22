
// Select all navigation links
const navLinks = document.querySelectorAll(".nav-link");

// Select all sections
const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contact"
);

// Observe sections while scrolling
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {

                // Remove active class from all links
                navLinks.forEach((link) => {
                    link.classList.remove("active");
                });

                // Find matching navigation link
                const activeLink = document.querySelector(
                    `.nav-link[href="#${entry.target.id}"]`
                );

                // Add active class
                if (activeLink) {
                    activeLink.classList.add("active");
                }
            }
        });
    },
    {
        threshold: 0.3
    }
);

// Observe every section
sections.forEach((section) => {
    observer.observe(section);
});


// Mobile Hamburger Menu

const menuToggle = document.getElementById("menu-toggle");
const navLinksContainer = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinksContainer.classList.toggle("show");

    const isOpen = navLinksContainer.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link

navLinksContainer.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinksContainer.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});


/* Dynamic Typing Animation */

const typingElement = document.getElementById("typing");

const professions = [
    "Python Developer |",
    "Web Developer |",
    "AI Automation Enthusiast |",
    "Backend Developer"
];

let professionIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentProfession = professions[professionIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentProfession.substring(0, characterIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && characterIndex === currentProfession.length) {
        speed = 1500;
        isDeleting = true;
    }

    else if (isDeleting && characterIndex === 0) {
        isDeleting = false;

        professionIndex++;

        if (professionIndex >= professions.length) {
            professionIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}


// Back To Top Button

const backToTop = document.getElementById("backToTop");

// Show button when scrolling down

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

// Scroll to top when clicked

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Navbar Logo Typing Animation

document.addEventListener("DOMContentLoaded", function () {

    const logoTyping = document.getElementById("logo-typing");

    if (!logoTyping) return;

    const logoText = "SOWROV";

    let logoIndex = 0;
    let isDeleting = false;

    function animateLogo() {

        logoTyping.textContent = logoText.substring(0, logoIndex);

        if (!isDeleting && logoIndex < logoText.length) {

            logoIndex++;
            setTimeout(animateLogo, 180);

        } else if (!isDeleting && logoIndex === logoText.length) {

            isDeleting = true;
            setTimeout(animateLogo, 1800);

        } else if (isDeleting && logoIndex > 0) {

            logoIndex--;
            setTimeout(animateLogo, 100);

        } else {

            isDeleting = false;
            setTimeout(animateLogo, 500);

        }
    }

    animateLogo();

});


/* =================================
   PROJECT IMAGE SLIDERS
================================= */

document.querySelectorAll(".project-gallery").forEach(gallery => {

    const slider = gallery.querySelector(".project-slider");
    const images = slider.querySelectorAll("img");

    const prevBtn = gallery.querySelector(".prev-btn");
    const nextBtn = gallery.querySelector(".next-btn");
    const dotsContainer = gallery.querySelector(".slider-dots");

    let currentIndex = 0;

    // Create indicator dots
    images.forEach((image, index) => {

        const dot = document.createElement("button");

        dot.classList.add("slider-dot");

        dot.setAttribute("aria-label", `Show image ${index + 1}`);

        if (index === 0) {
            dot.classList.add("active");
        }

        dot.addEventListener("click", () => {
            currentIndex = index;
            updateSlider();
        });

        dotsContainer.appendChild(dot);

    });

    const dots = dotsContainer.querySelectorAll(".slider-dot");

    // Update slider position
    function updateSlider() {

        slider.style.transform = `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });

    }

    // Next image
    nextBtn.addEventListener("click", () => {

        currentIndex = (currentIndex + 1) % images.length;

        updateSlider();

    });

    // Previous image
    prevBtn.addEventListener("click", () => {

        currentIndex =
            (currentIndex - 1 + images.length) % images.length;

        updateSlider();

    });

});
