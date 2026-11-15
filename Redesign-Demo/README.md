# Redesign demo

Nothing here is linked from the live site. Open the files directly, or serve the repo and visit `/Redesign-Demo/`.

| Page | File |
|---|---|
| New homepage | `index.html` (single file: HTML + CSS + JS, no build step) |
| New Crossover page | moved to `/New Year's Page/index.html` (now linked from the live homepage) |

## Homepage

Same content and links as `/Index.html`, restyled. The four Crossover link ideas are all built in; the
small **Crossover link ideas** panel (bottom left, demo only) switches each one on and off:

1. **Ribbon** across the very top with a live countdown
2. **Nav pill** in the menu
3. **Spotlight** section under the hero
4. **Floating bubble** that follows the visitor

To keep one idea for real, delete the others' markup (each is marked with an `IDEA n` comment) and the
`<details class="demo">` panel.

Before going live: change `../Index.html`, `../Gallery-Navigation.html` and `crossover/index.html`
to the real site paths, and move the five photos it borrows from `crossover/assets/media/` to the CDN.

## Crossover page

Moved out of this folder to `/New Year's Page/` (`index.html`, `assets/css`, `assets/js`). Its photos live in
`/New Year's Page/KP2 Birmingham Crossover (demo)/assets/media/`. Sign-up buttons open TicketSource.
