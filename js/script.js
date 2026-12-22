
/* =========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================= */

// Get the current year from the computer
const currentYear = new Date().getFullYear();

// Find the HTML element with id="current-year"
const yearElement = document.getElementById("current-year");

// Display the current year in the footer
if (yearElement) {
    yearElement.textContent = currentYear;
}


/* =========================================
   2. NAVIGATION ACTIVE LINK
========================================= */

// Get all navigation links
const navigationLinks = document.querySelectorAll(".nav-links a");

// Check which section is currently visible
window.addEventListener("scroll", function () {

    let currentSection = "";

    // Find all sections that have an ID
    const sections = document.querySelectorAll("main section[id]");

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    // Highlight the matching navigation link
    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* =========================================
   3. REVEAL SECTIONS WHILE SCROLLING
========================================= */

// Select important content cards and sections
const revealElements = document.querySelectorAll(
    ".about-content, .experience-card, .skill-card, .project-card, .education-card"
);

// Add the reveal class
revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

// Check whether an element is visible
const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            // Stop observing once the element is revealed
            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

// Observe each selected element
revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


/* =========================================
   4. CONSOLE WELCOME MESSAGE
========================================= */

console.log("Welcome to my portfolio!");
console.log("Aspiring AI / ML Developer | MCA Student");
console.log("Portfolio website loaded successfully.");


// PROFESSIONAL TYPING ANIMATION

const typingText = document.getElementById("typing-text");

if (typingText) {
    const roles = [
        "Aspiring AI/ML Developer",
        "Python Developer",
        "MCA Student",
        "AI Application Developer"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeAnimation() {
        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentRole.substring(0, characterIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && characterIndex === currentRole.length) {
            deleting = true;
            speed = 1600;
        } 
        else if (deleting && characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeAnimation, speed);
    }

    typeAnimation();
}
