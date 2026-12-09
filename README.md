# Tidewater Music (CSIS 1280 Group Project)
Pages: index, shop, cart, lessons, contact. Plain HTML/CSS/JS, no frameworks.

## Design plan
Palette: pine #0E3B34, buoy orange #FF6B2C, sea #1B7F86, fog #E8EEEC. Fonts: Bricolage Grotesque (headings), Figtree (body).
Memorable element: animated tide waveform in the hero (pause button included). Everything else stays quiet.

## Wireframes (ASCII)
Home:   [logo nav...cart(0)] / [H1 + buttons | vinyl] / [3 cards] / [about]
Shop:   [nav] / [search | category | sort] / [card grid] 
Cart:   [nav] / [rows: name, -/+ qty, price] / [total] [empty]
Lessons:[nav] / [keyboard keys] / [text | booking form]
Contact:[nav] / [address, hours | contact form]

## DOM / JS map
main.js is shared: PRODUCTS array -> #grid (shop), localStorage cart -> #cartList/#total, .badge count,
#piano (Web Audio), form[data-validate] (required, email, phone checks).

## Roles
Design (CSS): css/style.css. Programming/deploy (JS): js/main.js + hosting. Management/content: copy, product data, wireframes, references, presentation.

## Deploy (GitHub Pages)
1. Create a repo, push this folder (index.html at the root).
2. Settings > Pages > Deploy from branch > main / root.
3. Submit the URL plus the repo link.

## References (fill in)
Fonts: Bricolage Grotesque and Figtree via Google Fonts (SIL Open Font License), https://fonts.google.com.
Instrument icons: original SVG line art drawn by our team in js/main.js. No outside images or audio.
All text written by our team. The store, address and phone number are fictional.
If you add photos/audio, list each source and license here.
