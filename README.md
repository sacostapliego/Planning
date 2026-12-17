# Friday the 18th

A small swipeable invite: fireworks welcome → letter → dinner → ice skating → summary.

## Edit
Each page is its own pair of files in **pages/**, with its text at the top of the `.js` file:

| Page | Files | Background |
|---|---|---|
| 1 · Welcome | `pages/welcome.js` / `.css` | `Imges/fireworks.mp4` (Mixkit free license) |
| 2 · Letter | `pages/letter.js` / `.css` | cream paper, set in CSS |
| 3 · Dinner | `pages/dinner.js` / `.css` | `Imges/ilgiallo.jpg` |
| 4 · Ice skating | `pages/skating.js` / `.css` | `Imges/ponce-city.jpg` |
| 5 · Summary | `pages/summary.js` / `.css` | — |

- Page order = the order of the `<script src="pages/…">` tags in **index.html**.
  To add a page, copy one of the files, give it a new `id`, and add its `<script>` and `<link>` tags.
- The glass card used by dinner and skating is styled once in **styles.css** ("Photo pages + liquid glass").
- **core.js** / **app.js** run the deck (swiping, dots, restart); normally no need to touch them.
- **invite.ics** — the calendar file. Keep times/places in sync with the page files.
  Times have no timezone on purpose, so they land at that local time on her phone.
  Commas in LOCATION must be escaped as `\,`.
  Skating is "after dinner" on the page; in the calendar it's blocked as 8–10 PM.

## Preview on your phone
    python3 -m http.server 8000
Then open `http://<your-mac's-LAN-IP>:8000` on the phone (same Wi-Fi).

## Testing helpers
- `?reset` → forgets that the summary was seen and starts from the beginning.
- `#summary` → jumps straight to the summary.
- "Play from the start" at the bottom of the summary does the same as `?reset`.

## Deploy
Push to a GitHub repo → Settings → Pages → Deploy from branch `main` / root.
