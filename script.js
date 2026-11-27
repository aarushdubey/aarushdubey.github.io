/* ===================================================
   AARUSH DUBEY — PORTFOLIO
   Vanilla JavaScript — Scroll Reveal, Nav, Mobile Menu
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initHeroPhotoReveal();
    initScrollReveal();
    initNavScrollState();
    initActiveNavTracking();
    initMobileMenu();
    initSmoothScroll();
});


/* ── Hero Photo Load Transition ── */
function initHeroPhotoReveal() {
    const photo = document.querySelector('.hero__photo');
    if (!photo) return;

    const reveal = () => {
        window.requestAnimationFrame(() => photo.classList.add('is-loaded'));
    };

    if (photo.complete && photo.naturalWidth > 0) {
        reveal();
    } else {
        photo.addEventListener('load', reveal, { once: true });
        photo.addEventListener('error', reveal, { once: true });
    }
}


/* ── Scroll Reveal (IntersectionObserver) ── */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: '0px 0px -60px 0px',
        }
    );

    revealElements.forEach((el) => observer.observe(el));
}


/* ── Nav Scroll State (shadow + border on scroll) ── */
function initNavScrollState() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    let lastScrollY = 0;
    let ticking = false;

    function updateNav() {
        if (window.scrollY > 10) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateNav);
            ticking = true;
        }
    }, { passive: true });
}


/* ── Active Nav Link Tracking ── */
function initActiveNavTracking() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach((link) => {
                        link.classList.remove('nav__link--active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('nav__link--active');
                        }
                    });
                }
            });
        },
        {
            threshold: 0.2,
            rootMargin: '-64px 0px -50% 0px',
        }
    );

    sections.forEach((section) => observer.observe(section));
}


/* ── Mobile Menu ── */
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('mobileOverlay');

    if (!toggle || !navLinks || !overlay) return;

    function openMenu() {
        toggle.classList.add('nav__toggle--active');
        navLinks.classList.add('nav__links--open');
        overlay.classList.add('mobile-overlay--active');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        toggle.classList.remove('nav__toggle--active');
        navLinks.classList.remove('nav__links--open');
        overlay.classList.remove('mobile-overlay--active');
        document.body.style.overflow = '';
    }

    toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.contains('nav__links--open');
        isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
}


/* ── Smooth Scroll for anchor links ── */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}
