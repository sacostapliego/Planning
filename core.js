// ─────────────────────────────────────────────────────────────
//  Shared helpers + the page registry.
//  Each file in /pages calls Pages.add({...}) once. Pages show up
//  in the order their <script> tags appear in index.html.
//
//  A page looks like:
//    {
//      id:     "dinner",            // becomes the <section> id
//      label:  "Dinner",            // used by the page dots for screen readers
//      theme:  "dark" | "light",    // colour of the dots while this page is showing
//      event:  { ... },             // optional: listed on the summary page
//      render: () => "<html>",      // the page's markup
//      mount:  (section) => {},     // optional: wire up buttons after render
//      onEnter:(section) => {},     // optional: runs each time the page is swiped to
//      onReset:(section) => {},     // optional: runs on "Play from the start"
//    }
// ─────────────────────────────────────────────────────────────
window.Pages = {
  list: [],
  add(page) { this.list.push(page); },

  esc: (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]),

  mapsUrl: (place, address) =>
    `https://maps.apple.com/?q=${encodeURIComponent(place)}&address=${encodeURIComponent(address)}`,

  // Filled in by app.js once the deck exists.
  goTo: () => {},
  restart: () => {},
};
