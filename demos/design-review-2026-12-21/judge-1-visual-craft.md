# JUDGE 1 — Visual craft & design language

Lens: hierarchy, typography, colour, depth, motion, composition, design specificity. Scored against `impeccable/reference/{critique-rubric,craft-floor,quieter,typeset,layout}.md` and `kp2-design/SKILL.md`. Heuristics scored 0–4; `/10 = round(total ÷ (4 × scored) × 10, 1)`.

Project root (all paths absolute): `C:\HTML Files\KP2 Birmingham website\`

---

## SCORE TABLE

| | Target | Score | Heuristic total | Specificity |
|---|---|---|---|---|
| A | Homepage `Index.html` | **4.1/10** | 13/32, 2 n/a | Three borrowed worlds; stock gradients |
| B | `Redesign-Demo/index.html` | **7.5/10** | 24/32, 2 n/a | **Authored for this church** |
| C | `New Year's Page/index.html` | **6.5/10** | 26/40 | Authored for *a* church — not this one |
| D | `hope-remains.html` | **6.9/10** | 22/32, 2 n/a | **Strongly authored** (real handwriting, real cast) |
| E | `Gallery-Navigation.html` | **3.8/10** | 12/32, 2 n/a | Interchangeable (Tailwind-grey card grid) |
| F | `Gallery-Selection/Sunday-Service-Album-Select.html` | **1.9/10** | 6/32, 2 n/a | Interchangeable, and non-functional as a chooser |
| G | `Album-gallery-SS/Album-gallerySS-1.HTML` | **3.0/10** | 12/40 | Interchangeable (W3Schools tutorial, verbatim) |
| — | **Site-wide design language** | **3.5/10** | 14/40 | Five palettes, five type systems |

n/a throughout: **H5 Error prevention** and **H9 Error recovery** on A, B, D, E, F — no forms, no destructive actions, no authored error surfaces on those pages. (C and G have both and are scored on them.)

---

# A. HOMEPAGE — `Index.html` — **4.1/10** (13/32, 2 n/a)

Per-heuristic: H1 1 · H2 2 · H3 3 · H4 **0** · H5 n/a · H6 2 · H7 2 · H8 1 · H9 n/a · H10 2

**Specificity verdict:** Not authored for this church — it is a saved Elementor mirror of kharis.org with two hand-authored worlds grafted on and a third sourced from free CSS-gradient libraries. The `.kp2r` grafts are genuinely KP2; everything around them is category stock.

**Strengths**
1. The `.kp2r` grafts (lines 1074–1181, 1253+) are real craft: `--purple:#750C83` leads, one `--shadow` token, `text-wrap:balance` on headings, `prefers-reduced-motion` honoured, `loading="lazy"` and genuine `alt` copy on the poster and mosaic images.
2. Poster captions carry concrete, checkable facts — "Sundays · 1 PM · Erdington", "Wednesdays · 6:30 PM · Sutton Coldfield" (lines 1117, 1121).
3. Both grafted announcement systems (`hrx-ribbon`, `.kp2r .ribbon`) are dismissible with a real `aria-label` and a working close button.

**Rework list (below 8 → detailed)**

- **J1-F1 · P0 · Dead event owns the hero.** `Index.html:991–1070` (`<div class="hrx" id="hrx-feature">`) gives the full-bleed hero slot to *Yet Hope Remains*, whose `EVENT_START` is `Date.UTC(2026,11,20,13,0,0)` — 20 Dec 2026, i.e. yesterday. Crossover (`:1074`) sits *below* it, seven days out. **Fix:** move `#hrx-feature` below `#this-week` or delete it, and promote the `.xo` Crossover card to the first thing under the nav. With the service a week away this is the single highest-value edit on the site.
- **J1-F2 · P0 · Two stacked announcement ribbons.** `:847–858` (`hrx-ribbon`, navy/gold) immediately followed by `:860–870` (`.kp2r .ribbon`, purple/pink). Two full-width bars in two unrelated palettes before the visitor reaches the logo, each with its own × button and its own countdown component. **Fix:** one ribbon slot. Keep the `.kp2r` purple one, point it at Crossover, delete `hrx-ribbon-wrap`.
- **J1-F3 · P0 · The homepage has no `<h1>`.** `grep -c '<h1' Index.html` → `0`. The top heading is `<h2 class="elementor-heading-title">WELCOME TO KHARIS PHASE 2 BIRMINGHAM</h2>` (`:943`) with `<h3>CHANGING THE WORLD WITH A TOUCH OF HIS GRACE </h3>` (`:947`), both all-caps, both on an Elementor fluid-gradient with no photograph, no CTA, no times. **Fix:** port `Redesign-Demo/index.html:479–507` — the real `<h1>` with the `.ln` line-reveal, the `.tag` Fraunces line, two CTAs and the `.reel` welcome video — into the hero slot.
- **J1-F4 · P0 · Service times are not in the hero.** `grep -c 'class="when"' Index.html` → `0`; the `.when` day-chip strip exists in the demo (`Redesign-Demo/index.html:508–517`, with postcodes B23 6TX / B73 5PT and map links) but was never grafted. Times survive only inside poster captions ~400px down. **Fix:** port `.when` and place it directly under the hero.
- **J1-F5 · P0 · Broken `<video>` element with CSS inside its attribute list.** `:1193–1212`. The opening tag is `<video autoplay muted loop id="myVideo" style="…" @keyframes fade-up { 0% { opacity: 0; … }}` — a raw CSS at-rule parsed as unquoted attributes — then a **nested** `<video controls width="250">` inside it, and only one `</video>`. **Fix:** delete the outer element and its stray keyframes; keep one `<video>` with a `poster`, `preload="metadata"`, and no inline filter.
- **J1-F6 · P0 · Section heading collapses to 12px on phones.** `:443–448`: `@media (max-width:768px){ .ui-e--highlighted-text h2 { font-size: 12px; } }` against `:276` `font-size: 3rem`. The "Upcoming Events" heading becomes smaller than body copy — a complete hierarchy inversion on the most common viewport. **Fix:** `font-size:clamp(28px,7vw,48px)`.
- **J1-F7 · P0 · Stock CSS-gradient palette, zero KP2 colour.** `:375` `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`, `:395` `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`, `:464` `linear-gradient(135deg, #ff6b35, #f7931e)`, `:304` `stroke: #667eea`, `:278`/`:401` `color: #2c3e50`. `#667eea→#764ba2` is the single most-reused free gradient on the web; none of these hexes exist in the house token set. **Fix:** icon wrap `background:var(--purple)`, hover `var(--purple-600)`, titles `var(--ink)` `#1D1027`, body `var(--body)` `#4B4257`, underline stroke `var(--purple)`.
- **J1-F8 · P1 · Emoji standing in for icons.** `:411–414`: `.fa-heart::before{content:"♥"}`, `.fa-campground::before{content:"⛺"}`, `.fa-hands-praying::before{content:"🙏"}`, `.fa-dove::before{content:"🕊"}`. Craft-floor REFUSE: "Unicode glyphs or emoji standing in for icons." Mixed registers too — two text glyphs, two colour emoji. **Fix:** inline SVG at one stroke weight (the `.kp2r` blocks already ship consistent 2.6px-stroke SVGs — reuse them) and drop Font Awesome 4-shim + 5 + 6 entirely.
- **J1-F9 · P1 · Same-size icon+heading+text card grid as page structure.** `.bdt-ep-advanced-icon-box` (`:329–407`) with `.events-grid` (`:317`). Craft-floor REFUSE item 1, plus `width:390px !important`, a left-to-right shine sweep (`:338–348`) and `transform:translateY(-10px)` on hover. **Fix:** make the next event the hero of that band (photo + date + one CTA) and demote the rest to a two-line list.
- **J1-F10 · P1 · Hard offset purple drop-shadow on video.** `:972` `filter: drop-shadow(10px 10px 6px rgba(117, 12, 131, 0.8)) saturate(1.45) contrast(1.12) brightness(0.97)`, repeated at `:231`, `:242` (`.welcome-to-kp2`) and `:195` (`.topdiv`). A 10px/10px offset brand-purple shadow is a neobrutalist device on a page that is not neobrutalist, and `saturate(1.45)` colour-grades the congregation's skin tones. **Fix:** `box-shadow:var(--shadow)` from the `.kp2r` scope; remove all three filter values.
- **J1-F11 · P1 · `width:250` on the welcome video.** `:972` `<video … controls width="250">` inside `padding: 0px 40px`. The primary piece of evidence on the page renders 250px wide. **Fix:** `.reel-frame` from `Redesign-Demo/index.html:170–176` — `aspect-ratio:16/10`, `max-width:560px`, `border-radius:var(--r-lg)`.
- **J1-F12 · P1 · `<br>` as vertical rhythm.** `:966–970` — `<br>` ×5 between the hero and `#hrx-feature`; more at `:1192`. **Fix:** `.sec{padding:clamp(72px,10vw,128px) 0}` already exists in the `.kp2r` scope; use it.
- **J1-F13 · P1 · Duplicate `id="myVideo"`.** `:972` and `:1193`. **Fix:** rename to `#welcomeVid` / `#deptVid`.
- **J1-F14 · P1 · Geometric circle mask on photographs.** `:181–187` `.Serv-highlights img{ max-inline-size:33%; clip-path: circle(40%); }`. Craft-floor REFUSE: geometric masks approximating an organic photographic contour. `circle(40%)` on a 33%-wide inline-block will crop faces off-centre. **Fix:** delete; use `.mosaic` (`:664–673` in the `kp2r-css` block), which is already authored and already in the document.
- **J1-F15 · P1 · Global `*{margin:0;padding:0}` reset injected mid-document.** `:253–257`, after ~40 Elementor stylesheets have loaded. Every paragraph's rhythm on the page comes from one-off margins after this. **Fix:** delete; scope spacing per component.
- **J1-F16 · P1 · `.elementor-widget-wrap{text-align:center}`.** `:262–266`. Centres every text block on the page regardless of length, so `.lead` paragraphs centre-set at 56ch. **Fix:** remove; centre only the hero and section heads deliberately.
- **J1-F17 · P1 · Four type systems in one document.** `--display`/`--text`/`--serif` (Bricolage/DM Sans/Fraunces) inside `.kp2r` and `.hrx`; Elementor's locally-hosted **Maven Pro** (`:82`) and DM Sans (`:81`) outside them; and `font-family: 'DM Sans' sans-serif` at `:1219` — missing comma, so that declaration is invalid and falls back to the browser default. **Fix:** drop `mavenpro.css`, fix the malformed stack, promote the `.kp2r` three faces to document scope.
- **J1-F18 · P1 · Local demo-folder image paths instead of the CDN.** 8 `src=` values under `/New Year's Page/KP2 Birmingham Crossover (demo)/assets/media/…`, including all five `.mosaic` images at `:1169–1173` and `src="assets/Christmas-Production2026.jpeg"` at `:1019`. Hard constraint: media comes from `https://kp2-website-pz.b-cdn.net/media/`. **Fix:** upload and repoint.
- **J1-F19 · P2 · Two countdown components, two ribbon components, two card systems.** `.hrx-cd` (`:1008`) vs `.kp2r .xo-cd` (`:1090`); `.hrx-ribbon` vs `.ribbon`; `.hrx-card` vs `.xo-card` vs `.poster` vs `.bdt-ep-advanced-icon-box`. **Fix:** one of each.
- **J1-F20 · P2 · Eyebrows.** `:1107`, `:1130`, `:1163`, `:1256` use `.kp2r .eyebrow`; `:1000` uses `.hrx-kicker`; `:1081` uses `.xo-kicker`. Impeccable bans the kicker/eyebrow outright — no brief earns it back. **Fix:** delete the label, let `.h2` carry the section.
- **J1-F21 · P2 · Gradient text.** `kp2r-css` `.city` and `hrx-css:806` `.hrx-title .g{background:linear-gradient(180deg,#ffe49a,#f5a623);background-clip:text;color:transparent}`. REFUSE: "Gradient text (use weight or size)." **Fix:** solid `var(--gold)`, one weight step up.
- **J1-F22 · P2 · Hard offset shadow in `.kp2r`.** `kp2r-css` `.xo-years b{box-shadow:5px 6px 0 var(--pink)}` — the only hard offset in the whole purple scope. **Fix:** `var(--shadow)` or nothing.
- **J1-F23 · P2 · `repeating-linear-gradient` stripe curtains in the ribbon world.** `hrx-css` `.hrx-curtain{background:repeating-linear-gradient(90deg,#082f86 0,#2f84f0 15px,#082f86 30px)}`. Flat 15px bands read as a barber-pole, not velvet. **Fix:** if `#hrx-feature` survives J1-F1, replace with a 3-stop vertical gradient plus one soft inner shadow per fold.
- **J1-F24 · P2 · Glass as decoration.** 3 `backdrop-filter` declarations in `kp2r-css` (`.btn-ghost`, `.lb`) with no surface behind them that needs seeing through. **Fix:** keep only on `.lb`.
- **J1-F25 · P2 · Dead CSS carrying `background-color: none` (invalid).** `:140`, `:147`, `:171`, and `.col-container` `:197`. `.scroll-container`, `.scroll-container-2`, `.Serv-highlights`, `.col-container`, `.col`, `.topdiv` are declared and never used in the document. **Fix:** delete all six blocks.
- **J1-F26 · P2 · Invalid `min-height: none`.** `:334`. **Fix:** `min-height:0`.
- **J1-F27 · P2 · Off-palette grey-teal in body copy.** `:1219` `color: #5d6a6a`. **Fix:** `var(--body)` `#4B4257`.
- **J1-F28 · P3 · `<style type="text/css">undefined</style>`.** `:505`. **Fix:** delete.
- **J1-F29 · P3 · Duplicate `<source>` and mislabelled download link.** `:974–975` and `:1206–1207` repeat the same mp4 twice, then offer it as "WEBM". **Fix:** one source; label it MP4 or add a real webm.
- **J1-F30 · P3 · Empty widget shells.** `:959–965`, `:1187` render `<div class="elementor-widget-container"></div>` with no content, each still carrying `.elementor-element-populated{padding:20px}`. **Fix:** delete.

