/* ============================================
   MODERN PORTFOLIO - JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScroll();
    initScrollSpy();
    initScrollReveal();
});

/* -------------------------------------------------------------------------- */
/* Mobile Navigation
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* -------------------------------------------------------------------------- */
/* Smooth Scroll
/* -------------------------------------------------------------------------- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const navHeight = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

/* -------------------------------------------------------------------------- */
/* Scroll Spy (Active Link Highlighting)
/* -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    // Add 'active' class to Home by default if at top
    if (window.scrollY < 100) {
        navLinks[0]?.classList.add('active');
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                // Remove active class from all links
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active class to corresponding link
                const activeLink = document.querySelector(`.nav-menu a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, {
        threshold: 0.3, /* Trigger when 30% of section is visible */
        rootMargin: "-70px 0px 0px 0px" /* Account for navbar */
    });

    sections.forEach(section => observer.observe(section));
}

/* -------------------------------------------------------------------------- */
/* Scroll Reveal Animations
/* -------------------------------------------------------------------------- */
function initScrollReveal() {
    const srData = [
        { selector: '.hero-content', delay: 0 },
        { selector: '.about-content', delay: 200 },
        { selector: '.project-card', delay: 100, interval: 100 },
        { selector: '.experience-card', delay: 100, interval: 100 },
        { selector: '.cert-card', delay: 100, interval: 100 },
        { selector: '.contact-content', delay: 0 }
    ];

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply observer to elements
    const elementsToReveal = document.querySelectorAll('.project-card, .experience-card, .cert-card, .about-content');
    elementsToReveal.forEach((el, index) => {
        el.style.opacity = '0'; // Initial state
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.5, 0, 0, 1)';
        observer.observe(el);
    });
}



