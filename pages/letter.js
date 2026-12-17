// ── Page 2 · Letter ──────────────────────────────────────────
//  Cream paper, thin border, cursive text.
(() => {
  const LETTER = {
    greeting: "Hi Eva,",
    paragraphs: [
      "Once again I wanted to tell you that I am so proud of you graduating.",
      "I am sorry that we have not been able to go on proper dates for months now, but I want to change.",
      "I love you.",
    ],
    signoff: "— Steven",
  };

  const { esc } = Pages;

  Pages.add({
    id: "letter",
    label: "A note",
    theme: "light",
    chrome: "#f5eedc", // colour of Safari's top/bottom bars on this page
    render: () => `
      <div class="paper-frame" aria-hidden="true"></div>
      <div class="panel-inner letter">
        <p class="greeting reveal">${esc(LETTER.greeting)}</p>
        ${LETTER.paragraphs.map((p) => `<p class="reveal">${esc(p)}</p>`).join("")}
        <p class="signoff reveal">${esc(LETTER.signoff)}</p>
      </div>`,
  });
})();