**Next point per heuristic below 4**
- H1 (1→2): J1-F1 (stop counting down to a past event), J1-F2.
- H2 (2→3): J1-F3, J1-F4 — a stranger must read what/where/when at display size.
- H3 (3→4): J1-F2 (one dismissible slot, not two).
- H4 (0→1): J1-F7, J1-F17, J1-F19 — collapse to one palette and one type system.
- H6 (2→3): J1-F3, J1-F6, J1-F8.
- H7 (2→3): J1-F11, J1-F14.
- H8 (1→2): J1-F2, J1-F9, J1-F10, J1-F12, J1-F25.
- H10 (2→3): J1-F4.

---

# B. REDESIGN DEMO — `Redesign-Demo/index.html` — **7.5/10** (24/32, 2 n/a)

Per-heuristic: H1 3 · H2 **4** · H3 3 · H4 3 · H5 n/a · H6 3 · H7 3 · H8 2 · H9 n/a · H10 3

**Specificity verdict:** Authored for this church. Kharis purple leads, the stickers say "You're welcome here" and "Come as you are", the `.when` strip carries real postcodes and real map links, the marquee says "We preach Christ". Not interchangeable — no 7 cap.

**Strengths**
1. One honest token set. `--purple:#750C83` is the only button fill on light ground; `--shadow:0 24px 60px -24px rgba(42,6,51,.45)` is declared once and reused; `--ease`/`--spring` are consistent.
2. H2 is a genuine 4: `.when` answers what/where/when with day chips, times, venue names *and* postcodes, each linking to Maps — the clearest service information anywhere on the site.
3. Type system is correctly built: `h1,h2,h3{letter-spacing:-.03em;line-height:1;text-wrap:balance}`, `.lead{max-width:56ch}`, `.hero .tag{max-width:22ch}`, `font-variant-numeric:tabular-nums` on both countdowns, `.rail` scroll-snap. `:focus-visible{outline:3px solid var(--gold)}` is themed, not a browser default.

**Minor-change list is not enough at 7.5 — detailed rework list**

