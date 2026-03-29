/* ============================================================
   main.js — Precision3D interactive behaviour
   ============================================================ */

/**
 * The original HTML had no JavaScript logic, only static markup.
 * This file is the right place to add interactivity as the project grows.
 *
 * Suggested additions:
 *   - Mobile nav toggle (hamburger menu)
 *   - Shopping-cart counter badge
 *   - Scroll-triggered animations (IntersectionObserver)
 *   - Search input live filtering
 *   - Bottom-nav active-state highlighting
 */

document.addEventListener("DOMContentLoaded", () => {

  /* ----- Bottom nav: highlight the active tab ----- */
  const navItems = document.querySelectorAll(".bottom-nav-item");
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navItems.forEach((n) => n.classList.remove("text-secondary"));
      item.classList.add("text-secondary");
    });
  });

  /* ----- Scroll-triggered reveal (optional, ready to use) -----
  const revealEls = document.querySelectorAll("[data-reveal]");
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("opacity-100", "translate-y-0");
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => {
    el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700");
    observer.observe(el);
  });
  */

});