# بيت الفول — موقع مطعم فول وطعمية بمنيو إلكتروني (تجريبي)

A website with an e-menu for a **fictional** Egyptian ful and ta'amia restaurant, in Arabic (RTL), built as a demo project. **Demo only. Not client work.**

Live demo: https://beit-elful-site.pages.dev/

## How to open it

No build step, no framework. Open `index.html` in any browser, or serve the folder with any static server. Pages: `index.html` (home), `menu.html` (e-menu), `about.html`, `contact.html`.

## What's inside

- `index.html`: home with hero, most-ordered items, a live WhatsApp message preview, offers and sample reviews
- `menu.html`: 17 items with a section filter, quantity steppers and photos
- `about.html`: the restaurant's story and values
- `contact.html`: dummy address, hours, delivery zone card and WhatsApp button
- `styles.css`: warm palette, RTL layout, Reem Kufi headings with Cairo body, responsive (desktop and 390px mobile)
- `data.js`: all copy, menu items and prices in one place (EGP) and the WhatsApp number
- `script.js`: renders the pages, keeps the order tray in localStorage and builds one prefilled WhatsApp message

## What's mocked

- Food only: no shisha, no alcohol, no pork, no music section anywhere.
- Photos are AI-generated food images. No people.
- All prices, the address, phone, hours and the delivery rules are placeholders.
- The order button points to the placeholder `wa.me/000000000000` (set in `data.js`).
- Reviews are marked "sample".
- No accounts, no analytics, no tracking, no real checkout.

## Hosting

Static files on Cloudflare Pages.
