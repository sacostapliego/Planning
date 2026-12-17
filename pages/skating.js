// ── Page 4 · Ice skating at The Roof ─────────────────────────
//  Photo background (set in skating.css) + liquid-glass card.
//  If you change the time/place, also update invite.ics.
(() => {
  const SKATING = {
    title: "The Roof at Ponce City Market",
    what: "Ice Skating",
    time: "After dinner",
    address: "675 Ponce De Leon Ave NE, Atlanta, GA 30308",
    info: "https://poncecityroof.com/holidays-2026",
  };

  const { esc, mapsUrl } = Pages;
  const maps = mapsUrl(SKATING.title, SKATING.address);

  Pages.add({
    id: "skating",
    label: "Ice skating",
    theme: "dark",
    chrome: "#0b1330", // colour of Safari's top/bottom bars on this page
    // Used by the summary page.
    event: { title: SKATING.what, place: SKATING.title, time: SKATING.time, maps },
    render: () => `
      <div class="glass-card reveal">
        <h2>${esc(SKATING.title)}</h2>
        <p class="sub">${esc(SKATING.what)}</p>
        <dl class="glass-details">
          <div><dt>When</dt><dd>${esc(SKATING.time)}</dd></div>
          <div><dt>Where</dt><dd>${esc(SKATING.address)}</dd></div>
        </dl>
        <div class="actions">
          <a class="pill glass-pill primary" href="${maps}">Open in Maps</a>
          <a class="pill glass-pill" href="${esc(SKATING.info)}" target="_blank" rel="noopener">More info</a>
        </div>
      </div>`,
  });
})();
