/* ============================================================
   Abdul Mannan – Portfolio Website | script.js
   Author : Abdul Mannan
   Version: 1.0
   ============================================================ */

'use strict';

/* ── 1. DOM READY ── */
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavbar();
    initMobileMenu();
    initTypedText();
    initScrollReveal();
    initSkillBars();
    initCounters();
    initPortfolioFilter();
    initTestimonialSlider();
    initContactForm();
    initNewsletterForm();
    initBackToTop();
    initActiveNavLink();
});

/* ── 2. THEME TOGGLE (Dark / Light) ── */
function initThemeToggle() {
    const toggle  = document.getElementById('themeToggle');
    const icon    = document.getElementById('themeIcon');
    const html    = document.documentElement;

    // Load saved theme (default = light)
    const saved = localStorage.getItem('theme') || 'light';
    applyTheme(saved);

    toggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next    = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
        localStorage.setItem('theme', next);
    });

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }
}

/* ── 3. NAVBAR SCROLL EFFECT ── */
function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
}

/* ── 4. MOBILE MENU ── */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    // Close on nav link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        }
    });
}

/* ── 5. TYPED TEXT ANIMATION ── */
function initTypedText() {
    const el    = document.getElementById('typedText');
    const words = [
        'Agentic AI Developer',
        'Frontend Developer',
        'Prompt Engineer',
        'AI Engineer'
    ];

    let wordIdx  = 0;
    let charIdx  = 0;
    let deleting = false;
    let pause    = false;

    function type() {
        const word    = words[wordIdx];
        const current = deleting
            ? word.substring(0, charIdx - 1)
            : word.substring(0, charIdx + 1);

        el.textContent = current;

        if (!deleting) {
            charIdx++;
            if (charIdx === word.length) {
                pause    = true;
                deleting = true;
                setTimeout(type, 1800); // pause at end
                return;
            }
        } else {
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                wordIdx  = (wordIdx + 1) % words.length;
            }
        }

        const speed = deleting ? 60 : 110;
        setTimeout(type, speed);
    }

    setTimeout(type, 600);
}

/* ── 6. SCROLL REVEAL (Intersection Observer) ── */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger delay based on index among siblings
                const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
                const idx      = siblings.indexOf(entry.target);
                entry.target.style.transitionDelay = `${idx * 80}ms`;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── 7. SKILL BARS ── */
function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width') + '%';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const skillsSection = document.querySelector('.skills-wrap');
    if (skillsSection) observer.observe(skillsSection);
}

/* ── 8. ANIMATED COUNTERS ── */
function initCounters() {
    const counters = document.querySelectorAll('.stat-num');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));

    function animateCounter(el) {
        const target   = parseInt(el.getAttribute('data-target'), 10);
        const duration = 1800;
        const step     = 16;
        const increment = target / (duration / step);
        let current    = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, step);
    }
}

/* ── 9. PORTFOLIO FILTER ── */
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards      = document.querySelectorAll('.portfolio-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                const show = filter === 'all' || category === filter;

                if (show) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/* ── 10. TESTIMONIAL SLIDER ── */
function initTestimonialSlider() {
    const track    = document.getElementById('sliderTrack');
    const dotsWrap = document.getElementById('sliderDots');
    const prevBtn  = document.getElementById('prevBtn');
    const nextBtn  = document.getElementById('nextBtn');

    if (!track) return;

    const cards   = track.querySelectorAll('.testi-card');
    const total   = cards.length;
    let current   = 0;
    let autoTimer = null;

    // Build dots
    cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
    });

    function goTo(idx) {
        current = (idx + total) % total;
        track.style.transform = `translateX(-${current * 100}%)`;
        dotsWrap.querySelectorAll('.dot').forEach((d, i) => {
            d.classList.toggle('active', i === current);
        });
    }

    prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
    nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    function startAuto() {
        autoTimer = setInterval(() => goTo(current + 1), 5000);
    }

    startAuto();

    // Swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend',   e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? goTo(current + 1) : goTo(current - 1);
            resetAuto();
        }
    });
}

/* ── 11. CONTACT FORM VALIDATION ── */
function initContactForm() {
    const form    = document.getElementById('contactForm');
    const success = document.getElementById('formSuccess');
    if (!form) return;

    const fields = {
        name:    { el: document.getElementById('name'),    errEl: document.getElementById('nameErr'),    rule: v => v.trim().length >= 2,             msg: 'Name must be at least 2 characters.' },
        email:   { el: document.getElementById('email'),   errEl: document.getElementById('emailErr'),   rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
        subject: { el: document.getElementById('subject'), errEl: document.getElementById('subjectErr'), rule: v => v.trim().length >= 3,             msg: 'Subject must be at least 3 characters.' },
        message: { el: document.getElementById('message'), errEl: document.getElementById('messageErr'), rule: v => v.trim().length >= 10,            msg: 'Message must be at least 10 characters.' }
    };

    // Live validation
    Object.values(fields).forEach(({ el, errEl, rule, msg }) => {
        el.addEventListener('blur', () => validateField(el, errEl, rule, msg));
        el.addEventListener('input', () => {
            if (el.classList.contains('invalid')) validateField(el, errEl, rule, msg);
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        Object.values(fields).forEach(({ el, errEl, rule, msg }) => {
            if (!validateField(el, errEl, rule, msg)) valid = false;
        });

        if (valid) {
            // Simulate send (replace with real fetch/AJAX call)
            const btn = form.querySelector('button[type="submit"]');
            btn.disabled    = true;
            btn.textContent = 'Sending...';

            setTimeout(() => {
                form.reset();
                btn.disabled    = false;
                btn.innerHTML   = 'Send Message <i class="fas fa-paper-plane"></i>';
                success.classList.add('show');

                setTimeout(() => success.classList.remove('show'), 5000);
            }, 1200);
        }
    });

    function validateField(el, errEl, rule, msg) {
        const ok = rule(el.value);
        el.classList.toggle('invalid', !ok);
        errEl.textContent = ok ? '' : msg;
        return ok;
    }
}

/* ── 12. NEWSLETTER FORM ── */
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input.value) return;

        const btn = form.querySelector('button');
        btn.innerHTML = '<i class="fas fa-check"></i>';
        btn.style.background = '#10b981';

        setTimeout(() => {
            input.value      = '';
            btn.innerHTML    = '<i class="fas fa-arrow-right"></i>';
            btn.style.background = '';
        }, 3000);
    });
}

/* ── 13. BACK TO TOP ── */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ── 14. ACTIVE NAV LINK ON SCROLL ── */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(link => {
                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') === '#' + entry.target.id
                    );
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(sec => observer.observe(sec));
}