- **J1-F31 · P1 · Motion budget is the page's one real failure.** 13 `@keyframes`, 18 `animation:` declarations. In the hero alone, five infinite loops run simultaneously: `.blob{animation:drift 16s … infinite alternate}` ×2, `.pill i{animation:ping2 1.8s … infinite}`, `.sticker.one svg{animation:spin 18s linear infinite}`, `.sticker.two{animation:bob 4s … infinite}`, `.reel-play b{animation:glow 2.4s … infinite}`. Below the fold: `marquee 30s`, `.nav-x{animation:glow 2.6s infinite}`, `.nav-x i{animation:ping}`, `.xo-stars i{twinkle}`, `.xo-years b{bob}`, `.xo-free{bob}`, `.give::after{spin 40s}`, `.bubble .yr{wobble}`, `.ribbon::after{sweep 5s}`. Craft-floor motion: "one authored moment, not scattered effects." **Fix:** keep the `.hero h1 .ln>span{animation:rise}` line-reveal as the authored moment and the `.xo-cd div.tick` countdown tick as functional feedback. Retire `bob`, `wobble`, `spin` (both), `twinkle`, `glow`, `ping`, `ping2`, `sweep`. Keep `drift` only if you drop it to one blob at `opacity:.35`.
- **J1-F32 · P1 · Eyebrow on every section.** 11 uses of `.eyebrow` (`:558, 578, 611, 634, 648, 668, 682, 704, 712`) plus `.xo-kicker` (`:531`). Banned outright. The `::before{width:28px;height:2px}` rule means each one also draws a decorative dash. **Fix:** delete `.eyebrow`, `.eyebrow::before`, `.dark .eyebrow`, `.xo-kicker` and every instance; the `.h2 em` Fraunces accent already differentiates sections.
- **J1-F33 · P1 · Gradient text on the city name.** `.hero h1 .city{background:linear-gradient(90deg,var(--gold),var(--orange) 45%,var(--pink));background-clip:text;color:transparent}`. "Birmingham" is the most important word in the headline and it is the only one whose colour is unreadable against a bright patch of the hero photo. **Fix:** solid `var(--gold)`; it is already the brightest thing on `--night`.
- **J1-F34 · P1 · Hero background is a local demo path, not the CDN.** `.top-bg{background:url('/New Year's Page/KP2 Birmingham Crossover (demo)/assets/media/15FDB6E0-F2CC-4B77-B7C4-E16822D92F4F.jpg')…}`, plus 8 more local refs in the body. Also an unescaped apostrophe inside a single-quoted `url()` — the declaration is invalid as written, so the hero currently falls back to flat `var(--night)`. **Fix:** upload to the bunny zone and repoint; or at minimum switch to `url("…")`.
- **J1-F35 · P1 · Hard offset shadow, once, in a soft-shadow world.** `.xo-years b{box-shadow:5px 6px 0 var(--pink)}` is the only hard offset among ~20 soft shadows. It is a Crossover-campaign device leaking into the house page. **Fix:** remove, or scope it to the `.xo` card only and commit to it on both year chips.
- **J1-F36 · P2 · Three unrelated ornament systems.** `.sticker.one` (rotating gold starburst SVG), `.sticker.two` (rotated white label), `.xo-free` (rotating gold disc), `.app .phone` (CSS-drawn phone), `.give::after` (60px-border spinning ring). Five one-off decorations, none reused. **Fix:** pick one — the starburst badge — and use it twice at most.
- **J1-F37 · P2 · Double elevation on `.ccard`.** `box-shadow:inset 0 0 0 1px var(--line)` at rest, then `box-shadow:var(--shadow)` on hover — the inset border is replaced, not supplemented, so the card's edge vanishes mid-transition. Craft-floor: "Declare elevation once — a border or a shadow." **Fix:** keep the inset border at both states and add the shadow as a second value.
- **J1-F38 · P2 · `.ccard:hover::before{transform:scale(7)}` floods the card purple-to-pink.** A 220px circle scaled 7× behind body copy, with `p{color:rgba(255,255,255,.88)}` landing on a moving gradient — contrast is undefined mid-animation and the whole card changes meaning on hover. **Fix:** tint the card `var(--lilac)` on hover and keep `var(--ink)` text.
- **J1-F39 · P2 · Bar down one side of a rounded box.** `.story blockquote{padding-left:20px;border-left:4px solid var(--gold)}` inside `.story{border-radius:36px}`. REFUSE list. The blockquote itself is unrounded, so this is borderline — but the gold bar is the only one-sided border on the page. **Fix:** drop the rule and let `var(--serif)` italic plus the `.story .txt` gap carry it, or lead with the `.quote::before` open-quote glyph you already use elsewhere.
- **J1-F40 · P2 · Two quote treatments.** `.quote::before{content:'“';font-size:2.6em;color:var(--gold)}` in the Messages band vs `.story blockquote{border-left}` in Testimonies. Same content type, two visual languages. **Fix:** one.
- **J1-F41 · P2 · `.frame-deco::before` offset gradient slab.** `inset:18px -18px -18px 18px; background:linear-gradient(135deg,var(--pink),var(--orange))` behind the video frame — a pink/orange rectangle peeking out two sides. Pink *and* orange in one region contradicts the house rule ("never two at once in the same region"). **Fix:** single `var(--purple)` slab, or delete.
- **J1-F42 · P2 · Rail has no visible scroll position.** `.rail{scrollbar-width:none}` + `.rail::-webkit-scrollbar{display:none}` and the only affordance is two `.rail-nav` arrows. With 6+ `.fcard`s a visitor cannot tell how far through they are. Craft-floor: theme the scrollbar from the palette rather than hiding it. **Fix:** a 4px `var(--line)` track with a `var(--purple)` thumb, or a dot indicator.
- **J1-F43 · P2 · `.fcard` alternating rotation.** `:nth-child(odd){rotate(-1.6deg)} :nth-child(even){rotate(1.6deg) translateY(12px)}` — a mechanical zig-zag applied by index, not by content. **Fix:** rotate the first card only, or none.
- **J1-F44 · P3 · `.marquee` on `--gold` with `border-block:2px solid var(--ink)`.** A 2px hard rule top and bottom is a neobrutalist edge in a soft-shadow world, and `span::after{content:'✦'}` is a Unicode glyph used as a separator ornament. **Fix:** `border-block:1px solid var(--line)`, SVG star or a simple `·`.
- **J1-F45 · P3 · `.demo` switcher ships in the reference file.** `body:not(.x1) .ribbon-wrap{display:none}` etc. — a fixed panel at `left:14px;bottom:14px` competing with `.bubble` at `right:18px;bottom:18px`. Fine for a demo, but this file is the house language reference and the panel is now part of what people copy. **Fix:** move the switcher behind a `?demo` query or strip it from the canonical copy.
- **J1-F46 · P3 · `.h2 em` colour flips per ground but `.by` does not.** `.by{color:var(--gold)}` is declared once and used on both `.dark` and light grounds — gold on `var(--mist)` `#FBF7FC` is near-illegible. **Fix:** `.by{color:var(--purple)}` with `.dark .by{color:var(--gold)}`.

