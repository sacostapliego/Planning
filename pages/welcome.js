// ── Page 1 · Welcome ─────────────────────────────────────────
//  Fireworks video in the background, "Friday the 18th" handwritten on top.
(() => {
  const LINES = ["Friday", "the 18th"];
  const VIDEO = "Imges/fireworks.mp4";
  const POSTER = "Imges/fireworks-poster.jpg"; // shown until the video plays (or if Low Power Mode blocks it)
  const FONT = "https://cdn.jsdelivr.net/gh/akzhy/Vara@master/fonts/Satisfy/SatisfySL.json";

  const { esc } = Pages;
  let drawn = false;

  const draw = (section) => {
    drawn = true;
    const hello = section.querySelector(".hello");
    const hint = section.querySelector(".hint");
    hello.innerHTML = "";
    hint.classList.remove("show");

    const size = Math.min(window.innerWidth * 0.16, 88);
    const perLine = 1800;
    const lines = LINES.map((text, i) => ({
      text, fontSize: size, strokeWidth: 1.6, duration: perLine, textAlign: "center", delay: i ? 120 : 0,
    }));
    const showHint = () => hint.classList.add("show");
    try {
      const v = new Vara(`#${section.id} .hello`, FONT, lines, { color: "#ffffff" });
      let done = 0;
      v.animationEnd(() => { if (++done === lines.length) setTimeout(showHint, 400); });
    } catch {
      // Library failed to load: fall back to plain text so the page still works.
      hello.innerHTML = `<h2>${LINES.map(esc).join("<br>")}</h2>`;
    }
    setTimeout(showHint, lines.length * (perLine + 200) + 1500); // safety net
  };

  Pages.add({
    id: "welcome",
    label: "Welcome",
    theme: "dark",
    chrome: "#000000", // colour of Safari's top/bottom bars on this page
    render: () => `
      <video class="bg-video" src="${VIDEO}" poster="${POSTER}"
             autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>
      <div class="bg-shade" aria-hidden="true"></div>
      <div class="hello" role="img" aria-label="${esc(LINES.join(" "))}"></div>
      <button class="hint" type="button">swipe <span aria-hidden="true">→</span></button>`,
    mount: (section) => {
      section.querySelector(".hint").addEventListener("click", () => Pages.goTo(1));
    },
    onEnter: (section) => {
      section.querySelector(".bg-video").play?.().catch(() => {});
      if (!drawn) setTimeout(() => draw(section), 400);
    },
    onReset: (section) => {
      drawn = false;
      section.querySelector(".hello").innerHTML = "";
    },
  });
})();
