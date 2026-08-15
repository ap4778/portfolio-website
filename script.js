/* ============================================
    MODERN PORTFOLIO - JAVASCRIPT
    ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initThemeToggle();
    initSmoothScroll();
    initScrollSpy();
    initScrollReveal();
    initCustomCursor();
    initHeroTilt();
});

/* -------------------------------------------------------------------------- */
/* Navbar Scroll State
/* -------------------------------------------------------------------------- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const updateNav = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 24);
    };

    updateNav();
    window.addEventListener('scroll', updateNav);
}

/* -------------------------------------------------------------------------- */
/* Mobile Navigation
/* -------------------------------------------------------------------------- */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
            navMenu.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) {
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
            if (navMenu) {
                navMenu.classList.remove('active');
                navMenu.setAttribute('aria-hidden', 'true');
            }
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
/* Custom Cursor
/* -------------------------------------------------------------------------- */
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');
    if (!cursor || !cursorRing) return;

    document.addEventListener('mousemove', (event) => {
        const { clientX, clientY } = event;
        cursor.style.left = `${clientX}px`;
        cursor.style.top = `${clientY}px`;
        cursorRing.style.left = `${clientX}px`;
        cursorRing.style.top = `${clientY}px`;
    });

    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
        cursorRing.style.transform = 'translate(-50%, -50%) scale(0.9)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
    });
}

/* -------------------------------------------------------------------------- */
/* Hero Card Tilt
/* -------------------------------------------------------------------------- */
function initHeroTilt() {
    const heroCard = document.getElementById('heroCard');
    if (!heroCard) return;

    const resetTilt = () => {
        heroCard.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    };

    heroCard.addEventListener('mousemove', (event) => {
        const rect = heroCard.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        heroCard.style.transform = `perspective(1200px) rotateY(${x * 18}deg) rotateX(${ -y * 18 }deg)`;
    });

    heroCard.addEventListener('mouseleave', resetTilt);
}

/* -------------------------------------------------------------------------- */
/* Dark Mode Toggle
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
    };

    // Track if user manually changed theme. If so, do not auto-switch on scroll.
    const userChangedKey = 'theme_user_changed';
    let userChanged = localStorage.getItem(userChangedKey) === '1';

    // Always default to dark theme because we have a dark background image
    setTheme('dark');

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'white' : 'dark';
        setTheme(nextTheme);
        userChanged = true;
        localStorage.setItem(userChangedKey, '1');
    });

    // Auto-switch theme removed to keep text visible against the beautiful dark background.
}

/* -------------------------------------------------------------------------- */
/* Scroll Reveal Animations
/* -------------------------------------------------------------------------- */
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}



