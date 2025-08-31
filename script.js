const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Animate skills on scroll
function animateSkills() {
    const skillBars = document.querySelectorAll(".skill-fill");
    skillBars.forEach(bar => {
        const percent = bar.getAttribute("data-percent");
        const barPosition = bar.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (barPosition < screenHeight - 50 && barPosition > 0) {
            // In view → animate fill
            bar.style.width = percent;
        } else {
            // Out of view → reset to 0
            bar.style.width = "0";
        }
    });
}

window.addEventListener("scroll", animateSkills);

const scrollBtn = document.getElementById("scrollTopBtn");

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const iconToggle = document.getElementById("icon-toggle");
iconToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (iconToggle.innerHTML.includes("moon")) {
        iconToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        iconToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});


/* === Scroll Reveal Animations === */
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200
});

// Hero & Headings (from top)
ScrollReveal().reveal('.hero, .heading, .edu-container h4, .about-text h4, .projects-container h4', { origin: 'top' });

// About Image, Education, Projects Cards, Contact Form (from bottom)
ScrollReveal().reveal('.about-img, .education-container, .project-card, .contact form', { origin: 'bottom' });

// Hero Heading, About Content (from left)
ScrollReveal().reveal('.hero-text h1, .about-content, .contact-info p, .contact-info h2, .about-text p', { origin: 'left' });

// Hero Paragraph, Skills Section (from right)
ScrollReveal().reveal('.hero-text p, .skills-container, .edu-card, .social-links', { origin: 'bottom' });

// Stagger effect for project cards
ScrollReveal().reveal('.project-card', {
    origin: 'bottom',
    interval: 200  // reveals one card after another
});
