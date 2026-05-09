/* ==========================================================================
   Ultra-Premium 3D Dental Clinic - Vanilla JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Page Transition Load --- */
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 100);

    /* --- Page Transition Exit --- */
    const transitionLinks = document.querySelectorAll('.service-link, .nav-logo');
    transitionLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#')) {
                e.preventDefault();
                document.body.classList.remove('page-loaded');
                document.body.classList.add('page-transitioning');
                setTimeout(() => {
                    window.location.href = href;
                }, 600);
            }
        });
    });

    /* --- 1. Custom Cursor Glow --- */
    const cursorGlow = document.querySelector('.cursor-glow');
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Smooth cursor follow
        requestAnimationFrame(() => {
            cursorGlow.style.left = `${mouseX}px`;
            cursorGlow.style.top = `${mouseY}px`;
        });
    });

    // Expand cursor on interactive elements
    const interactives = document.querySelectorAll('a, button, .tilt-card');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)');
        el.addEventListener('mouseleave', () => cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)');
    });

    /* --- 2. Navbar Scroll State --- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- 3. Mobile Menu Toggle --- */
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        // Simple animation for hamburger
        const spans = mobileToggle.querySelectorAll('span');
        if(mobileMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    /* --- 4. Magnetic Buttons --- */
    const magneticElements = document.querySelectorAll('.magnetic');
    
    magneticElements.forEach(elem => {
        elem.addEventListener('mousemove', (e) => {
            const rect = elem.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            elem.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        elem.addEventListener('mouseleave', () => {
            elem.style.transform = 'translate(0px, 0px)';
        });
    });

    /* --- 5. Scroll Reveal with Intersection Observer --- */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-left, .reveal-right');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- 6. Vanilla JS 3D Tilt Effect --- */
    const tiltElements = document.querySelectorAll('.tilt-card, .3d-tilt-container');

    tiltElements.forEach(el => {
        const tiltTarget = el.classList.contains('3d-tilt-container') ? el.querySelector('.3d-tilt-element') : el;
        
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;
            
            tiltTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        el.addEventListener('mouseleave', () => {
            tiltTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    /* --- 7. Before/After Slider Logic --- */
    const baContainer = document.querySelector('.ba-slider-container');
    const baHandle = document.querySelector('.ba-slider-handle');
    const baBeforeImage = document.querySelector('.img-before');
    let isSliding = false;

    if (baContainer && baHandle && baBeforeImage) {
        // Initial setup
        baBeforeImage.style.clipPath = 'polygon(0 0, 50% 0, 50% 100%, 0 100%)';
        baHandle.style.left = '50%';

        const slide = (xPos) => {
            const rect = baContainer.getBoundingClientRect();
            let position = ((xPos - rect.left) / rect.width) * 100;
            
            // Limit bounds
            if (position < 0) position = 0;
            if (position > 100) position = 100;
            
            baBeforeImage.style.clipPath = `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`;
            baHandle.style.left = `${position}%`;
        };

        // Mouse Events
        baContainer.addEventListener('mousedown', () => isSliding = true);
        window.addEventListener('mouseup', () => isSliding = false);
        window.addEventListener('mousemove', (e) => {
            if (!isSliding) return;
            slide(e.clientX);
        });

        // Touch Events for Mobile
        baContainer.addEventListener('touchstart', () => isSliding = true);
        window.addEventListener('touchend', () => isSliding = false);
        window.addEventListener('touchmove', (e) => {
            if (!isSliding) return;
            slide(e.touches[0].clientX);
        });
    }
});

/* --- Global Scroll To CTA Helper --- */
window.scrollToCTA = function() {
    const cta = document.getElementById('appointment');
    if (cta) {
        cta.scrollIntoView({ behavior: 'smooth' });
    }
};
