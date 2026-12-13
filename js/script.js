

'use strict';

document.documentElement.classList.add('js');

// ========================================
// FUTURE WEBSITE PAGES
// ========================================

// Change to true once all local pages exist.
const USE_LOCAL_PAGES = false;

if (USE_LOCAL_PAGES) {
    document.querySelectorAll('[data-page]').forEach(a => {
        a.href = a.dataset.page;
    });
}

// ========================================
// AUTHENTIC WEBSITE IMAGES
// ========================================

// Prefer local images, with the original
// Stamford website images as a fallback.

document.querySelectorAll('img[data-local]').forEach(img => {

    const original = img.getAttribute('src');

    const fail = () => {
        img.hidden = true;

        img.closest('.brand')
            ?.classList.add('asset-failed');
    };

    img.addEventListener('error', fail);

    if (img.complete && !img.naturalWidth) {
        fail();
    }

    const local = new Image();

    local.onload = () => {
        img.hidden = false;

        img.closest('.brand')
            ?.classList.remove('asset-failed');

        img.src = img.dataset.local;
    };

    local.onerror = () => {
        if (img.getAttribute('src') !== original) {
            img.src = original;
        }
    };

    local.src = img.dataset.local;
});

// ========================================
// RESPONSIVE MOBILE NAVIGATION
// ========================================

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');

function setMenu(open, focus = false) {

    nav.classList.toggle('open', open);

    menu.setAttribute(
        'aria-expanded',
        String(open)
    );

    if (focus) {
        menu.focus();
    }
}

// Open and close the mobile menu.

menu.addEventListener('click', () => {
    setMenu(
        menu.getAttribute('aria-expanded') !== 'true'
    );
});

// Close when a navigation link is clicked.

nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
        setMenu(false);
    }
});

// Close using the Escape key.

document.addEventListener('keydown', event => {

    if (
        event.key === 'Escape' &&
        nav.classList.contains('open')
    ) {
        setMenu(false, true);
    }
});

// Close when clicking outside the navigation.

document.addEventListener('click', event => {

    if (
        nav.classList.contains('open') &&
        !nav.contains(event.target) &&
        !menu.contains(event.target)
    ) {
        setMenu(false);
    }
});

// Reset the navigation on desktop.

matchMedia('(min-width: 931px)')
    .addEventListener('change', event => {

        if (event.matches) {
            setMenu(false);
        }
    });

// ========================================
// PREMIUM SCROLL REVEAL ANIMATIONS
// ========================================

if (
    'IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    const items = [
        ...document.querySelectorAll(
            '.section-label, ' +
            '.intro-grid, ' +
            '.principles, ' +
            '.conditions-grid, ' +
            '.portrait-grid, ' +
            '.experience-links, ' +
            '.visit-grid'
        )
    ];

    // Only animate content below the viewport.
    // Keep the initial homepage content visible.

    const below = items.filter(el => {
        return el.getBoundingClientRect().top >
            innerHeight + 20;
    });

    document.documentElement.classList.add(
        'reveal-ready'
    );

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('shown');

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0,
            rootMargin: '0px 0px 30px 0px'
        }
    );

    below.forEach(el => {

        el.setAttribute('data-reveal', '');

        observer.observe(el);

        el.addEventListener('focusin', () => {

            el.classList.add('shown');

            observer.unobserve(el);
        });
    });
}

// ========================================
// END — STAMFORD CHIROPRACTIC
// ========================================
