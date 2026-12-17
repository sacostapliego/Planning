// ── Last page · Summary ──────────────────────────────────────
//  Lists every page that has an `event` (dinner.js, skating.js, …).
(() => {
  const DATE_LINE = "Friday, December 18";
  const CALENDAR_FILE = "invite.ics"; // iPhone opens it with "Add All" to Calendar

  const { esc } = Pages;

  Pages.add({
    id: "summary",
    label: "Summary",
    theme: "light",
    chrome: "#fbfbfd", // colour of Safari's top/bottom bars on this page
    render: () => {
      const events = Pages.list.filter((p) => p.event).map((p) => p.event);
      return `
        <div class="panel-inner">
          <p class="eyebrow reveal">${esc(DATE_LINE)}</p>
          <h2 class="reveal">The plan</h2>
          <ol class="timeline reveal">
            ${events.map((e) => `
              <li>
                <div class="t">${esc(e.time)}</div>
                <div>
                  <strong>${esc(e.title)}</strong>
                  <span>${esc(e.place)}</span>
                  <a href="${e.maps}">Directions</a>
                </div>
              </li>`).join("")}
          </ol>
          <div class="actions reveal">
            <a class="pill primary" href="${esc(CALENDAR_FILE)}">Add to Calendar</a>
          </div>
          <button class="text-btn reveal" type="button">Play from the start</button>
        </div>`;
    },
    mount: (section) => {
      section.querySelector(".text-btn").addEventListener("click", () => Pages.restart());
    },
  });
})();
