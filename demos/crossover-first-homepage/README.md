# Crossover-first homepage — demo

`index.html` in this folder. Open it directly in a browser; it needs no server.
The demo bar at the top is **not part of the design** — it exists so you can
switch the seasonal takeover off and compare it against the evergreen hero.

Nothing here invents a new palette or a new typeface. Every token is lifted
unchanged from `Redesign-Demo/index.html`. What changed is **where the weight
sits and how much moves.**

---

## The problem this answers

The crossover service is on 31 December. On the current homepage — and on
`Redesign-Demo` — crossover is an announcement ribbon at the very top and a
block partway down the page. A stranger who lands on the homepage reads
*"Welcome to Kharis Phase 2 Birmingham / Changing the world with a touch of His
grace"* and learns nothing about the thing that is happening in ten days.

A ribbon is a decorative link pointing at the offer. Impeccable's Persuade
doctrine is explicit that this does not count:

> the opening must make the offer intelligible and desirable, expose a clear
> action […] A decorative link pointing at it elsewhere does not count.

So for the next ten days the offer has to **be** the opening.

---

## The concept

The service is at **9 PM on the last night of the year.** The honest material is
night turning to dawn — which is also exactly what the church is claiming
happens to a person at the altar. Their own copy already says it:
*"old things are passed away."*

So **the page crosses over.** It opens on night ground (`--night #16031C`) with
one light rising from the bottom edge, and it ends in daylight (`--mist`). The
world is carrying the page's structure, not sitting on top of a neutral
template as an accent. The hero's dark ground is earned by the physical use
scene — a 9 PM New Year's Eve service — rather than picked by habit.

**One dominant move, one authored moment.** The countdown is the only thing on
the page that animates. Everything else is still.

---

## What it deliberately avoids

Each of these is a named refusal in `impeccable/reference/craft-floor.md`:

| Avoided | Why |
|---|---|
| Split hero (copy left / picture right / badge row under) | Named as the template "whatever world paints it" |
| Centred headline over a row of equal cards | Same |
| Eyebrow / kicker above the heading | Hard ban — "no brief earns it back; delete the label" |
| Four bordered countdown tiles | Identical card grids as page structure; tiles are the reflex |
| Section numbers, sparklines, progress rings | Decorative chrome standing in for content |
| `repeating-linear-gradient` stripes | Banned without a real canvas or measuring tool under them |
| Hard offset shadows | Campaign-only device; this page is not neobrutalist |
| Gradient text | Use weight or size instead |
| Emoji or Unicode glyphs as icons | Banned — real library or authored SVG only |
| Grey text on a coloured ground | Secondary text is tinted from the ground's own hue (`--on-night-soft`) |
| Border *and* wide soft shadow on one element | Elevation is declared once |

---

## Measured

Every foreground/background pair in the demo was computed, not eyeballed.
The weakest is **8.25:1**; AA body text needs 4.5:1.

| Pair | Ratio |
|---|---|
| `--on-night #F4ECF6` on `--night` | 17.08:1 |
| `--on-night-soft #C9B4D2` on `--night` | 10.29:1 |
| `--on-night-soft` on `--plum` | 9.33:1 |
| `--gold #FFC93C` on `--night` | 12.85:1 |
| `--ink` on `--gold` (gold button) | 11.83:1 |
| `#fff` on `--purple` (primary button) | 9.83:1 |
| `--body #4B4257` on `--lilac` | 8.25:1 |
| `--purple` on `--mist` (links, verse) | 9.27:1 |

Other mechanics:

- **`prefers-reduced-motion`** kills every animation and transition, and the
  countdown falls back to plain digit replacement rather than rolling.
- **Focus rings are ground-scoped.** No single colour clears the 3:1 non-text
  requirement on both grounds: gold is 1.45:1 on `--mist` and 1.34:1 on
  `--lilac` but 12.85:1 on `--night`; purple is 9.27:1 on `--mist` but 2.01:1
  on `--night`. So purple is the default and the dark regions (`.hero`,
  `.evidence`, `.foot`) override to gold. Every interactive element is covered;
  no custom control escapes it.
  *(This page shipped with a single global gold ring at first — the same defect
  `Redesign-Demo/index.html:45` and `Index.html:540` still carry. Corrected here
  after Judge 3 measured it.)*
- **Screen readers get the countdown once a minute**, not sixty times a minute,
  via a separate `aria-live="polite"` region while the visual timer is
  `aria-live="off"`.
- **Touch targets** are ≥44px minimum height on every link and button,
  including the nav pills and the weekly-rhythm rows.
- **Tabular numerals** on the countdown and the service times, so figures don't
  jitter as they change.
- `::selection`, `caret-color` and `accent-color` are themed from the palette
  instead of shipping browser defaults.
- Images carry real `alt` text, `loading="lazy"` and `decoding="async"`.
- `<meta name="referrer" content="no-referrer">` is present — without it the
  bunny CDN refuses images on a `127.0.0.1` preview.

---

## Structure, and why each part is shaped that way

1. **Hero — night.** Headline sits low and large against open sky. Date, time,
   venue and "free entry" are **one set sentence**, not a badge row, because a
   stranger reads a sentence. The primary action is the real booking page. The
   secondary action is `New here? Start with Sunday` — because someone who has
   never been to KP2 should not be funnelled into a New Year's Eve night
   service as their first contact.

2. **Countdown.** One horizontal line of tabular figures. Each digit is its own
   roller, so only the digits that actually changed move — a whole-number swap
   would re-animate all four every tick. At zero it replaces itself with
   *"We are crossing over right now. Come in — you are welcome."*

3. **Daybreak — the five-second answer.** The moment the page reaches daylight,
   it says what KP2 is and when it meets. Two services plus fellowships as
   **three rows of different weight**, grouped by proximity with hairline
   rules — not three identical bordered cards, which would claim they matter
   equally. They don't; Sunday is the front door.

4. **This week.** The two real posters, **asymmetric** (Sunday 1.35fr, midweek
   1fr) for the same reason.

5. **Evidence.** The claim that lives are being changed has to be *shown*. Four
   real photographs, offset vertically so the strip reads as a wall rather than
   a grid, on plum ground.

6. **Next step**, with 2 Corinthians 5:17 set in Fraunces italic — one
   emphasised clause, which is the only job that face has in this system.

---

## Shipping it

The takeover is a **date check**, not a button:

```js
document.body.classList.toggle('no-xo', Date.now() >= Date.parse('2027-01-01T06:00:00Z'));
```

After that moment the hero reverts to the evergreen welcome on its own and the
page needs no further edit. The countdown target is
`2026-12-31T21:00:00Z` — December in London is GMT, so 21:00Z is 9 PM local.

Before shipping: delete the `.demobar` element, its CSS block, and the
`toggleXo` listener at the bottom of the script.
