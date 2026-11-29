# بيت الفول — موقع مطعم فول وطعمية بمنيو إلكتروني (تجريبي)

A website with an e-menu for a **fictional** Egyptian ful and ta'amia restaurant, in Arabic (RTL), built from a public Nafezly brief. **Demo only. Not client work.**

Live demo: https://beit-elful-site.pages.dev/

## How to open it

No build step, no framework. Open `index.html` in any browser, or serve the folder with any static server. Pages: `index.html` (home), `menu.html` (e-menu), `about.html`, `contact.html`.

## What's inside

- `index.html`: home with hero, most-ordered items, story teaser and opening hours
- `menu.html`: e-menu for ful, ta'amia, sandwiches, meals and drinks, with a section filter; every item has drawn art and a WhatsApp order link
- `about.html`: the restaurant's story
- `contact.html`: dummy address, phone, hours, WhatsApp and a map card
- `styles.css`: warm palette, RTL layout, responsive (checked at desktop width and 390px mobile)
- `data.js`: all copy, menu items and prices in one place (EGP)
- `script.js`: renders the menu and filters, injects the shared header and footer

## What's mocked

- Food only: no shisha, no alcohol, no pork, no music section anywhere.
- Item art is drawn inline SVG (bowls, ta'amia, sandwiches). No photos, no people.
- Order buttons point to the placeholder `wa.me/000000000000`.
- Contact details are dummy values.
- The map is a styled card with a placeholder link, no embedded third-party iframe.
- No accounts, no analytics, no tracking, no real checkout.

## Hosting

Static files on Cloudflare Pages.
