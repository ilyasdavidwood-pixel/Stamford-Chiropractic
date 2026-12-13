"use strict";

document.documentElement.classList.add("js");

// Local HTML links already point to the new pages.
const USE_LOCAL_PAGES = true;
if (USE_LOCAL_PAGES) {
    document.querySelectorAll("a[data-page]").forEach(link => {
        link.href = link.dataset.page;
    });
}

// Use local authentic images first, then their original URLs.
document.querySelectorAll("img[data-fallback]").forEach(img => {
    function onError() {
        if (!img.dataset.triedFallback) {
            img.dataset.triedFallback = "true";
            img.src = img.dataset.fallback;
        } else {
            img.hidden = true;
            img.closest(".brand")?.classList.add("asset-failed");
        }
    }
    img.addEventListener("error", onError);
    if (img.complete && !img.naturalWidth) onError();
});

// Responsive navigation.
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
if (menu && nav) {
    function setMenu(open, restoreFocus = false) {
        nav.classList.toggle("open", open);
        menu.setAttribute("aria-expanded", String(open));
        if (restoreFocus) menu.focus();
    }
    menu.addEventListener("click", () => {
        setMenu(menu.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", event => {
        if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            setMenu(false, true);
        }
    });
    document.addEventListener("click", event => {
        if (nav.classList.contains("open") &&
            !nav.contains(event.target) && !menu.contains(event.target)) {
            setMenu(false);
        }
    });
    matchMedia("(min-width: 931px)").addEventListener("change", event => {
        if (event.matches) setMenu(false);
    });
}

// Gentle scroll reveals, respecting reduced-motion preferences.
if ("IntersectionObserver" in window &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const items = document.querySelectorAll(
        ".section-label,.intro-grid,.principles,.conditions-grid," +
        ".portrait-grid,.experience-links,.visit-grid"
    );
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("shown");
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px 30px 0px", threshold: 0 });
    document.documentElement.classList.add("reveal-ready");
    items.forEach(el => {
        if (el.getBoundingClientRect().top <= innerHeight + 20) return;
        el.setAttribute("data-reveal", "");
        observer.observe(el);
        el.addEventListener("focusin", () => {
            el.classList.add("shown");
            observer.unobserve(el);
        });
    });
}

// FAQ uses native <details>, so it also works without JavaScript.

// ========================================
// PREMIUM SVG ARROWS — ALL DEVICES
// ========================================

(() => {

    const arrows = {
        "↗": "M6 18L18 6M7 6H18V17",
        "→": "M4 12H20M14 6L20 12L14 18",
        "←": "M20 12H4M10 6L4 12L10 18",
        "↓": "M12 4V20M6 14L12 20L18 14",
        "↑": "M12 20V4M6 10L12 4L18 10"
    };

    function createArrow(symbol) {

        const svg = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", "1em");
        svg.setAttribute("height", "1em");
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        svg.setAttribute("stroke-width", "1.5");
        svg.setAttribute("stroke-linecap", "round");
        svg.setAttribute("stroke-linejoin", "round");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");

        svg.style.display = "inline-block";
        svg.style.verticalAlign = "-0.125em";
        svg.style.flexShrink = "0";

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        path.setAttribute("d", arrows[symbol]);

        svg.appendChild(path);

        return svg;
    }

    // Replace standalone decorative arrows.

    document.querySelectorAll("span").forEach(span => {

        const symbol = span.textContent
            .trim()
            .replace(/\uFE0F|\uFE0E/g, "");

        if (arrows[symbol] && !span.children.length) {
            span.replaceChildren(createArrow(symbol));
        }

    });

    // Replace arrows within link text,
    // including the footer's Back to top link.

    document.querySelectorAll("a").forEach(link => {

        Array.from(link.childNodes).forEach(node => {

            if (node.nodeType !== Node.TEXT_NODE) return;

            const content = node.textContent;

            if (!/[↗→←↓↑]/.test(content)) return;

            const fragment = document.createDocumentFragment();

            content
                .replace(/\uFE0F|\uFE0E/g, "")
                .split(/([↗→←↓↑])/)
                .forEach(part => {

                    fragment.appendChild(
                        arrows[part]
                            ? createArrow(part)
                            : document.createTextNode(part)
                    );

                });

            node.replaceWith(fragment);

        });

    });

})();

