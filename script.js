/* ═══════════════════════════════════════════════════════════════════════════
   DIAL UP — Landing Page JavaScript
   FAQ accordion, scroll effects, nav behaviour
   ═══════════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Nav scroll effect ────────────────────────────────────────────────
    const nav = document.getElementById('nav');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ── FAQ accordion ────────────────────────────────────────────────────
    const faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all others
            faqItems.forEach(other => other.classList.remove('active'));

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ── Scroll reveal animations ─────────────────────────────────────────
    const revealElements = document.querySelectorAll(
        '.section__title, .section__label, .section__sub, ' +
        '.problem__card, .module-card, .bonus-card, ' +
        '.math__content, .audience__col, .pricing__card, ' +
        '.faq__item, .final__line1, .final__line2, .final__cta-text, .problem__pivot'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));

    // ── Staggered reveals for grid items ─────────────────────────────────
    const staggerGroups = [
        '.problem__card',
        '.module-card',
        '.bonus-card',
        '.faq__item'
    ];

    staggerGroups.forEach(selector => {
        const items = document.querySelectorAll(selector);
        items.forEach((item, i) => {
            item.style.transitionDelay = `${i * 0.06}s`;
        });
    });

    // ── Smooth scroll for anchor links ───────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offset = 80; // nav height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
});
