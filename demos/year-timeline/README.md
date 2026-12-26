# 2026 at KP2 Birmingham (timeline demo, 26 Dec 2026)

Everything that happened in the year, month by month, each one opening its album.
Nothing on the live site points here yet.

**To look at it:** open `/demos/year-timeline/index.html` on the site, or run `python -m http.server`
in the site folder and open the same path on `http://127.0.0.1:8000`.

## What's in the folder

| File | What it is |
|---|---|
| `index.html` | The timeline page |
| `year-data.js` | The list of events. **This is the only file to edit when adding or changing an event.** Instructions are at the top |
| `homepage-section.html` | A sideways-scrolling strip of the same events, ready to paste into the homepage |
| `photos/` | One small cover per event (about 180 KB each; the album originals are 2 MB and up) |

## Connecting it to the site

1. **Move the folder** from `demos/year-timeline` to the site root as `year-2026`. The photos and event list still work after a move.
2. **Homepage strip:** paste all of `homepage-section.html` into `Index.html`, on a new line straight after the
   comment that says `/KP2 redesign` (just below "See what God is doing"). Change the two paths marked 🎨 to `/year-2026/…`.
3. **Gallery (optional):** the three album-select pages have a hidden "Timeline" tab with 2007 to 2017 filler text behind it.
   Replace that tab with a link to `/year-2026/index.html`.

You can do step 1 and 2 without 3. After changing `year-data.js`, raise the `?v=1` after its name
(in `index.html` and in the homepage strip) so phones pick up the new list.

## Check before it goes live

- **Dates shown as a month only**, because there was no firm date: January Fasting, Apostolic Visitation, June Fasting, Workers Reception.
- **May, July and August** had no special event album, so each shows one ordinary Sunday. Swap in anything that's missing.
- **Special Thanksgiving Service** has no album yet. Add its `link`, `go` and a real `photo` once the pictures are up.
- **The closing block** advertises Crossover on 31 December. Change it after New Year.
- Verses are NKJV. The heading and opening verse are placeholders and marked 🎨 in `index.html`.
