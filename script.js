/**
 * Landing Page - TẠO LANDING PAGE TRONG TẦM TAY
 * JavaScript - Smooth Scroll & Interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========== SMOOTH SCROLL CTA ==========
    const ctaButton = document.getElementById('cta-scroll');
    const introSection = document.getElementById('intro');

    if (ctaButton && introSection) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            introSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }

    // ========== SCROLL REVEAL ANIMATION ==========
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for scroll reveal
    const revealElements = document.querySelectorAll(
        '.intro__card, .content__block, .speaker-card, .contact__wrapper'
    );

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add visible class styles
    const style = document.createElement('style');
    style.textContent = `
        .is-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // ========== NAVBAR SCROLL EFFECT (Optional) ==========
    // Can be enabled if navbar is added later
    
    console.log('Landing page scripts loaded successfully.');
});