**Next point per heuristic below 4**
- H1 (3→4): J1-F42 (rail position) + an active-page state in `.menu`.
- H3 (3→4): nothing blocking; add Esc-to-close on `.lb` if absent.
- H4 (3→4): J1-F35, J1-F36, J1-F40, J1-F41 — one ornament system, one quote treatment, one shadow family.
- H6 (3→4): J1-F32 (the eyebrow is doing the heading's job), J1-F33.
- H7 (3→4): J1-F42.
- H8 (2→3): J1-F31 is the whole gap. J1-F32, J1-F36, J1-F41 follow.
- H10 (3→4): fine as is.

---

# C. CROSSOVER / NEW YEAR — `New Year's Page/index.html` + `assets/css/styles.css` + `glow.css` — **6.5/10** (26/40)

Per-heuristic: H1 **4** · H2 3 · H3 3 · H4 **1** · H5 3 · H6 3 · H7 3 · H8 **0** · H9 3 · H10 3

**Specificity verdict:** Authored for *a* church, not for this one. `styles.css:2` says it plainly: *"shared styles (copied unchanged from the KP2 Romford page)"*. `--purple:#750C83` appears nowhere in either stylesheet; the one occurrence of `rgba(117,12,131,.75)` is a background radial stop in `.x-hero`. The brand mark is replaced by `.logo` — a yellow rounded box with the letters "KP2" typed in it (`index.html:37`) rather than `Logo_transparent_noText.png`.

**Strengths**
1. H1 is a genuine 4 and the best status feedback on the site: per-digit `dgIn`/`dgOut` roll, `.count b.bump`, a `.bar>i` per-unit progress fill, the `.run-fill` run-of-show scrubber driven by real time, `.map-tabs button[aria-pressed]`, `.spinner` on submit, `.toast`, and a rendered ticket with a QR stub.
2. Form craft is real: `.field input[aria-invalid="true"]{border-color:var(--err)}`, `.err` messages, `.addguest:disabled{opacity:.45;cursor:not-allowed}`, `.check:focus-within{outline:3px solid var(--blue)}`, 54px input height, 24px checkbox.
3. The page answers the practical questions nobody else on the site does: `.bring` (what to bring), `.facts`, `.from` (which areas people travel from), `.pc` click-to-copy postcode, the run of show with times.

**Rework list (below 8 → detailed)**

- **J1-F47 · P0 · The page is another church's visual identity.** `styles.css:5` `:root{--ink:#1B1035;--cream:#FFF8EC;--yellow:#FFC93C;--pink:#FF3E8A;--blue:#3A5BFF;--mint:#2EC4A0;--err:#B4123F}` + `glow.css:6` `--night:#120A26;--plum:#3A1257`. Seven saturated hues, none of them `#750C83`, `#2A0633` or `#16031C`. A visitor arriving from the homepage ribbon crosses a complete brand border. **Fix:** remap `--ink → #16031C`, `--cream → #FBF7FC` (or keep cream as the campaign ground), make `--pink`/`--gold` the campaign accents (both are already house tokens), retire `--blue` and `--mint` entirely, and introduce `--purple:#750C83` as the primary button fill on light ground. Swap `.logo` for the real mark.
- **J1-F48 · P0 · Thirty-six animation families, forty-seven declarations.** `styles.css`: 20 `@keyframes`, 22 `animation:`. `glow.css`: 16 `@keyframes`, 25 `animation:`. On the countdown tiles alone, **four run at once**: `cdIn` (entry) → `cdFloat 4.4s infinite` + `cdShine 6s infinite` + `cdShake .45s infinite` (`.count.final`) or `cdParty .9s infinite alternate` (`.count.over`). Add `stripes 1s linear infinite` on the year bar, `marquee` + `shift 8s` on the ticker, `float 6s` on four polaroids, `float 5s` on three tags, `pinBob`, `pulse`, `march`, `ping`, `ping2`, `sliderPulse`, `cta 2.4s infinite` on two buttons, `nod` on an arrow, `pen`-style `wiggle` on hovered letters, `twinkle` on stars, `spin 14s` on `.deco`. The house skill already calls this "the biggest single gap on the site." **Fix:** keep exactly two authored moments — the `dgIn/dgOut` digit roll and the `.x-title .l{animation:letter}` headline build. Delete `cdFloat`, `cdShake`, `cdParty`, `cdShine`, `stripes`, `shift`, `float`, `pinBob`, `wiggle`, `nod`, `sliderPulse`, `cta`, `spin`, `march`, `twinkle`, `pulse`, `ping`, `ping2`.
- **J1-F49 · P0 · Thirty-four hard offset shadows.** 18 in `styles.css`, 16 in `glow.css`: `.btn-pink{4px 5px 0}`, `.btn-blue{5px 6px 0}`, `.btn-ink{4px 5px 0 var(--yellow)}`, `.btn-yellow{5px 6px 0}`, `.yr.new{8px 10px 0}`, `.mapcard{10px 12px 0}`, `.ticketbar{10px 12px 0}`, `.panel{10px 12px 0}`, `.tk{6px 8px 0}`, `.sh{3px 4px 0}`, `.wallform{8px 10px 0 var(--blue)}`, `.pin{5px 6px 0 var(--sh)}`, `.lb-btn{3px 4px 0}`, `.toast{4px 5px 0}`, `.yb-track{4px 5px 0}`, `.count .cd{5px 6px 0}` → `{8px 10px 0}` on hover, `.act{7px 8px 0}` → `{11px 13px 0}`, `.act .ico{3px 4px 0}`, `.bigpic{10px 12px 0}`, `.bento .photo{7px 9px 0}` → `{12px 15px 0}`, `.final{12px 14px 0}`, `.map-tabs{3px 4px 0}`, `.xbar .btn{3px 4px 0}`, `.btn-big{6px 7px 0}`. Every surface on the page is lifted by an offset slab in a different colour and a different distance. Craft-floor allows these only in "a genuinely neobrutalist world" — and this world isn't, because of J1-F50. **Fix:** either commit fully (one offset distance, one shadow colour, `--ink`, everywhere; no blur, no glass, no radial washes) or convert all of them to `--shadow`. Committing is the cheaper and better answer for a New Year's Eve poster.
- **J1-F50 · P0 · Three incompatible depth models on one page.** Neobrutalism (3px `var(--ink)` borders + hard offsets) sits beside glassmorphism (`.x-kick{backdrop-filter:blur(6px)}`, `.btn-glass{background:rgba(255,255,255,.1);backdrop-filter:blur(6px)}`, `.slider{backdrop-filter:blur(6px)}`, `.xbar{backdrop-filter:blur(14px) saturate(1.4)}`) and soft-blur ambience (`.night::before{filter:blur(90px)}`, `.night::after{filter:blur(90px)}`, `#dawn{filter:blur(6px)}`, `.cd-sec::before{filter:blur(30px)}`, `.x-hero` four stacked radial gradients, `.final::before` two more). A flat-shadow world and a blurred-light world cannot coexist — the eye reads the page as unfinished. **Fix:** pick one. For a midnight crossover, keep the blurred-light world, drop the hard offsets, keep the 3px borders at 1.5px as drawn edges.
- **J1-F51 · P1 · Rotation applied to almost every element.** `.yr.old{rotate(-4deg)}`, `.ticker{rotate(-1.5deg)}`, `.count .cd{rotate(var(--r))}`, `.pin{rotate(var(--r))}`, `.pol{rotate(var(--rot))}` ×4, `.tag.t1/t2/t3{rotate:-5deg/4deg/3deg}`, plus rotation *added on hover*: `.sh:hover{rotate(-2deg)}`, `.pc:hover{rotate(-1deg)}`, `.from span:hover{rotate(-3deg)}`, `.know li:hover{rotate(-2deg)}`, `.zoomable:hover{rotate(-1deg)}`, `.bento .photo:hover{rotate(var(--tilt,-1.5deg))}`, `.act .ico:hover{rotate(-12deg)}`, `.xbar .logo:hover{rotate(-10deg)}`. Nothing on the page is square. **Fix:** rotation on the two year chips and the countdown tiles only; remove every `rotate` from a `:hover` rule.
- **J1-F52 · P1 · `repeating-linear-gradient` stripes on the year bar.** `styles.css` `.yb-track>i{background-image:linear-gradient(45deg,rgba(255,255,255,.28) 25%,transparent 25%,…);background-size:28px 28px;animation:stripes 1s linear infinite}`. This is the Bootstrap `progress-bar-striped progress-bar-animated` default verbatim, and nothing in a church's New Year has candy stripes. Named as banned in the house skill. **Fix:** flat `var(--pink)` fill with `transition:width 1s linear` (already there).
- **J1-F53 · P1 · Infinite shake in the final hour.** `.count.final .cd{animation:cdShake .45s ease-in-out … infinite}` — four tiles vibrating ±3deg continuously for the last 60 minutes, exactly when people are reading the countdown. **Fix:** delete. If the final hour needs marking, change the tile's border colour once.
- **J1-F54 · P1 · Zero-offset coloured halo stacked on a hard offset.** `glow.css` `.x-hero .yr.new{box-shadow:8px 10px 0 var(--pink), 0 0 70px rgba(255,201,60,.75)}`, and `@keyframes cta{… 0 0 0 16px rgba(255,201,60,0)}` on two buttons. Craft-floor: "zero-offset colored halos are decoration." **Fix:** one shadow with offset and blur.
- **J1-F55 · P1 · 3D mouse-tilt on content cards.** `.act{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}` — the "what's on" tiles tilt toward the cursor. This is a 2018 portfolio trick and it makes the text on `.act p` shear. **Fix:** delete `--rx`/`--ry` and the JS that sets them; keep `translateY(-4px)` on hover.
- **J1-F56 · P1 · 127 inline `style=` attributes.** `index.html` — section padding, font sizes, flex directions and `max-width` all set inline (`:110`, `:111`, `:260`, `:280`, `:303`, `:322`, `:356`, `:376`, `:386`, `:414`, and every `.tw` star's position). The type ramp is therefore not a system: `clamp(30px,4.6vw,48px)`, `clamp(36px,5vw,52px)`, `clamp(34px,5vw,48px)`, `26px`, `24px`, `34px` are six section-heading sizes declared inline, versus `.sec-head h2{clamp(40px,6.4vw,84px)}` in CSS. **Fix:** three heading roles in CSS (`.h-page`, `.h-sec`, `.h-sub`); delete the inline sizes.
- **J1-F57 · P1 · `<h1>` used twice and `<h2>` used for the page title.** `:84` `<h1 class="x-title">` (correct), then `:322` `<h1>Save your spot</h1>` and `:356` `<h1 id="tkTitle">` in the ticket view. Three `h1`s; the countdown section's `<h2>The countdown is on</h2>` is visually larger than the sign-up `h1`. **Fix:** one `h1`; the ticket title becomes `h2`.
- **J1-F58 · P2 · Monospace as a technical costume.** `.mono{font-family:ui-monospace,Menlo,Consolas,monospace}` on ticket references and `.pc{font-family:ui-monospace…}` on the postcode. A UK postcode is not code or measurement. Craft-floor REFUSE. **Fix:** `var(--display)` at `letter-spacing:.08em`; keep mono only on the ticket reference, which is a machine identifier.
- **J1-F59 · P2 · `.act .num` section numbers.** `top:18px;right:22px;font:800 15px;letter-spacing:.14em` — "01 / 02 / 03" over the what's-on tiles. Banned unless sequence carries needed information; the tiles are a grid, not an order. **Fix:** delete; the `.run` run-of-show already carries the real sequence.
- **J1-F60 · P2 · Nine-colour palette in one viewport.** The `.act` grid alone sets `--c` to yellow, pink, blue and mint across sibling cards, over `#241547`, inside a section whose `::before`/`::after` are blurred blue and pink. **Fix:** two accents per region, per the house rule.
- **J1-F61 · P2 · Full-screen gate interstitial.** `#gate{min-height:100vh}` with a drag-to-cross slider and a "Skip intro" escape. Currently `class="hidden"`, so it is off — but it is still shipped, 60 lines of CSS and its own `sliderPulse`/`nudge`/`twinkle` animations. **Fix:** delete the gate and its CSS rather than leaving a hidden interstitial one class away from going live a week before the service.
- **J1-F62 · P2 · `.verse blockquote{font-size:clamp(28px,4.6vw,56px)!important}`.** An `!important` overriding the page's own cascade, with `.verse .wd{opacity:.12}` until scrolled into view — scripture rendered at 12% opacity by default. If the reveal JS fails, the verse is invisible. **Fix:** remove `!important`; set the resting opacity to 1 and animate only `transform`.
- **J1-F63 · P2 · `.squig` highlighter gradient under heading words.** `background:linear-gradient(transparent 62%,var(--yellow) 62%,var(--yellow) 92%,transparent 92%)` used on `.sec-head h2 em` and again as `.verse .hl` in pink. A marker-pen underline is a blog device; on a heading already set at 84px it is redundant emphasis. **Fix:** keep it on the verse (where it marks one clause) and drop it from section heads.
- **J1-F64 · P3 · `.ticker{margin:0 -20px}` plus `rotate(-1.5deg)`.** The author's own comment at `styles.css:146` records the fix: *"the rotated ticker pokes out ~6px → sideways scroll on phones"*, patched with `#home{overflow-x:clip}`. Overflow clipped rather than prevented. **Fix:** wrap the ticker and clip the wrapper, not the page section.
- **J1-F65 · P3 · `.pin::before` pin-head dot.** A 20px circle with a 3px border above every wall note, plus `pinDrop`/`pinIn` entry animations. Three devices (dot, rotation, offset shadow) to say "sticky note". **Fix:** keep the rotation, drop the dot and one animation.
- **J1-F66 · P3 · `image-rendering:pixelated` on the QR.** `.tk .qr img{width:170px;height:170px;image-rendering:pixelated}` — correct for a raster QR, but `.tk .qr canvas{display:none}` suggests a canvas renderer is present and disabled. **Fix:** render the QR to canvas at 2× and drop the pixelated raster.

**Next point per heuristic below 4**
- H2 (3→4): J1-F47 — the page must look like KP2 Birmingham before its copy can speak for it.
- H3 (3→4): J1-F61 (remove the interstitial rather than hide it).
- H4 (1→2): J1-F47, J1-F49, J1-F50, J1-F56 — one palette, one depth model, one type ramp.
- H5 (3→4): add an inline summary of what the form will do before submit; `.addguest` needs a remove control.
- H6 (3→4): J1-F57, J1-F59.
- H7 (3→4): `.map-tabs` need keyboard arrow traversal, not just click.
- H8 (0→1): J1-F48, J1-F49, J1-F51, J1-F52, J1-F53, J1-F60 — this is where almost all the loss is.
- H9 (3→4): errors name the problem; add the recovery ("check the day and month", not just "invalid").
- H10 (3→4): fine; `.bring` and `.facts` are good.

---

# D. HOPE REMAINS — `hope-remains.html` — **6.9/10** (22/32, 2 n/a)

Per-heuristic: H1 3 · H2 **4** · H3 3 · H4 2 · H5 n/a · H6 3 · H7 2 · H8 2 · H9 n/a · H10 3

**Specificity verdict:** The most strongly authored page on the site, and the only one with artefacts that could not exist anywhere else — the production team's actual handwriting lifted from their letter and saved as transparent ink PNGs, 20 real cast headshots, two named songs, and a CSS-drawn proscenium built from the venue's own stage. Nothing here is interchangeable.

**Strengths**
1. H2 is a 4. "Three strangers. Three roads. One Light that makes them whole." `.letter-stack` with two offset paper sheets, a `.lt-fold` crease, a faint `repeating-linear-gradient(103deg, …)` laid paper grain, and a real `.hw` handwritten greeting — this is a letter, not a card with a letter icon.
2. The page ages correctly on its own: `EVENT_START`/`EVENT_END` drive "Happening now" → "That's a wrap — thank you", so it never sits at 00:00:00. Genuinely thoughtful system status.
3. Depth is authored, not decorated: `.stage-frame` gold leaf gradient, `.valance` with a scalloped radial hem, `.drape i` pinched with `clip-path:polygon(...)` and a `.drape b` tassel, `.boards{transform:perspective(420px) rotateX(58deg)}` floorboards, `.spot{mix-blend-mode:screen;filter:blur(26px)}` light cones. Every piece corresponds to a real object.

**Rework list (below 8 → detailed)**

- **J1-F67 · P0 · The page is the site's fourth visual language.** `:95–99` `--night:#060f26;--navy:#0b1c3f;--blue:#1f6fe0;--gold:#f5b02a;--cream:#eaf2ff`. No purple anywhere. A visitor who arrives from the homepage ribbon has now seen purple, navy and (via Crossover) cream/yellow inside three clicks. **Fix:** this page has earned an own-world treatment more than any other — but it must *land* in the house. Introduce `--purple:#750C83` as the one link/CTA colour and tint `--night` toward plum (`#0A0A24`→ a plum-leaning navy), so the production reads as a KP2 production rather than a separate microsite.
- **J1-F68 · P0 · Twenty-one animation families on a dark page.** 21 `@keyframes`, 24 `animation:`. Continuously running: `.snow i{animation:fall var(--t,9s) linear infinite}` across the whole viewport, `.spot{animation:spot-sway 9s infinite}` ×2, `twinkle-a`/`twinkle-b`, `.bar i{animation:eq 1.15s infinite}` (×5 bars × 2 songs), `.hero h1 .g{animation:glow 6.5s infinite}`, `.hero-sub .flake{animation:spin-slow 11s linear infinite}`, `breathe`, `pulse`, `ring-turn`, `pen-bob`, `pen-run`. Against the restraint clause a visitor reads "someone enjoyed CSS", not "these people are serious and warm." **Fix:** keep `curtain-open` (one-shot, the authored moment) and `roll` (countdown feedback). Delete `glow`, `eq`, `spin-slow`, `breathe`, `pulse`, `ring-turn`, `pen-bob`, `pen-run`, `twinkle-a`, `twinkle-b`, `spot-sway`. Keep `fall` only at a third of the density and only inside the hero.
- **J1-F69 · P1 · Gradient text on the h1 — with an animated glow on top.** `:270–272` `.hero h1 .g{background:linear-gradient(180deg,#ffe49a,#f5a623);background-clip:text;color:transparent;filter:drop-shadow(0 3px 18px rgba(245,176,42,.35));animation:glow 6.5s ease-in-out 2.4s infinite}`. "YET HOPE" — the title of the production — is the one thing on the page that should be unambiguous, and it is rendered in transparent text with a pulsing halo. **Fix:** solid `var(--gold-2)` `#ffd877` at `font-weight:800`; let the size carry it.
- **J1-F70 · P1 · Seven `repeating-linear-gradient` stripe fields as fabric.** `:211`, `:223`, `:535`, `:546`, `:556`, `:577` plus the letter grain. `.valance`, `.drape i` and `.stage-open` all use `repeating-linear-gradient(90deg,#061b4a 0,#1d55b8 11px,#2f7ae8 18px,#1d55b8 25px,#061b4a 34px)` — flat bands at fixed pitch, no vertical falloff, no per-pleat shadow. At 180px wide this reads as a barber-pole, not velvet; the `clip-path` pinch on `.drape` fights it because real pleats narrow at the tie-back and these stay 34px all the way down. **Fix:** keep the repeating gradient as the base, then overlay a vertical `linear-gradient(180deg, rgba(0,0,0,.45), transparent 30%, rgba(0,0,0,.55))` and a per-drape inner shadow; scale the pitch with `background-size` so pleats converge at the pinch.
- **J1-F71 · P1 · Five chained band gradients give the page no tonal reset.** `:374–378` `.band-a{linear-gradient(180deg,#071634,#0b1c3f)}` … `.band-e{…,var(--night)}`. Six sections, every one between `#04080f` and `#0b1c3f`. Over 1,559 lines the eye never gets a break, so the cream letter has to carry the entire page's contrast on its own. **Fix:** make one band genuinely light — the cast section is the natural candidate, since headshots read far better on a pale ground — and let the dark bands bracket it.
- **J1-F72 · P1 · Equalizer bars as ornament.** `:589–592` `.bar i{width:3px;height:22px;transform:scaleY(.22);background:linear-gradient(180deg,var(--gold-2),var(--blue-2));animation:eq 1.15s ease-in-out infinite}` with staggered delays, under each song title. Craft-floor REFUSE: "Sparklines, progress rings, and soft-shadowed rounded rectangles standing in for content." Nothing is playing; the bars encode nothing. **Fix:** delete; the `.song .by` Fraunces attribution already says what the item is.
- **J1-F73 · P1 · `.song .no` track numbers.** `font:800 11px;letter-spacing:.3em;color:var(--gold-2)` — "01 / 02" above two songs. With two items the sequence carries no information the layout doesn't. **Fix:** delete.
- **J1-F74 · P1 · All assets are local, none on the CDN.** 28 `src="assets/…"` references — both posters, 20 cast headshots, 5 team headshots, both handwriting PNGs. The file's own header comment (`:20–29`) records this as a known pre-publish blocker. The comment also notes the headshots are ~116px square at source. **Fix:** upload `assets/` to the bunny zone and repoint; re-export the lead portraits from Canva rather than upscaling. Until then every headshot is a 116px image in a larger box.
- **J1-F75 · P1 · Five eyebrows, each prefixed with a snowflake emoji.** `:903, 999, 1073, 1138, 1168` — `<span class="eyebrow">&#10052; From the Production Team</span>` etc. Banned label, plus emoji-as-icon, plus `.eyebrow{text-align:center}` on an `inline-flex` element where `text-align` does nothing. **Fix:** delete the span; the `<h2>` with its `<em>` Fraunces clause already names each section.
- **J1-F76 · P1 · The curtain cannot be skipped.** `.js.lit .stage-open{animation:curtain-open 1.75s var(--curtain-ease) .1s forwards}` plus `.stage-dim{animation:lights-up 1.5s … .95s forwards}` — 2.45s before content is legible, on every visit, with no skip and no sessionStorage check. Impeccable's impatient-user red flag: "slow animations that can't be skipped." **Fix:** run it once per session (`sessionStorage`), and allow any click/keypress to jump to the end state.
- **J1-F77 · P2 · The hero still runs a full countdown to a past event.** `EVENT_START = Date.UTC(2026,11,20,13,0,0)`; today is 21 Dec 2026, so `.cd` is replaced by the wrap message — correct behaviour, but 1,559 lines of stage machinery, snow and curtain theatre now front a retrospective. **Fix:** author the post-event state deliberately: lead with photographs of the night and the thank-you handwriting, and collapse the stage to a single still.
- **J1-F78 · P2 · `overflow-x:hidden` on `body`.** `:105`. The house language uses `overflow-x:clip` (`Redesign-Demo:36`) precisely because `hidden` creates a scroll container and breaks `position:sticky` descendants — and this page has a sticky nav at `--nav-h:66px`. **Fix:** `clip`.
- **J1-F79 · P2 · `.song:hover` adds a 46px zero-offset gold halo.** `box-shadow:0 38px 72px -26px #000, 0 0 46px -14px rgba(245,176,42,.6)`. The second value is a halo with no offset. **Fix:** keep the first; raise `border-color` to `var(--gold-2)`, which it already does.
- **J1-F80 · P2 · `.stage-frame` border-radius arithmetic.** `border-radius:46% 46% 20px 20px/30% 30% 20px 20px` on the frame and `45% 45% 12px 12px/29% 29% 12px 12px` on the inner stage — an 11px gold band that is `padding:11px` at the sides but visually ~0 at the apex, because the two ellipses don't offset uniformly. **Fix:** compute the inner radius as outer minus padding on each axis, or draw the arch as an SVG mask.
- **J1-F81 · P2 · `code{}` styled but unused.** `:112–113` sets a monospace `code` style with `background:rgba(255,255,255,.07)` on a page with no code. **Fix:** delete.
- **J1-F82 · P3 · `og:image` and `canonical` point at a Netlify preview host.** `:64`, `:71`, `:74`, `:79` all use `https://kharis-phase-2-birmingham.netlify.app`, and `og:image` points at `/media/Images/Christmas-Production2026.jpeg` which does not match the local `assets/Xmas.prod.jpeg` being preloaded. **Fix:** one canonical host, one poster path.
- **J1-F83 · P3 · `.hero-sub`, `.hero-first` and `.eyebrow` all set `text-align:center` on `inline-flex` elements.** No effect; three dead declarations repeating the same mistake. **Fix:** delete.
- **J1-F84 · P3 · Unterminated comment delimiters.** `:56` and the `TOKENS` banner at `:89–91` end with a replacement character and `*` instead of `*/` in the visible source. Worth a byte-level check given this project's CRLF/0-byte history. **Fix:** verify the file parses, then normalise the banners.

**Next point per heuristic below 4**
- H1 (3→4): J1-F76 (status during the curtain), J1-F77 (post-event state).
- H3 (3→4): J1-F76.
- H4 (2→3): J1-F67 — one brand colour shared with the rest of the site.
- H6 (3→4): J1-F69, J1-F75.
- H7 (2→3): J1-F76, plus anchor nav to each cast member.
- H8 (2→3): J1-F68, J1-F70, J1-F71, J1-F72, J1-F73.
- H10 (3→4): fine.

---

# E. GALLERY HUB — `Gallery-Navigation.html` — **3.8/10** (12/32, 2 n/a)

Per-heuristic: H1 1 · H2 2 · H3 2 · H4 **1** · H5 n/a · H6 3 · H7 1 · H8 1 · H9 n/a · H10 1

**Specificity verdict:** Completely interchangeable. `body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,…}` on `#f9fafb` with `#d1d5db` rules, `#6b7280` secondary text, `#1f2937` titles, `.card{border-radius:8px;box-shadow:0 1px 3px rgba(0,0,0,.1)}`. Strip the one `#750c83` button and this is an untouched Tailwind-default card grid that could belong to any organisation on earth. **Capped at 7; scores below it on merit.**

**Strengths**
1. The three categories are the right three, with honest counts — "32 albums", "25 albums", "12 albums".
2. `#750c83` and `#5a0a68` are used correctly on the primary button and its hover — the only two correct brand values in the gallery tree.
3. A `Back to Home` affordance exists at `:349` and is styled as a pill, which at least signals you are in a sub-area.

**Rework list (below 8 → detailed)**

- **J1-F85 · P0 · All three category cards show the same hotlinked Google image-search thumbnail.** `:363`, `:387`, `:410` — `src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEN6FvL5TAdiofReyiKOExxKc9Nj2TWsw7Bg&s"`, identical, with alts "Sunday Service" / "Midweek Service" / "Special Events" describing images that are none of those things. The page whose job is to show Christ changing lives in Birmingham opens with a third-party search thumbnail, three times, and will break the day Google rotates the hash. **Fix:** three real CDN photographs — a Sunday wide shot, a midweek shot, one from a special service. Nothing else on this page matters as much.
- **J1-F86 · P0 · A modal to answer a question with one answer.** `:371–381`, `:395–405`, `:418–428` — clicking a card opens `<div class="modal">` containing `<h1>Sunday Service Gallery</h1><p>View Albums?</p>` and a single `<a class="modal-btn">open</a>`. Craft-floor REFUSE: "Modals for tasks needing neither interruption nor protected focus." Two clicks and a dialog to follow a link. **Fix:** make the card itself the `<a>`. Delete all three modals, `openModal`, `closeModal` and the `window.onclick` handler.
- **J1-F87 · P0 · A tab bar with one tab.** `:352–355` — `<div class="tabs"><button class="tab active">Gallery Selection</button><div class="tab-indicator"></div></div>` with `.tab-indicator{left:-15px;width:9%;height:1px;background-color:#750c83}`. A magic-number 9% indicator under a single tab, offset -15px for no reason, that can never move. It is navigation chrome for navigation that does not exist. **Fix:** delete the tabs block; replace with an `<h1>Gallery</h1>` and one line of lead copy — the page currently has no visible page title at all.
- **J1-F88 · P0 · `footer{width:110%}`.** `:186` with `margin-left:-24px;margin-right:-24px;margin-bottom:-24px`. A 110%-wide block guarantees horizontal overflow, and the negative margins are compensating for `body{padding:24px}` rather than being laid out. **Fix:** take the padding off `body`, put it on `.container`, and let the footer be `width:100%`.
- **J1-F89 · P1 · No `<h1>` outside the modals.** The only `<h1>`s on the page are `:374`, `:398`, `:421`, all inside hidden dialogs. The visible page is a tab, three cards and a footer. **Fix:** per J1-F87.
- **J1-F90 · P1 · Three unrelated purples.** `#750c83` (brand) at `:67`, `:168`, `:184`, `:339`; `#c084fc` (Tailwind purple-400) at `:481`; `#f3e5f5` (Material purple-50) at `:480`. **Fix:** `--purple`, `--purple-600`, `--lilac` `#F6ECF8`.
- **J1-F91 · P1 · No house typeface.** `:20` system stack. Bricolage Grotesque / DM Sans / Fraunces are not loaded. **Fix:** load the three faces, `--display` on card titles, `--text` on counts.
- **J1-F92 · P1 · Card titles shrink to 12px on tablet and phone.** `:231` and `:259` both set `.card-title{font-size:12px}` from a base of 14px (`:307`). A card whose only text is its title renders that title at 12px, below the `--text` body floor. **Fix:** 16px base for a card title, never below 14px.
- **J1-F93 · P1 · `.card-title` is `-webkit-line-clamp:2` with `min-height:36px`.** `:307–317`. Two of the three titles are one line, so every card carries a reserved blank line. **Fix:** `text-wrap:balance`, no clamp, no min-height.
- **J1-F94 · P2 · Heading inside a button.** `<button class="card-button">` wraps `.card` which contains `<h3 class="card-title">`. Interactive element wrapping a heading. **Fix:** per J1-F86, make it `<a>` and keep the `<h3>` as the link text.
- **J1-F95 · P2 · Label casing inconsistent across identical controls.** `:378` `>open<` vs `:402` `>Open<` vs `:425` `>Open<`. **Fix:** moot once the modals go; otherwise "Open the albums".
- **J1-F96 · P2 · `.modal{display:none;position:relative}`.** `:97–108` — a "modal" with `position:relative`, `width:100%;height:100%` and `background-color:rgba(0,0,0,.4)` that is switched to `display:flex` inline by JS. It is a block in the document flow pretending to be an overlay; the backdrop tint sits inside the grid. **Fix:** delete.
- **J1-F97 · P2 · `.close{float:right}` inside a `text-align:center` form.** `:143–151`. A 28px `&times;` floated right inside `<form class="modal-content">` — which is also the wrong element; nothing is submitted. **Fix:** delete.
- **J1-F98 · P2 · Footer facts are wrong and stale.** `:434` "© 2025 Kharis Church" and `:439` "Kharis Church, London, UK" — on a Birmingham church's site, in 2026. **Fix:** current year, Birmingham address, the two venue postcodes already used elsewhere (B23 6TX, B73 5PT).
- **J1-F99 · P2 · Favicon points at the old WordPress upload path.** `:6` `https://kharis.org/wp-content/uploads/2022/08/Logo_transparent_noText.png` instead of the CDN `https://kp2-website-pz.b-cdn.net/media/Logo_transparent_noText.png`. **Fix:** CDN.
- **J1-F100 · P2 · No `<meta name="referrer" content="no-referrer">`.** Hard constraint for any page loading CDN images; this page will load them as soon as J1-F85 is fixed. **Fix:** add it now.
- **J1-F101 · P3 · `.grid{transition:transform .3s}` and `.grid.hidden{transform:translateX(-100%)}` are dead.** Written for a multi-tab slide that does not exist (J1-F87). **Fix:** delete.
- **J1-F102 · P3 · `@media (max-width:1200px){.grid{grid-template-columns:repeat(3,1fr)}}`.** `:214–218` restates the default. **Fix:** delete.
- **J1-F103 · P3 · `.card:hover{transform:translateY(-8px);box-shadow:0 10px 15px rgba(0,0,0,.2)}`.** An 8px lift and a 10× shadow jump from `0 1px 3px` — the default Bootstrap-era card hover. With only three cards this is the whole motion design of the page. **Fix:** `translateY(-4px)` with `var(--shadow)`, or let the image scale instead.

**Next point per heuristic below 4**
- H1 (1→2): J1-F87 (a real page title and position), J1-F86 (direct navigation needs no interstitial state).
- H2 (2→3): J1-F85, J1-F98.
- H3 (2→3): J1-F86 (no dialog, nothing to escape from).
- H4 (1→2): J1-F90, J1-F91, J1-F95.
- H6 (3→4): J1-F85 — the thumbnail is the recognition cue and it is the same picture three times.
- H7 (1→2): J1-F86, plus deep links to each album list.
- H8 (1→2): J1-F86, J1-F87, J1-F88, J1-F93, J1-F101.
- H10 (1→2): one line of lead copy saying what the gallery is and that photos are downloadable.

---

# F. ALBUM SELECT — `Gallery-Selection/Sunday-Service-Album-Select.html` — **1.9/10** (6/32, 2 n/a)

Per-heuristic: H1 1 · H2 1 · H3 2 · H4 1 · H5 n/a · H6 **0** · H7 **0** · H8 1 · H9 n/a · H10 **0**

**Specificity verdict:** Interchangeable, and worse — the page cannot perform its only job. It renders 37 clickable links, so it *functions*; it does not *work*. A visitor asking "which Sunday was I at?" is given 37 identical tiles and no way to answer.

**Strengths**
1. All 37 albums are present and every link resolves — nothing is missing.
2. The photo counts are real and varied (30 to 148 pics), which is the one genuine piece of information on the page.
3. The same `Back` pill and `#750c83` primary as the hub, so at least the two pages are consistent with each other.

**Rework list (below 8 → detailed)**

- **J1-F104 · P0 · Thirty-seven identical cards.** Verified by count: `grep -c 'class="card-button"'` → 37; `grep -c 'encrypted-tbn0'` → 37; every `<h3 class="card-title">` reads `Sunday Service` (37/37); every `alt` reads `Event` (37/37). The only differentiator is `<p class="card-items">N pics</p>`. The albums *have* dates — `Album-gallery-SS/Album-gallerySS-1.HTML` loads `…/Sunday Photos/Sunday 04.01.2026/image00001.jpeg` — but the date appears nowhere on this page. **Fix:** card title = the date (`Sunday 4 January 2026`), card image = the first photo from that album's own CDN folder, `alt` = a one-line description of that Sunday. This single change moves the page from unusable to usable; everything else below is secondary.
- **J1-F105 · P0 · Thirty-seven `<h1>` elements.** One per hidden modal. **Fix:** one `<h1>Sunday Service albums</h1>`; delete the modals (J1-F106).
- **J1-F106 · P0 · Thirty-seven hidden modals in the DOM.** Same anti-pattern as J1-F86, ×37, with the question text drifting arbitrarily: "View Sunday Photos?" ×31, "View Gallery?" ×4, "View Service Photos?" ×1, "View Sunday Photo?" ×1 — four phrasings for one identical action. **Fix:** card becomes `<a href>`; delete all 37 dialogs and the modal JS.
- **J1-F107 · P0 · No way to find a date across 37 albums.** No search, no year grouping, no sort, no filter, no date range. 37 items at one decision point against a working-memory limit of 4. **Fix:** group by year with a sticky year heading, order newest first, and add a text filter on the date. Even grouping alone takes the decision from 37 options to ~3.
- **J1-F108 · P0 · Hotlinked Google thumbnail ×37.** Same gstatic URL as J1-F85. **Fix:** per J1-F104.
- **J1-F109 · P1 · `<title>KP2 Birmingham Website</title>`.** `:7`. Identical to nothing and descriptive of nothing; a browser with three gallery tabs open shows three identical titles. **Fix:** `Sunday Service albums · KP2 Birmingham`.
- **J1-F110 · P1 · One card carries an inline size override.** `:507` `<h3 class="card-title" style="font-size: 16px;">` while the other 36 inherit 14px. **Fix:** set 16px in CSS for all; delete the inline.
- **J1-F111 · P1 · `footer{width:110%}`.** `:303`, same construction as J1-F88. **Fix:** same.
- **J1-F112 · P1 · One-tab tab bar.** Same as J1-F87; `.tab-indicator{width:9%}` again. **Fix:** replace with `<h1>` + album count.
- **J1-F113 · P1 · Card titles to 12px on mobile.** Same media queries as J1-F92. On this page the title is the *only* distinguishing content once J1-F104 lands, so 12px is the worst place on the site to shrink type. **Fix:** 16px floor.
- **J1-F114 · P1 · No breadcrumb across a three-level hierarchy.** Home → Gallery → Albums → Photos, and each level offers only a one-step `Back` pill. **Fix:** `Home / Gallery / Sunday Service` breadcrumb on this page and on G.
- **J1-F115 · P2 · 38 off-house greys, no house typeface, three purples.** Identical to J1-F90/F91 — `#f9fafb`, `#6b7280`, `#1f2937`, `#e5e7eb`, `#c084fc`, `#f3e5f5`, system font stack. **Fix:** same as E, done once in a shared stylesheet (see cross-cutting below).
- **J1-F116 · P2 · 38 inline `style=` attributes.** Spacing and sizes set per element in a page of 37 identical elements. **Fix:** one `.album-card` class.
- **J1-F117 · P2 · No `<meta name="referrer">`.** Required once J1-F104 points images at the CDN. **Fix:** add.
- **J1-F118 · P2 · Stale favicon path.** `:6`, same as J1-F99. **Fix:** CDN.
- **J1-F119 · P3 · `alt="Event"` on a Sunday service photograph.** 37 times. **Fix:** per J1-F104.
- **J1-F120 · P3 · Dead `.grid.hidden` slide transition.** Same as J1-F101. **Fix:** delete.

**Next point per heuristic below 4**
- H1 (1→2): J1-F112, J1-F114.
- H2 (1→2): J1-F104 — dates are how humans index Sundays.
- H3 (2→3): J1-F106.
- H4 (1→2): J1-F106 (one phrasing), J1-F110, J1-F115.
- H6 (0→1): J1-F104, J1-F108 — this heuristic is 0 purely because nothing on a card is recognisable.
- H7 (0→1): J1-F107.
- H8 (1→2): J1-F105, J1-F106, J1-F111, J1-F112.
- H10 (0→1): one sentence at the top saying what these albums are and that photos can be downloaded.

---

# G. ALBUM PAGE — `Album-gallery-SS/Album-gallerySS-1.HTML` — **3.0/10** (12/40)

Per-heuristic: H1 1 · H2 1 · H3 3 · H4 **0** · H5 1 · H6 2 · H7 3 · H8 1 · H9 **0** · H10 **0**

**Specificity verdict:** Interchangeable — this is the W3Schools "Slideshow Gallery" tutorial reproduced near-verbatim (`img.demo{opacity:0.6}`, `.mySlides`, `.numbertext`, `.caption-container`, `.hover-shadow`, `.prev/.next` with `border-radius:0 3px 3px 0`). **Capped at 7; scores well below.**

**Strengths**
1. H3 and H7 are real: `Escape` closes the lightbox (`:1162–1166`), `ArrowLeft`/`ArrowRight` navigate (`:1168–1178`), clicking the backdrop closes (`:1155–1160`). That is better keyboard support than the hub or the select page.
2. `downloadAllImagesAsZip()` (`:1180–1196`) is a genuinely thoughtful feature for a church gallery — people want their own photos — and it names the file `kp2-birmingham-photos.zip`.
3. The images themselves come from the bunny CDN with correct paths, and `object-fit:cover` with `border-radius:8px` at a consistent `height:250px` gives an even grid.

**Rework list (below 8 → detailed)**

- **J1-F121 · P0 · Every photograph is dimmed to 60% opacity.** `:206` `img.demo{opacity:0.6}` with `:213` `.active,.demo:hover{opacity:1}`. On a page whose entire purpose is to show the life of the church, all 90 photographs render washed out until the cursor lands on one — and on touch there is no hover, so on phones they are *never* at full opacity. This is the W3Schools thumbnail-strip convention applied to a primary grid, and it inverts the page's whole reason to exist. **Fix:** `opacity:1` at rest. If a hover state is wanted, use `transform:scale(1.02)` and a shadow.
- **J1-F122 · P0 · The brand colour is the CSS keyword `purple`.** `:34` and `:49` `background-color: purple` — `#800080`, not `#750C83`. The header band, the largest flat colour on the page, is the wrong purple, and it reads visibly cooler and more magenta next to the logo. Across 75 album pages this is the single most repeated brand error on the site. **Fix:** `#750C83`, ideally via a shared `--purple`.
- **J1-F123 · P0 · `header{width:105%}`.** `:35`. Guaranteed 5% horizontal overflow on every album page, with no containing `overflow:clip`. **Fix:** `width:100%`.
- **J1-F124 · P0 · 180 full-resolution JPEGs load eagerly on one page.** 181 `<img>` total; `grep -c 'loading="lazy"'` → **0**; `<img … width=` → **0**. The 90 thumbnails and the 90 full-size lightbox slides are separate `<img>` elements and all 180 are fetched at page load with no intrinsic size, so the grid also reflows as each arrives. **Fix:** `loading="lazy"` + `decoding="async"` + explicit `width`/`height` on every thumbnail; build the lightbox slide from the clicked thumbnail's `src` rather than shipping a second copy of all 90.
- **J1-F125 · P0 · 404 stylesheet on every page load.** `:6` `<link rel="stylesheet" type="text/css" href="External_demo.css">` — no such file exists in the project. 75 album pages each fire a failed request. **Fix:** delete the link (the page renders off its inline `<style>`), or create the file and move the inline CSS into it (which is the right answer — see cross-cutting).
- **J1-F126 · P0 · `<html>` with no `lang`.** `:2` `<html>`. **Fix:** `<html lang="en-GB">`.
- **J1-F127 · P1 · The album's date exists in the URL but nowhere on screen.** The heading is `:349` `<h2>Sunday Service</h2>` — identical across all 75 pages — while the images come from `…/Sunday 04.01.2026/`. A visitor who lands here from a share link cannot tell which service this is. **Fix:** `<h1>Sunday Service</h1>` + `<p class="album-date"><time datetime="2026-01-04">Sunday 4 January 2026</time> · 90 photos</p>`.
- **J1-F128 · P1 · `<title>Service Gallery</title>`.** `:15`, shared by 54 of 57 pages per the standing project notes. **Fix:** `Sunday 4 January 2026 · Sunday Service · KP2 Birmingham`.
- **J1-F129 · P1 · No `<h1>`; `<h2>` is the page's top heading.** `:349`. **Fix:** per J1-F127.
- **J1-F130 · P1 · Oswald with a `serif` fallback.** `:28` `font-family: "Oswald", serif`. Oswald is a condensed grotesque; the declared fallback is a serif with completely different metrics, so the page reflows dramatically on slow fonts. Oswald is also the site's fourth family with no role only it can perform — the house `--display` already covers condensed-feeling display. **Fix:** `var(--display)` / `var(--text)`; drop the Oswald link at `:8`.
- **J1-F131 · P1 · Three icon systems loaded for one download icon.** `:9` and `:10` load **Material Symbols Outlined twice** with conflicting axis declarations (`opsz,wght,FILL,GRAD@24,400,0,0` then `@20..48,100..700,0..1,-50..200`), and `:11` loads **Font Awesome 4.7.0** from cdnjs — for a single `<i class="fa fa-download">` at `:352`. **Fix:** one inline SVG download glyph; delete all three links.
- **J1-F132 · P1 · `.column{float:left}` alongside `display:flex`.** `:89–96` — `float` is inert on a flex item, and the parent `.gallery-row` is `display:grid` anyway. Three layout models declared for one grid. **Fix:** keep `grid-template-columns:repeat(auto-fill,minmax(220px,1fr))`; delete `.column`, `.row > .column` and the floats.
- **J1-F133 · P1 · `<style>` block inside `<body>`.** `:18`. Styles arrive after the header has painted, so the header flashes unstyled. **Fix:** move to `<head>`, or to the shared stylesheet.
- **J1-F134 · P1 · Download-all gives no progress and no failure message.** `:1180–1196` — a synchronous `for` loop `fetch`ing 90 images, with `catch(error){ console.error(…) }`. The button does not disable, does not count, and on a partial failure produces a quietly incomplete ZIP. On mobile this is a multi-minute silent wait. **Fix:** disable the button, show "Preparing 12 of 90…", and on completion report "87 of 90 photos — 3 could not be downloaded."
- **J1-F135 · P2 · 90 images share `alt="Service Photo"`; 90 of 181 `<img>` have no `alt` at all.** Verified: `grep -o '<img[^>]*>' | grep -vc 'alt='` → 90 (the lightbox slides). **Fix:** at minimum `alt=""` on the decorative duplicates once J1-F124 removes them; a short real description on the thumbnails.
- **J1-F136 · P2 · Fixed 4-up grid.** `:77–82` `grid-template-columns:repeat(4,1fr)` with `img.demo{height:250px}`. A fixed column count plus a fixed row height means portrait and landscape frames are cropped identically regardless of subject. **Fix:** `auto-fill minmax()` plus `aspect-ratio:4/3`, and let a few hero frames span two columns.
- **J1-F137 · P2 · Lightbox chrome is tutorial-default.** `.modal{background-color:black}` (pure `#000`, not the house `rgba(22,3,28,.94)`), `.prev/.next{padding:16px;font-weight:bold;font-size:20px;border-radius:0 3px 3px 0;transition:0.6s ease}` — a 600ms transition on a hover background, 3px radii, and text arrows. `.caption-container{background-color:black;color:white;padding:2px 16px}`. **Fix:** port `.lb` from `Redesign-Demo/index.html` — same markup cost, correct ground, SVG arrows, `--spring` easing, and it already has prev/next/close/download.
- **J1-F138 · P2 · `.uicore-logo{width:8% !important}` → `12% !important` under 768px.** `:60–71`. A percentage-width logo means the brand mark's physical size changes with the viewport in a way no one chose; `!important` twice. **Fix:** fixed `height:40px;width:auto`.
- **J1-F139 · P2 · `.prev{margin-top:-50px}` with no stated height.** `:138` positions the arrows by a magic negative margin against `top:50%`, so they sit above centre at every size. **Fix:** `translate:0 -50%`.
- **J1-F140 · P2 · No `<meta name="referrer" content="no-referrer">`** on a page that loads 180 CDN images. Hard constraint. **Fix:** add.
- **J1-F141 · P2 · Stale favicon path.** `:7`, same as J1-F99. **Fix:** CDN.
- **J1-F142 · P3 · UTF-8 BOM at byte 0.** The file begins `﻿<!DOCTYPE html>`. Given this project's history of CRLF damage and 0-byte commits, flag it rather than silently rewriting. **Fix:** strip the BOM and verify line endings byte-level after any edit.
- **J1-F143 · P3 · `.hover-shadow` declared and applied to nothing in the grid.** `:215–220`. **Fix:** delete or apply.
- **J1-F144 · P3 · ZIP entries named `kharis-church-photo-N.jpg`.** `:1189` — wrong church name for a KP2 Birmingham album, and no date. **Fix:** `kp2-sunday-2026-01-04-NN.jpg`.

**Next point per heuristic below 4**
- H1 (1→2): J1-F134 (download progress), J1-F127 (you are in *this* album).
- H2 (1→2): J1-F127, J1-F128.
- H4 (0→1): J1-F122, J1-F130, J1-F131, J1-F137 — one purple, one type system, one icon set, one lightbox.
- H5 (1→2): J1-F134.
- H6 (2→3): J1-F121 — dimmed thumbnails defeat recognition, which is the whole interaction.
- H8 (1→2): J1-F121, J1-F124, J1-F131, J1-F132, J1-F136.
- H9 (0→1): J1-F134 — the page has exactly one failure mode and it is reported to the console.
- H10 (0→1): one line stating photos are free to download and how.

---

# SITE-WIDE DESIGN LANGUAGE — **3.5/10** (14/40)

Per-heuristic: H1 1 · H2 2 · H3 2 · H4 **0** · H5 3 · H6 1 · H7 1 · H8 1 · H9 2 · H10 1

**Verdict:** There is no site-wide design language. There are five, and they do not acknowledge each other.

**Palettes — five:**
| World | Base | Brand/accent | Where |
|---|---|---|---|
| House | `--plum:#2A0633` / `--mist:#FBF7FC` | `--purple:#750C83` | B, `.kp2r` in A |
| Romford import | `--ink:#1B1035` / `--cream:#FFF8EC` | yellow/pink/blue/mint — no purple | C |
| Production | `--night:#060f26` / `--navy:#0b1c3f` | `--gold:#f5b02a` — no purple | D, `.hrx` in A |
| Tailwind default | `#f9fafb` / `#1f2937` | `#750c83` + `#c084fc` + `#f3e5f5` | E, F |
| Tutorial | `#000` | CSS keyword `purple` = `#800080` | G ×75 |
| *plus* | — | `#667eea`, `#764ba2`, `#f093fb`, `#f5576c`, `#ff6b35`, `#f7931e`, `#2c3e50`, `#5d6a6a` | A's inline block |

**Type systems — five:** Bricolage/DM Sans/Fraunces (B, C, D, `.kp2r`); Maven Pro + Elementor DM Sans (A); `-apple-system` system stack (E, F); Oswald with a `serif` fallback (G); and one malformed `'DM Sans' sans-serif` declaration (A `:1219`) that resolves to the browser default.

**Duplicated components:** 4 countdowns (`.xo-cd`, `.hrx-cd`, `.count .cd`, `.cd .u`), 3 lightboxes (`.lb` in B/`.kp2r`, `.lb` in C, `.modal` in G), 2 ribbons stacked on one page, 2 modal patterns, 4 icon systems (FA4-shim + FA5 + Material Symbols ×2 + emoji fallbacks), 2 reveal systems (`[data-r]` and `[data-hrx-r]`).

**Motion:** 36 keyframe families on C, 21 on D, 13 on B, 12 on A, 1 on G, 0 on E/F. No page carries "one authored moment"; the two most visited campaign pages carry twenty.

**Navigation:** A, B, C and D have a real nav. E, F and G have a `Back` pill and nothing else — no logo-home on E/F, no breadcrumb anywhere, no way to reach service times from inside the gallery tree. A visitor three clicks deep in photographs has no path to Sunday.

### The biggest single opportunity

**One shared stylesheet, and the gallery tree adopts it.** The house language already exists, fully tokenised, in `Redesign-Demo/index.html` — but it lives *inside* a demo page and is duplicated by hand into `Index.html` under a `.kp2r.kp2r` double-class hack to win specificity against Elementor. Meanwhile 78 of the site's 86 files (the hub, 3 selects, 75 albums) share no part of it, and 75 of them already `<link>` a stylesheet that does not exist: `External_demo.css`.

That 404 is the opening. Create `/assets/css/kp2.css` holding the §2 tokens, one button, one card, one lightbox, one shadow, the three faces, and a themed `:focus-visible`. Then:
- Point all 75 album pages' existing `External_demo.css` link at it — a one-line find-and-replace per file that simultaneously fixes a 404, the `purple` keyword, the Oswald fallback, the system-font gallery pages and the three-purples problem.
- Delete the per-page `<style>` blocks that duplicate it.

One file converts the site's largest archetype from "interchangeable tutorial" to "this church," and the fix is mechanical rather than a redesign.

### What I would do first — in order, with Crossover seven days out

1. **`J1-F1` + `J1-F2`.** Move `#hrx-feature` below the fold and delete `hrx-ribbon-wrap`. The homepage currently leads with yesterday's event, above the service that is a week away, behind two stacked announcement bars. Thirty minutes of work; the largest single gain on the site this week.
2. **`J1-F3` + `J1-F4`.** Port the demo's `<h1>` hero and `.when` strip into `Index.html`. The homepage has no `<h1>` and no service times above the fold — a stranger cannot answer what/where/when in five seconds, which is priority 1 of the brief.
3. **`J1-F47` + `J1-F48`.** On the Crossover page, remap `--ink` to `#16031C`, add `--purple:#750C83` as the primary fill, and cut to two authored motions. The crossover page currently looks like a different church's flyer and runs 47 animations. Restraint here is also the fastest route to "professional without being overbearing."
4. **`J1-F7`.** Replace `#667eea`/`#764ba2`/`#f093fb`/`#f5576c`/`#ff6b35`/`#f7931e` with house tokens. Three find-and-replaces; removes the clearest evidence on the site that part of it was assembled from free CSS gradients.
5. **`J1-F85`** then **`J1-F104`**. Four real CDN photographs on the hub, then dates and first-frame thumbnails on the select pages. The gallery is where "Christ changing lives in Birmingham" is supposed to be visible, and it currently opens on a Google image-search thumbnail shown 40 times.
6. **`J1-F121`** + **`J1-F124`** + **`J1-F125`**. One `opacity`, one `loading="lazy"`, one stylesheet link — applied across 75 files. Un-dims every photograph on the site and stops 180 eager full-resolution fetches per album.
