// ─────────────────────────────────────────────────────────────
//  Builds the swipe deck from the pages in /pages and handles
//  swiping, page dots, "seen it already" and restart.
//  Page content lives in /pages; you shouldn't need to edit this.
// ─────────────────────────────────────────────────────────────
(() => {
  const SEEN_KEY = "friday-seen-all";
  const { esc } = Pages;
  const $ = (sel, root = document) => root.querySelector(sel);

  const store = {
    get: () => { try { return localStorage.getItem(SEEN_KEY) === "1"; } catch { return false; } },
    set: () => { try { localStorage.setItem(SEEN_KEY, "1"); } catch {} },
    clear: () => { try { localStorage.removeItem(SEEN_KEY); } catch {} },
  };

  // ── Build one <section> per page ───────────────────────────
  const deck = $("#deck");
  const pages = Pages.list;
  const panels = pages.map((page) => {
    const s = document.createElement("section");
    s.className = "panel";
    s.id = page.id;
    s.setAttribute("aria-label", page.label);
    s.innerHTML = page.render();
    deck.append(s);
    return s;
  });
  pages.forEach((page, i) => page.mount?.(panels[i]));
  panels.forEach((p) => p.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--i", i)));

  // ── Dots ───────────────────────────────────────────────────
  const dots = $("#dots");
  dots.innerHTML = pages
    .map((p, i) => `<button type="button" aria-label="${esc(p.label)}" data-i="${i}"></button>`)
    .join("");

  let current = 0;
  const goTo = (i, smooth = true) => {
    const target = panels[Math.max(0, Math.min(panels.length - 1, i))];
    deck.scrollTo({ left: target.offsetLeft, behavior: smooth ? "smooth" : "auto" });
  };
  const updateDots = () => {
    [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === current ? "true" : "false"));
    document.body.dataset.theme = pages[current].theme || "light";
    setChrome(pages[current].chrome);
  };

  // iOS Safari tints its top/bottom bars from the page background and
  // the theme-color tag, so keep both in step with the current page.
  const themeMeta = $('meta[name="theme-color"]');
  const setChrome = (color) => {
    if (!color) return;
    document.documentElement.style.backgroundColor = color;
    document.body.style.backgroundColor = color;
    themeMeta?.setAttribute("content", color);
  };

  dots.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (b) goTo(+b.dataset.i);
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowRight") goTo(current + 1);
    if (ev.key === "ArrowLeft") goTo(current - 1);
  });

  // ── Which page is showing ──────────────────────────────────
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      current = panels.indexOf(en.target);
      en.target.classList.add("in-view");
      updateDots();
      pages[current].onEnter?.(en.target);
      if (current === panels.length - 1) store.set();
    }),
    { root: deck, threshold: 0.6 }
  );

  // ── Start position: ?reset clears, #summary or a past visit skips ahead
  const params = new URLSearchParams(location.search);
  if (params.has("reset")) {
    store.clear();
    history.replaceState(null, "", location.pathname);
  }
  const startAtEnd = location.hash === "#summary" || store.get();

  requestAnimationFrame(() => {
    if (startAtEnd) goTo(panels.length - 1, false);
    panels.forEach((p) => io.observe(p));
    setTimeout(() => document.body.classList.remove("booting"), 60);
  });

  // ── Hooks the pages can call ───────────────────────────────
  Pages.goTo = goTo;
  Pages.restart = () => {
    store.clear();
    if (location.hash) history.replaceState(null, "", location.pathname);
    deck.style.opacity = "0";
    setTimeout(() => {
      panels.forEach((p, i) => {
        p.classList.remove("in-view");
        pages[i].onReset?.(p);
      });
      goTo(0, false);
      deck.style.opacity = "";
    }, 600);
  };
})();
