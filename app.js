"use strict";

document.documentElement.classList.remove("static");
const pages = Array.from(document.querySelectorAll("[data-lang]"));
const compact = window.matchMedia("(max-width: 59rem)");
const printState = new Map();

function closeMenu(page) {
  page.querySelector(".menu").setAttribute("aria-expanded", "false");
}

function activateLanguage() {
  const id = location.hash.slice(1);
  const lang = id.startsWith("en-") || (!id.startsWith("es-") && new URLSearchParams(location.search).get("lang") === "en") ? "en" : "es";
  for (const page of pages) {
    closeMenu(page);
    page.hidden = page.dataset.lang !== lang;
  }
  document.documentElement.lang = lang;
  document.title = "Adrián Sanchis · " + (lang === "en" ? "API design & integrations" : "Diseño de APIs e integraciones");
  const target = document.getElementById(id);
  if (!target || target.closest(".lang[hidden]")) return;
  if (target.matches("details")) target.open = true;
  requestAnimationFrame(() => target.scrollIntoView());
}

for (const page of pages) {
  const menu = page.querySelector(".menu");
  const nav = page.querySelector("nav");
  const filters = page.querySelector(".filters");
  const switcher = page.querySelector("[data-switch]");
  const print = page.querySelector(".print");
  menu.hidden = filters.hidden = print.hidden = false;
  print.addEventListener("click", () => window.print());
  menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", String(menu.getAttribute("aria-expanded") !== "true"));
  });
  compact.addEventListener("change", () => closeMenu(page));
  page.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      closeMenu(page);
      menu.focus();
    }
  });
  const mast = page.querySelector(".mast");
  page.addEventListener("focusin", (event) => {
    if (!mast.contains(event.target)) closeMenu(page);
  });
  page.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) closeMenu(page);
  });

  // Preserve the current section, including when visitors scrolled without using the menu.
  const sections = Array.from(page.querySelectorAll("main > section[id]"));
  function updateNavigation() {
    if (page.hidden) return;
    const current = sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight * .35).at(-1);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const id = (atBottom ? sections.at(-1) : current)?.id || page.dataset.lang + "-start";
    for (const link of nav.querySelectorAll("a")) {
      if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    const urlTarget = document.getElementById(location.hash.slice(1));
    const anchor = urlTarget?.matches("details[open]") && Math.abs(urlTarget.getBoundingClientRect().top - mast.offsetHeight) < 40 ? urlTarget.id : id;
    switcher.hash = "#" + switcher.dataset.switch + anchor.slice(2);
  }
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  switcher.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    updateNavigation();
    history.replaceState(null, "", switcher.hash);
    activateLanguage();
    document.querySelector(".lang:not([hidden]) [data-switch]").focus({ preventScroll: true });
  });

  for (const button of filters.querySelectorAll("button")) {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      for (const peer of filters.querySelectorAll("button")) {
        peer.setAttribute("aria-pressed", String(peer === button));
      }
      for (const card of page.querySelectorAll(".card")) {
        card.hidden = category !== "show" && card.dataset.category !== category;
      }
    });
  }
}
activateLanguage();
window.addEventListener("hashchange", activateLanguage);
window.addEventListener("beforeprint", () => {
  for (const role of document.querySelectorAll(".role")) {
    if (!printState.has(role)) printState.set(role, role.open);
    role.open = true;
  }
});
window.addEventListener("afterprint", () => {
  for (const [role, open] of printState) role.open = open;
  printState.clear();
});
