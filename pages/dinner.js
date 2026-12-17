// ── Page 3 · Dinner at Il Giallo ─────────────────────────────
//  Photo background (set in dinner.css) + liquid-glass card.
//  If you change the time/place, also update invite.ics.
(() => {
  const DINNER = {
    title: "Il Giallo",
    mapsName: "Il Giallo Osteria & Bar",
    address: "5920 Roswell Rd, Suite B-118, Sandy Springs, GA 30328",
    time: "6:00 PM",
    menu: "https://ilgialloatl.com/wp-content/uploads/2026/10/IL-GIALLO-FULL-MENU-1026-1.pdf",
  };

  const { esc, mapsUrl } = Pages;
  const maps = mapsUrl(DINNER.mapsName, DINNER.address);

  Pages.add({
    id: "dinner",
    label: "Dinner",
    theme: "dark",
    chrome: "#1c1612", // colour of Safari's top/bottom bars on this page
    // Used by the summary page.
    event: { title: "Dinner", place: DINNER.title, time: DINNER.time, maps },
    render: () => `
      <div class="glass-card reveal">
        <h2>${esc(DINNER.title)}</h2>
        <p class="sub">${esc(DINNER.address)}</p>
        <dl class="glass-details">
          <div><dt>When</dt><dd>${esc(DINNER.time)}</dd></div>
        </dl>
        <div class="actions">
          <a class="pill glass-pill primary" href="${maps}">Open in Maps</a>
          <a class="pill glass-pill" href="${esc(DINNER.menu)}" target="_blank" rel="noopener">Menu</a>
        </div>
      </div>`,
  });
})();
