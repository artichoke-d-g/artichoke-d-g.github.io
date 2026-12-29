// Artichoke site header — mobile menu.
//
// The site header keeps the same markup, styles and open/close behavior as the
// common Artichoke header v2 (frameworks/headerv2.js) used by Artichoke Account.
// On viewports up to 680px the desktop links are hidden and the menu button
// opens the white menu panel with a blurred backdrop.
(() => {
  "use strict";

  const MOBILE_BREAKPOINT = 680;
  const OPEN_TRANSITION_MS = 420;

  const header = document.querySelector("header.ah-header");
  const button = document.querySelector(".ah-menu-button");
  const menu = document.getElementById("ah-menu");
  const backdrop = document.getElementById("ah-backdrop");
  if (!header || !button || !menu || !backdrop) return;

  let closeTimer = null;

  function isMobileViewport() {
    return window.innerWidth <= MOBILE_BREAKPOINT;
  }

  function syncHeaderBottom() {
    const rect = header.getBoundingClientRect();
    document.documentElement.style.setProperty("--ah-header-bottom", `${Math.round(rect.bottom)}px`);
  }

  function getMenuHeight() {
    const inner = menu.querySelector(".ah-menu-inner");
    return inner ? inner.scrollHeight : 0;
  }

  function setMenuHeight(height) {
    menu.style.height = Number.isFinite(height) && height > 0 ? `calc(${height}px + 64px)` : "0px";
  }

  function openMenu() {
    if (!isMobileViewport()) return;
    window.clearTimeout(closeTimer);
    closeTimer = null;
    syncHeaderBottom();
    button.classList.add("is-open");
    button.setAttribute("aria-expanded", "true");
    button.setAttribute("aria-label", "Close");
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    backdrop.classList.add("is-open");
    setMenuHeight(getMenuHeight());
  }

  function closeMenu() {
    window.clearTimeout(closeTimer);
    closeTimer = null;
    if (!menu.classList.contains("is-open")) return;
    button.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Menu");
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    backdrop.classList.remove("is-open");
    setMenuHeight(0);
    closeTimer = window.setTimeout(() => {
      closeTimer = null;
      if (!menu.classList.contains("is-open")) menu.style.height = "0px";
    }, OPEN_TRANSITION_MS);
  }

  button.addEventListener("click", (event) => {
    event.preventDefault();
    if (!isMobileViewport()) return;
    if (menu.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  backdrop.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
  });

  window.addEventListener("resize", () => {
    syncHeaderBottom();
    if (!isMobileViewport() && menu.classList.contains("is-open")) closeMenu();
    if (menu.classList.contains("is-open")) setMenuHeight(getMenuHeight());
  }, { passive: true });

  syncHeaderBottom();
})();
