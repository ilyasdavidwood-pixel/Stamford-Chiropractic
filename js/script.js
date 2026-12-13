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
