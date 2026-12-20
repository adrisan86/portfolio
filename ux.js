(() => {
  "use strict";
  const pages = [...document.querySelectorAll(".lang[data-lang]")];
  const icons = {
    next: "M9 5l7 7-7 7",
    close: "M6 6l12 12M6 18 18 6"
  };
  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("d", icons[name]);
    svg.append(path);
    return svg;
  }
  function el(tag, cls, text = "") {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  }

  function setupContact(page, es) {
    const email = page.querySelector('a[href^="mailto:"]');
    const linkedin = page.querySelector('a[href*="linkedin.com/in/"]');
    if (!email && !linkedin) return;

    const dialog = el("dialog", "ux-dialog");
    dialog.id = page.dataset.lang + "-write";
    dialog.setAttribute("closedby", "any");
    const title = el("h2", "ux-title", es ? "Hablemos de tu proyecto" : "Let’s discuss your project");
    title.id = dialog.id + "-title";
    dialog.setAttribute("aria-labelledby", title.id);
    const close = el("button", "ux-close");
    close.setAttribute("aria-label", es ? "Cerrar" : "Close");
    close.append(icon("close"));
    close.addEventListener("click", () => dialog.close());
    dialog.append(close, title, el("p", "ux-note", es
      ? "Cuéntame qué proceso manual, integración API o desarrollo a medida quieres resolver."
      : "Tell me which manual workflow, API integration or custom build you want to solve."));
    if (email) {
      const link = el("a", "ux-channel ux-email", es ? "Escríbeme un correo" : "Send me an email");
      const address = new URL(email.href);
      if (!address.searchParams.has("subject")) {
        address.searchParams.set("subject", es ? "Contacto desde tu portfolio" : "Getting in touch through your portfolio");
      }
      if (!address.searchParams.has("body")) {
        address.searchParams.set("body", es
          ? "Hola, Adrián.\n\nHe visto tu currículum en tu web y me gustaría hablar contigo sobre "
          : "Hi Adrián,\n\nI saw your CV on your website and would love to talk to you about ");
      }
      // Mail clients do not all decode form-style plus signs as spaces.
      link.href = address.href.replace(/\+/g, (s, i) => i > address.href.indexOf("?") ? "%20" : s);
      link.append(icon("next"));
      dialog.append(link);
    }
    if (linkedin) {
      const link = el("a", "ux-channel", "LinkedIn");
      link.href = linkedin.href;
      link.append(icon("next"));
      dialog.append(link);
    }
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    page.append(dialog);
    if (!dialog.showModal) return;
    for (const trigger of page.querySelectorAll(".bar .contact-link, [data-contact]")) {
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.setAttribute("aria-controls", dialog.id);
      trigger.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.showModal();
      });
    }
  }

  const filters = [];
  function setupFilters(page, es) {
    const group = page.querySelector(".filters");
    if (!group) return;
    group.querySelector('[data-filter="show"]')?.remove();
    const buttons = [...group.querySelectorAll("button[data-filter]")];
    const cards = [...page.querySelectorAll(".card[data-category]")];
    const note = el("p", "ux-filter-note");
    note.setAttribute("role", "status");
    group.after(note);
    group.hidden = false;
    function apply(key) {
      for (const btn of buttons) btn.setAttribute("aria-pressed", String(btn.dataset.filter === key));
      for (const card of cards) card.hidden = Boolean(key && card.dataset.category !== key);
      const count = cards.filter(c => !c.hidden).length;
      note.textContent = es
        ? count + " proyectos" + (key ? " · Pulsa de nuevo para verlos todos" : "")
        : count + " projects" + (key ? " · Select again to show all" : "");
    }
    apply(null);
    filters.push(apply);
    buttons.forEach(btn => btn.addEventListener("click", () => {
      const key = btn.getAttribute("aria-pressed") === "true" ? null : btn.dataset.filter;
      filters.forEach(render => render(key));
    }));
  }

  const bars = pages.map(page => {
    const es = page.dataset.lang === "es";
    const mast = page.querySelector(".mast");
    const progress = el("div", "ux-progress");
    progress.setAttribute("aria-hidden", "true");
    mast.append(progress);
    const top = page.querySelector(".footer .ux-up");
    top.href = "#" + page.dataset.lang + "-start";
    setupContact(page, es);
    setupFilters(page, es);
    return { page, progress };
  });

  function updateProgress() {
    const range = document.documentElement.scrollHeight - innerHeight;
    const percent = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
    for (const { page, progress } of bars) {
      if (!page.hidden) progress.style.transform = "scaleX(" + percent + ")";
    }
  }
  addEventListener("scroll", updateProgress, { passive: true });
  addEventListener("resize", updateProgress);
  if ("ResizeObserver" in window) new ResizeObserver(updateProgress).observe(document.body);
  updateProgress();
})();
