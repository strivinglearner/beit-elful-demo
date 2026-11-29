# بيت الفول — موقع كافيه بمنيو إلكتروني (تجريبي)

A cafe website with an e-menu for a **fictional** cafe, built from a public
Nafezly brief. **Not client work.**

## How to open it

No build step, no framework. Open `index.html` in any browser (double-click
it, or serve the folder with any static server). Pages: `index.html` (home),
`menu.html` (e-menu), `about.html`, `contact.html`.

## What's inside

- `index.html` — home: hero, most-ordered items, story teaser, hours
- `menu.html` — e-menu: coffee, juices and desserts, with a working section
  filter; every item has drawn art and a WhatsApp order link
- `about.html` — the cafe's story and four values
- `contact.html` — dummy address, phone, hours, WhatsApp, Facebook and
  Instagram links, map card
- `styles.css` — warm coffee palette, responsive at 1366px and 390px
- `data.js` — **all copy, menu items and prices in one place**
- `script.js` — renders the menu and filters, injects the shared header/footer

## What's mocked

- Coffee, juices and desserts only. No shisha, no alcohol, and no music
  section anywhere.
- Item art is drawn inline SVG (coffee cup, juice glass, dessert slice) — no
  photos, no people.
- Order buttons point to the placeholder `wa.me/000000000000`.
- Contact details are dummy: phone `0100 000 0000`, email `hello@example.com`,
  made-up street address, placeholder social links.
- The map is a styled card with an "open in Google Maps" placeholder link — no
  embedded third-party iframe.
- No accounts, no analytics, no tracking, no real checkout.
