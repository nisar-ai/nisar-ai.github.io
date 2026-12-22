/* enhance.js — progressive enhancement for the static export. No dependencies, no storage.
   Waits for React to hydrate, then only adds data-attributes, CSS variables and listeners. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const hydrated = (el) => el && Object.keys(el).some((k) => k.startsWith("__react"));

  /* Scroll reveal. Anything already on screen is left alone, so nothing flashes. */
  const seen = new WeakSet();
  const REVEAL = [
    "main > section:not([aria-labelledby=hero-title]) > div:first-child",
    "main > section:not([aria-labelledby=hero-title]) [class*='rounded-2xl'][class*='border']",
    "#education h3.mt-12",
    "#contact address",
    "main:not(:has(#hero-title)) h2",
  ].join(",");

  const show = (el) => {
    if (el.dataset.reveal !== "out") return;
    el.dataset.reveal = "in";
    const delay = parseInt(el.style.getPropertyValue("--d"), 10) || 0;
    setTimeout(() => { el.removeAttribute("data-reveal"); el.style.removeProperty("--d"); }, delay + 550);
  };

  const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    let i = 0;
    for (const e of entries) {
      // also reveal items already scrolled past (anchor jumps)
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) continue;
      e.target.style.setProperty("--d", `${Math.min(i++, 3) * 70}ms`);
      show(e.target);
      io.unobserve(e.target);
    }
  }, { rootMargin: "0px 0px -6% 0px" });

  function scanReveal() {
    if (!io || calm.matches) return;
    for (const el of $$(REVEAL)) {
      if (seen.has(el)) continue;
      seen.add(el);
      if (el.getBoundingClientRect().top < innerHeight * 0.94) continue;
      el.dataset.reveal = "out";
      io.observe(el);
    }
  }

  /* Sliding nav indicator + scroll spy */
  let list, active = null, hover = null;
  const links = () => (list ? $$("a", list) : []);

  function place() {
    if (!list) return;
    const el = hover || active;
    if (el && el.isConnected && el.offsetWidth) {
      list.style.setProperty("--x", `${el.offsetLeft}px`);
      list.style.setProperty("--w", `${el.offsetWidth}px`);
      list.style.setProperty("--o", "1");
    } else list.style.setProperty("--o", "0");
  }

  function spy() {
    // never leave something hidden once it has been scrolled past
    for (const el of $$("[data-reveal=out]")) if (el.getBoundingClientRect().bottom < 0) show(el);
    let id = null;
    for (const s of $$("main > section[id]")) {
      if (s.getBoundingClientRect().top <= innerHeight * 0.35) id = s.id;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && $("#contact")) id = "contact";
    const next = links().find((a) => a.getAttribute("href") === `/#${id}`) || null;
    if (next !== active) {
      active?.removeAttribute("data-active");
      active?.removeAttribute("aria-current");
      next?.setAttribute("data-active", "");
      next?.setAttribute("aria-current", "location");
      active = next;
    }
    place();
  }

  function scanNav() {
    const ul = $("header nav ul");
    if (!ul || ul === list) return;
    list = ul; active = hover = null;
    const over = (e) => { hover = e.target.closest("a"); place(); };
    const out = () => { hover = null; place(); };
    ul.addEventListener("pointerover", over);
    ul.addEventListener("focusin", over);
    ul.addEventListener("pointerleave", out);
    ul.addEventListener("focusout", out);
  }

  let frame = 0;
  const schedule = () => { frame ||= requestAnimationFrame(() => { frame = 0; spy(); }); };

  function start() {
    scanNav(); scanReveal(); spy();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    document.fonts?.ready.then(place);

    // keyboard users: reveal whatever receives focus
    document.addEventListener("focusin", (e) => {
      for (let n = e.target.closest?.("[data-reveal=out]"); n; n = n.parentElement?.closest("[data-reveal=out]")) show(n);
    });

    /* pointer spotlight on project cards */
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || calm.matches) return;
      const card = e.target.closest?.("#projects [class*='group'][class*='rounded-2xl']");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });

    /* client-side navigation replaces the page content: enhance the new nodes */
    let pending = 0;
    new MutationObserver(() => {
      pending ||= requestAnimationFrame(() => { pending = 0; scanNav(); scanReveal(); spy(); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* Touch nothing until React has claimed the server HTML. */
  let tries = 0;
  (function wait() {
    if (hydrated($("header button")) && hydrated($("main > *"))) return requestAnimationFrame(start);
    if (++tries < 200) setTimeout(wait, 50);
  })();
})();
