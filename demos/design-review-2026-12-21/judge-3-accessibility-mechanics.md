# JUDGE 3 — Accessibility, Mechanics & Mobile

Lens: contrast (computed), focus, keyboard, alt, semantics, touch targets, reduced motion, states, performance, broken refs. Personas: **Sam** (screen reader + keyboard only), **Riley** (stress tester).

All contrast ratios below were computed with a WCAG 2.1 relative-luminance calculator I wrote and sanity-checked against known values (#000/#FFF = 21.00:1, #777/#FFF = 4.48:1, #FFF/#FFF = 1.00:1). Script: `C:\Users\Musa\AppData\Local\Temp\claude\s\258054015656\scratchpad\wcag2.py`

**Scoring note:** every score below is *lens-specific*. A sighted mouse user on fast broadband has a materially better experience on the gallery archetypes than their scores suggest. I am rating keyboard/screen-reader/mobile/mechanical health only.

---

## SCORE TABLE

| Target | Heuristic total | /10 | Band |
|---|---|---|---|
| A. Homepage `Index.html` | 18 / 36 (9 scored) | **5.0** | Acceptable floor |
| B. Redesign demo `Redesign-Demo/index.html` | 29 / 40 | **7.3** | Good |
| C. Crossover `New Year's Page/index.html` | 28 / 40 | **7.0** | Good floor |
| D. Hope Remains `hope-remains.html` | 26 / 32 (8 scored) | **8.1** | Good |
| E. Gallery hub `Gallery-Navigation.html` | 16 / 36 (9 scored) | **4.4** | Poor |
| F. Album select `Sunday-Service-Album-Select.html` | 12 / 36 (9 scored) | **3.3** | Poor |
| G. Album page `Album-gallerySS-1.HTML` | 8 / 40 | **2.0** | Below Poor |
| MECHANICS. Site-wide | 11 / 40 | **2.8** | Poor |

---

# A. HOMEPAGE — `Index.html` → 5.0/10 (18/36, 9 scored)

Heuristics: status 2 · real-world 3 · control 2 · consistency 1 · error-prevention 2 · recognition 3 · flexibility 1 · minimalist 2 · error-recovery **n/a** (0 `<form>`, 0 `<input>` on the page — verified) · help 2

### Measured evidence
- **Headings: ZERO `<h1>`.** 11 × `<h2>`, 5 × `<h3>`, 5 × `<h5>` (h2 → h5 skip, no h3/h4 bridge).
- **Landmarks: `<main>` 0, `<header>` 0**, `<nav>` 2, `<footer>` 2, `<section>` 19, `<article>` 1. **Skip link: 0.**
- **Focus: `:focus-visible` appears once, scoped — `.kp2r :focus-visible{outline:3px solid var(--gold)}` (line 540).** The 58 `elementor-section`s, both navs and both footers get no authored ring. No `outline:none` found (0 occurrences), so browser default survives — but it is unstyled and inconsistent.
- **Focus ring contrast: `--gold:#FFC93C` on `--mist #FBF7FC` = 1.45:1; on white = 1.54:1; on `--lilac #F6ECF8` = 1.34:1.** WCAG 2.2 requires 3:1 for focus indicators. **Fails by ~2×** everywhere the `.kp2r` scope sits on a light ground.
- Alt coverage: **27/27 `<img>` have `alt`** (6 are `alt=""`, legitimate decorative). Good.
- `loading="lazy"`: 21/27. `width`/`height`: **3/27** → CLS risk on 24 images.
- **Asset weight: 43 stylesheets + 41 scripts, all from `kp2-website-pz.b-cdn.net/media/`. Only 1 `defer`, 3 `async` → 37 parser-blocking scripts** (jQuery + jQuery Migrate + Google Maps `places.js` + moment + moment-timezone + handlebars + Elementor bundles + 3 FontAwesome CSS files).
- Reduced motion: 4 references (2 CSS blocks @722/@841, 2 JS guards @1047/@2042). The grafted `.kp2r`/`hrx` blocks honour it; **Elementor's `fadeIn.min.css` / `fadeInUp.min.css` / `fadeInDown.min.css` / `coblocks-animation.js` / `e-animation-grow.min.css` are unguarded.**
- `<meta name="referrer" content="no-referrer">`: **absent** (0) despite CDN images — violates the project's documented hard constraint; local preview on 127.0.0.1 will be refused by bunny.
- `lang="en-GB"` present. Viewport has no zoom lock.
- Links to the crossover page: 5.

### Strengths
1. **100% alt coverage on 27 images**, with 6 correctly marked `alt=""` as decorative — someone was deliberate here.
2. **No zoom lock** and `lang="en-GB"` set correctly.
3. 21 of 27 images lazy-loaded; the grafted `.kp2r`/`hrx` blocks have real `prefers-reduced-motion` handling and JS `calm` guards.

### Rework list (below 8 → detailed)

**J3-F1 · P0 · No `<h1>` on the site's front door.** `Index.html`, whole document — 11 h2, 5 h3, 5 h5, zero h1. Sam's heading list opens with a level-2 and there is no document title heading; search engines get no primary heading. *Fix:* promote the hero's main statement (the "what KP2 is" line) to a single `<h1>`, and demote the current first `<h2>` chain so levels descend without gaps.

**J3-F2 · P0 · No `<main>` landmark and no skip link.** `Index.html`. Sam must traverse 2 navs and 58 `elementor-section`s to reach content; there is no `main` to jump to and no skip control. *Fix:* wrap the content region in `<main id="main">`, add `<a class="skip" href="#main">Skip to content</a>` as the first body child, and copy the working `.skip` / `.skip:focus-visible` rules from `hope-remains.html` (lines 124–129) — they already exist and work.

**J3-F3 · P0 · Focus ring fails WCAG 2.2 non-text contrast.** `Index.html:540`, `.kp2r :focus-visible{outline:3px solid var(--gold)}` with `--gold:#FFC93C`. Measured **1.45:1 on `--mist #FBF7FC`, 1.54:1 on white, 1.34:1 on `--lilac`** — the ring is effectively invisible against every light ground it is used on. Requirement is 3:1. *Fix:* switch the ring to `--purple #750C83` (**9.83:1 on white, 8.55:1 on lilac**) or use a two-tone ring (`outline:3px solid #750C83; box-shadow:0 0 0 6px #FFC93C`) so it reads on both light and inverted sections.

**J3-F4 · P1 · Focus ring is scoped to one of three substrates.** `Index.html:540` — `:focus-visible` is prefixed `.kp2r`, so the Elementor nav, the event calendar, the footer and all 58 sections fall back to the browser default. Keyboard users crossing from a `.kp2r` block into an Elementor block see the indicator change style mid-tab. *Fix:* declare the `:focus-visible` rule unscoped at document level, then let `.kp2r` override only if the inverted sections need a lighter ring.

**J3-F5 · P1 · 37 parser-blocking scripts on the front door.** `Index.html` — 41 `<script src>`, 1 `defer`, 3 `async`. Combined with 43 stylesheets that is 84 blocking-path requests before first paint, all from one CDN host. On a phone on 3G the page is blank for a long time. *Fix:* add `defer` to every script that is not `document.write`-dependent (all of the Elementor/CoBlocks/eventon bundles qualify); drop `jquery-migrate`, `moment`+`moment-timezone`, `handlebars` and `places.js` unless a shipped feature needs them; consolidate the 3 FontAwesome stylesheets (`all.css`, `all.min.css`, `v4-shims.min.css`) into one.

**J3-F6 · P1 · Heading level skip h2 → h5.** `Index.html` — 5 `<h5>` with no intervening h4. Sam's heading navigation reports a two-level jump, implying missing content. *Fix:* re-level the h5s to h3 or h4 to match their actual nesting depth; style them with a class, not the tag level.

**J3-F7 · P2 · 24 of 27 images ship without intrinsic dimensions.** `Index.html` — only 3 `<img>` carry `width=`. Every other image reflows the page as it arrives. *Fix:* add `width` and `height` attributes (or `aspect-ratio` in CSS) to all 27 so the browser reserves the box.

**J3-F8 · P2 · Elementor's animation library ignores `prefers-reduced-motion`.** `Index.html` loads `fadeIn.min.css`, `fadeInUp.min.css`, `fadeInDown.min.css`, `e-animation-grow.min.css`, `coblocks-animation.js.download`. The page's own reduced-motion blocks (lines 722, 841) do not cover them. *Fix:* add a document-level `@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}` as the last stylesheet — the exact pattern already used in `hope-remains.html:719-727`.

**J3-F9 · P2 · Missing `no-referrer` meta despite CDN images.** `Index.html` head — 0 occurrences. The project's own documented constraint requires it on any page loading bunny CDN media. *Fix:* add `<meta name="referrer" content="no-referrer">` to the head, as `New Year's Page/index.html:8` and `Redesign-Demo/index.html` already do.

**J3-F10 · P3 · Saved-page artefacts shipped to production.** `Index.html` references `www-widgetapi.js.download`, `jquery.min.js.download`, `iframe_api`, `js`, `js(1)` and ~30 other `.js.download` filenames on the CDN. These are WordPress "Save Page As" artefacts, not build output. *Fix:* as sections migrate to `.kp2r`, delete the corresponding `.download` assets rather than re-uploading them.

### Sam red flags (Homepage)
- No `<h1>` → heading navigation starts at level 2 with no document heading.
- No `<main>`, no skip link → 2 navs + 58 sections of forced tabbing before content.
- `:focus-visible` exists only inside `.kp2r`; everywhere else the ring is the unstyled browser default.
- Where the ring *does* apply, `#FFC93C` at **1.45:1 on mist** is not perceivable — a low-vision keyboard user cannot tell where focus is.
- h2 → h5 jump implies two missing heading levels.

### Riley red flags (Homepage)
- 84 CSS/JS requests from a single CDN host — one slow host and the page renders unstyled or not at all; no fallback.
- 24 images with no reserved box → content jumps under the cursor while loading.
- Previewing locally on 127.0.0.1 silently yields zero images, because `no-referrer` is missing and bunny refuses the Referer.
- Three stacked design languages in one document means a CSS change in `.kp2r` can be overridden by any of 43 Elementor stylesheets with no visible rule of precedence.

---

# B. REDESIGN DEMO — `Redesign-Demo/index.html` → 7.3/10 (29/40)

Heuristics: status 3 · real-world 3 · control 3 · consistency 4 · error-prevention 3 · recognition 3 · flexibility 2 · minimalist 4 · error-recovery 2 · help 2

### Measured evidence
- **Headings: 1 × `<h1>`, 10 × `<h2>`, 7 × `<h3>` — clean, no skips.** Best heading structure on the site alongside hope-remains.
- Landmarks: `<main>` 1, `<header>` 1, `<footer>` 1, `<article>` 2, `<section>` 10. **`<nav>` 0** (the `.menu` is not a nav landmark). **Skip link: 0.**
- Focus: **unscoped global** `:focus-visible{outline:3px solid var(--gold);outline-offset:3px;border-radius:8px}` (line 45) — applies to every interactive element. Plus `:focus-within` on the menu (lines 112, 114).
- **Focus ring contrast: `--gold:#FFC93C` on `--mist #FBF7FC` = 1.45:1, on white = 1.54:1, on `--lilac #F6ECF8` = 1.34:1 — FAILS the 3:1 non-text requirement.**
- Reduced motion: solid block at 418–423 (`*,*::before,*::after{animation:none!important;transition:none!important}`, `[data-r]` reveal reset, `.hero h1 .ln>span` transform reset, `scroll-behavior:auto`) **plus** a JS `calm` guard at line 790. Good.
- Alt coverage: **21/21** (5 `alt=""` decorative). `loading="lazy"`: 19/21.
- Forms: 4 `<input>` with **4 `<label>`** — fully labelled. No `required` attributes.
- Assets: **1 stylesheet, 0 external scripts.** `no-referrer` meta present.
- Text contrast (house palette, all computed): `--body #4B4257` on mist **8.94:1**, on lilac **8.25:1**, on white **9.48:1** — all pass. `--purple #750C83` on white **9.83:1**, on lilac **8.55:1** — pass. White on `--purple` **9.83:1** — pass. White on `--plum #2A0633` **17.91:1**, on `--night #16031C` **19.74:1** — pass. **`--violet #A93BC0` on `--lilac #F6ECF8` = 4.49:1 — misses AA body (4.5) by 0.01.**
- 19 `<button>`, 58 `<a href>`, 12 `eyebrow` usages.

### Strengths
1. **The only page besides hope-remains with a correct single-h1 heading tree and a `<main>` landmark** — and its `:focus-visible` rule is global rather than scoped, so every control gets a ring.
2. **Mechanically the lightest page on the site: 1 stylesheet, 0 external scripts, 19/21 images lazy, 100% alt coverage** — and it carries the `no-referrer` meta the homepage is missing.
3. **Genuinely thorough reduced-motion handling in both CSS and JS**, including resetting `[data-r]` reveal states so content is never left invisible.

### Rework list (below 8 → detailed)

**J3-F11 · P0 · Focus ring fails non-text contrast on every light section.** `Redesign-Demo/index.html:45` — `outline:3px solid var(--gold)` with `--gold:#FFC93C`. Measured **1.45:1 on `--mist`, 1.54:1 on white, 1.34:1 on `--lilac`** against a 3:1 requirement. This is the house-language reference file, so the defect propagates to every page built from it (it already has, into `Index.html:540`). *Fix:* change to `outline:3px solid #750C83` (**9.83:1 on white**) and add an inverted override inside `.plum`/`.night` sections using `--gold` there, where it measures 11.66:1+.

**J3-F12 · P1 · No skip link.** `Redesign-Demo/index.html` — 0 occurrences of `skip`, despite `<main>` existing. The landmark is there but keyboard users have no control to jump to it. *Fix:* add `<a class="skip" href="#main">Skip to content</a>` as the first child of `<body>`; port the `.skip` rules from `hope-remains.html:124-129`.

**J3-F13 · P1 · Primary navigation is not a `<nav>` landmark.** `Redesign-Demo/index.html` — `<nav>` count 0; the menu is a `<div>`/`<ul>` inside `<header>`. Sam cannot jump to navigation by landmark. *Fix:* wrap the `#menu` list in `<nav aria-label="Main">`.

**J3-F14 · P1 · Dropdown submenus open on `:focus-within` only — no explicit button state.** `Redesign-Demo/index.html:112,114` — `.menu li:hover>.sub,.menu li:focus-within>.sub{opacity:1;visibility:visible}`. A keyboard user can reveal the submenu by tabbing into it, but the parent `<button>` carries no `aria-expanded`, so Sam is never told a submenu exists or opened, and there is no Esc to close. *Fix:* give each parent button `aria-expanded="false"`/`aria-controls`, toggle it in JS, and add an Esc handler that closes the open submenu and returns focus to its button.

**J3-F15 · P2 · `--violet #A93BC0` on `--lilac #F6ECF8` = 4.49:1, 0.01 under AA body.** Wherever violet is used for body-size text on the lilac ground. *Fix:* darken the violet to `#A436BA` or darker for text use (keeps hue, clears 4.5:1), or restrict `--violet` to large text ≥24px / ≥18.66px bold where 3:1 applies.

**J3-F16 · P2 · Four inputs have no validation or error messaging.** `Redesign-Demo/index.html` — 4 `<input>`, 4 `<label>` (good), but 0 `required`, no `aria-invalid`, no error elements. Submitting an empty form produces nothing. *Fix:* mark genuinely required fields `required`, add a `role="alert"` error element per field wired with `aria-describedby`, and move focus to the first invalid field — the pattern already implemented in `New Year's Page/assets/js/app.js:347`.

**J3-F17 · P3 · 12 `eyebrow` elements.** Doctrine bans the kicker/eyebrow outright. Mechanically these also add 12 text nodes immediately before headings that Sam hears as orphan fragments. *Fix:* delete the eyebrow labels and let each heading carry its section; if the eyebrow text is load-bearing information, fold it into the heading.

### Sam red flags (Redesign demo)
- Focus ring at **1.45:1 on mist** — present on every control but not perceivable on light sections.
- No skip link, so the `<main>` landmark can only be reached with a screen reader's landmark command, not by keyboard alone.
- Menu has no `<nav>` landmark and parent buttons have no `aria-expanded` — submenu existence and state are never announced.
- No Esc to close an open submenu.

### Riley red flags (Redesign demo)
- 4 inputs accept anything and report nothing on submit — empty, emoji, or 10,000-character input all produce the same silence.
- Submenu visibility is driven purely by `:hover`/`:focus-within` CSS; tab out and it collapses mid-interaction with no state record.
- `--violet` on `--lilac` sits exactly on the AA boundary (4.49 vs 4.50) — any future tint adjustment to `--lilac` silently pushes it into failure.

---

# C. CROSSOVER / NEW YEAR — `New Year's Page/index.html` + `styles.css` + `glow.css` + `app.js` → 7.0/10 (28/40)

Heuristics: status 3 · real-world 3 · control **4** · consistency 2 · error-prevention 3 · recognition 3 · flexibility 3 · minimalist 2 · error-recovery 3 · help 2

### Measured evidence
- **Headings: 3 × `<h1>`** — line 84 (`.x-title`, hero), line 322 ("Save your spot"), **line 356 (`<h1 id="tkTitle">` — empty, filled by JS)**. Plus h2/h3 mixed across views. `<main>` 0. Skip link 0.
- Focus: **genuinely good.** `styles.css:25` global `a:focus-visible,button:focus-visible{outline:3px solid var(--blue);outline-offset:4px}`; `:52` slider `.xslide:focus-visible{outline:3px solid var(--yellow);outline-offset:6px}`; `:218` `.zoomable:focus-visible`; `:226` `.lb-btn:focus-visible{outline:3px solid #fff}`; `:109` `.check:focus-within`. 5 `focus-visible` rules in styles.css, 1 in glow.css.
- **Focus ring contrast: `--blue #3A5BFF` on `--cream #FFF8EC` = 4.83:1, on white = 5.10:1 — PASSES 3:1 comfortably.** Slider ring `--yellow #FFC93C` on gate `--ink #1B1035` = **11.66:1 — passes.** The only page whose focus rings are all compliant.
- **Keyboard path through the lightbox — fully working.** `app.js:716` Enter/Space opens; `:724` Esc closes; `:725-726` ArrowLeft/ArrowRight navigate; `:727-730` Tab cycles only between `lbClose`/`lbPrev`/`lbNext` (focus trap); `:698` stores `lbReturn = document.activeElement`; `:702` focuses close on open; `:707` returns focus on close. **This is the correct implementation and the only one on the site.**
- Reduced motion: `styles.css:39` `@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}` — a blunt global kill that, being `!important` on `*`, also neutralises all of glow.css. `glow.css:282-288` additionally resets `[data-r]`, `.verse .wd`, map arrow dash-offsets and `scroll-behavior`. **Covers all 36 keyframes.**
- **Animation load: 36 `@keyframes` across the two stylesheets** — styles.css 20 (`marquee, bob, spin, nudge, reveal, twinkle, pop, cdIn, cdFloat, cdShake, cdParty, cdShine, cdBump, dgIn, dgOut, stripes, pinIn, pinDrop, amenPop, floatUp`), glow.css 16 (`sliderPulse, ping, letter, wiggle, dropIn, riseIn, draw, cta, nod, polIn, float, shift, ping2, march, pulse, pinBob`).
- **Alt coverage: 15/20 — 5 images with no `alt` at all**, plus 9 `alt=""`. The 5 missing are all local demo-folder photos (`1000487450.jpg`, `1000487453.jpg`, `1000487446.jpg`, `1000487458.jpg`, `1000487457.jpg`).
- **Image sourcing: 18 of 19 images are hard-coded to `/New Year's Page/KP2 Birmingham Crossover (demo)/assets/media/…` — local files, not the bunny CDN.** Only 1 image uses the `data-photo` mechanism (`app.js:105-106`) that reads `CONFIG.photos` (which *is* CDN-based). That one `<img data-photo="hall">` **has no `src` attribute at all** — if JS fails, it renders empty.
- **Primary CTA contrast: `.btn-pink{background:var(--pink);color:#fff}` (`styles.css:18`) = white on `#FF3E8A` = 3.33:1 at `font-weight:800; font-size:16px`.** 16px bold is below the WCAG large-text threshold (18.66px bold), so **4.5:1 applies and it FAILS.** Used on line 68 — `"Sign up free"`, the header conversion CTA — and line 404.
- Other buttons pass: `.btn-blue` white on `#3A5BFF` **5.10:1**; `.btn-ink` white on `#1B1035` **17.92:1**; `.btn-yellow` `#1B1035` on `#FFC93C` **11.66:1**. Body `#1B1035` on `--cream #FFF8EC` **16.97:1**. Errors `--err #B4123F` on cream **6.42:1** — pass. `.cd-note` `#3F3756` on cream **10.51:1** — pass. `.brand small` `#4A4060` is used only on the light home header (line 65), where it measures **9.07:1** — pass (it would be 1.87:1 on the dark gate, but it is not used there).
- **`--mint #2EC4A0` as an icon stroke on a white `.chip` = 2.09:1** — fails the 3:1 non-text requirement for the location-pin glyph.
- ARIA: 79 attributes. `role="alert"` on `#formError` (347) and `#emailErr` (367); `role="status"` on `#emailDone` (369) and `#toast` (432); `aria-live="polite"` on `#gateYear` (41). Slider has `aria-label="Slide to cross over from 2026 into 2027"`.
- **Countdown is screen-reader accessible** — the four `.cd` tiles are `aria-hidden="true"`, but `app.js:248-249` writes a full `aria-label` onto `#count` (`role="timer"`) every tick: *"N days, N hours, N minutes and N seconds until the service starts"*.
- Touch targets: `.btn{min-height:52px}`, `.lb-btn{54×54}`, `.ghost{min-height:44px}`, `.xslide` thumb 68×68 / track 76px, `.field input{height:54px}`, `.check{min-height:54px}` — **all meet 44×44.**
- Error prevention: honeypot `#website` (`tabindex="-1"`, off-screen), `maxlength` on all text inputs, `inputmode="numeric"` + `autocomplete="tel"` on phone, `autocomplete` on name/email, `aria-invalid` wiring, `app.js:347` moves focus to first invalid field. No `required` attributes (JS-only validation).
- Assets: 3 stylesheets + 4 scripts. `no-referrer` meta present (2). Entry gate has a **"Skip intro"** button. `.hidden{display:none !important}` — correctly removes hidden views from the a11y tree.
- `config.js`: `endUTC: Date.UTC(2027,0,1,0,30,0)` carries the comment **"⚠ PLACEHOLDER: confirm the finish time"** — and feeds the Add-to-calendar buttons.

### Strengths
1. **The lightbox is a textbook accessible modal** — Enter/Space to open, Esc to close, arrow-key navigation, a real Tab focus trap across exactly the three controls, and focus restored to the triggering figure on close. Nothing else on the site comes close.
2. **Every focus ring on this page passes non-text contrast** (`--blue` 4.83–5.10:1 on light, `--yellow` 11.66:1 on the gate) and **every touch target meets 44×44** — 52px buttons, 54px lightbox controls, a 68px slider thumb.
3. **Reduced motion is honoured absolutely** despite 36 keyframes: a single `*{animation:none!important;transition:none!important}` kill plus explicit reveal-state resets in glow.css, so no content is ever left invisible. Error handling is also real — `role="alert"`, named messages, and focus moved to the first bad field.

### Rework list (below 8 → detailed)

**J3-F18 · P0 · Primary CTA "Sign up free" fails AA body contrast — crossover is a week away.** `New Year's Page/assets/css/styles.css:18` `.btn-pink{background:var(--pink);color:#fff}`, used at `index.html:68`. Measured **white `#FFFFFF` on pink `#FF3E8A` = 3.33:1** at `font-size:16px; font-weight:800` — below the 18.66px-bold large-text threshold, so 4.5:1 applies and it fails. This is the page's conversion control. *Fix:* set `.btn-pink{color:var(--ink)}` — `#1B1035` on `#FF3E8A` measures **5.46:1, passes** — and delete the `.btn-pink:hover{color:#fff}` override on line 24. If white text is non-negotiable, darken the pink to approximately `#D1185F` to reach 4.5:1 against white.

**J3-F19 · P1 · Three `<h1>` elements, one of them permanently empty.** `New Year's Page/index.html:84, 322, 356`. Line 356 is `<h1 id="tkTitle">` with no content, populated by JS only after a successful booking. Sam's heading list shows three top-level headings and, before booking, a blank one. *Fix:* keep line 84's `.x-title` as the only `<h1>`; demote 322 and 356 to `<h2>`. Give `#tkTitle` placeholder text in the markup, or keep its view `.hidden` (which `display:none !important` already removes from the a11y tree) until it is filled.

**J3-F20 · P1 · 5 images have no `alt` attribute.** `New Year's Page/index.html` — the five local photos `1000487450.jpg`, `1000487453.jpg`, `1000487446.jpg`, `1000487458.jpg`, `1000487457.jpg` (alt coverage 15/20). Sam hears the filename read out. *Fix:* write a describing `alt` for each (these are last year's crossover photos — describe who/what, as the `data-photo="hall"` image already does well: *"The congregation gathered in the brick hall facing the stage and wooden cross"*), or `alt=""` if genuinely decorative.

**J3-F21 · P1 · 18 of 19 images bypass the CDN and load from a folder named "(demo)".** `New Year's Page/index.html` — 18 `src` values point at `/New Year's Page/KP2 Birmingham Crossover (demo)/assets/media/…`; only 1 CDN reference exists on the page. This violates the project's documented hard constraint (media from `kp2-website-pz.b-cdn.net/media/`), serves unoptimised originals from the Netlify origin with no edge caching, and the path contains spaces and parentheses that must survive URL-encoding on every request. With the event a week out this is the page's main performance exposure. *Fix:* move these photos into the bunny zone and convert all 18 to the `data-photo` mechanism that already works (`app.js:105-106` + `CONFIG.photos` in `config.js`), which handles `encodeURIComponent` correctly.

**J3-F22 · P1 · The one `data-photo` image has no `src` fallback.** `New Year's Page/index.html` — `<img data-photo="hall" alt="…" style="object-position:center 30%">` ships with no `src`. If `app.js` fails, is blocked, or `CONFIG.photos.hall` is missing, the element renders as an empty box with alt text and no image, and there is no `loading`/`width`/`height` either. *Fix:* give it a real `src` pointing at the CDN URL as the baseline and let JS only override it; add `loading="lazy"` plus `width`/`height`.

**J3-F23 · P1 · The bento zoom affordance is hover-only; keyboard users never see it.** `New Year's Page/assets/css/glow.css:229-230` — `.bento .zoom{transform:scale(0) rotate(-90deg)}` and `.bento .photo:hover .zoom{transform:none}`. The sibling rule on line 228 correctly handles both states for the caption (`.bento .photo:hover figcaption,.bento .photo:focus-visible figcaption`), but `.zoom` omits `:focus-visible`. A keyboard user focusing a photo sees the caption appear but not the zoom indicator, and under `prefers-reduced-motion` the button stays at `scale(0)` permanently because the reduced-motion block (282-288) does not reset it. *Fix:* change to `.bento .photo:hover .zoom,.bento .photo:focus-visible .zoom{transform:none}` and add `.bento .zoom{transform:none}` inside the reduced-motion block.

**J3-F24 · P2 · No `<main>` landmark and no skip link.** `New Year's Page/index.html` — `<main>` 0, skip 0 (`<header>` 1, `<nav>` 2, `<footer>` 1 are present). *Fix:* wrap the home view in `<main id="main">` and add the skip link; with the gate/home/form/tickets view switching, point the skip link at whichever view is live.

**J3-F25 · P2 · 36 keyframe animations.** `styles.css` 20 + `glow.css` 16. Users who have not set `prefers-reduced-motion` — the majority — get all 36 families, several infinite (`twinkle`, `bob`, `spin`, `marquee`, `nudge`, `float`, `pinBob`, `pulse`, `march`), on mid-range phones a week before the event. This is a battery and jank cost, not only a taste question. *Fix:* keep the countdown (`cdIn/cdFloat/cdBump/dgIn/dgOut`) as the one authored moment and the gate's `nudge` as the slider affordance; retire the infinite ambient loops (`twinkle`, `bob`, `spin`, `marquee`, `float`, `pinBob`, `march`, `pulse`, `stripes`).

**J3-F26 · P2 · `--mint #2EC4A0` pin icon stroke = 2.09:1 on its white chip.** `New Year's Page/KP2 Birmingham Crossover (demo)/index.html:78` and anywhere `stroke="#2EC4A0"` sits on `#fff`. Fails the 3:1 non-text contrast requirement; the location pin — a wayfinding glyph for the venue — is barely visible. *Fix:* darken to approximately `#15836A` (clears 3:1 on white) or set the stroke to `var(--ink)`.

**J3-F27 · P2 · Add-to-calendar exports an unconfirmed end time.** `New Year's Page/assets/js/config.js` — `endUTC: Date.UTC(2027,0,1,0,30,0)` with the in-file comment `"⚠ PLACEHOLDER: confirm the finish time"`. Everyone who taps Add to calendar gets 00:30 as the finish. With the service a week away this ships a wrong commitment into attendees' calendars. *Fix:* confirm the actual finish time with the team and replace the value before the event.

**J3-F28 · P3 · No `required` attributes — validation is JS-only.** `New Year's Page/index.html` — 0 `required` across 5 visible inputs. If `app.js` fails to load, the form submits empty with no browser-level guard, and Sam gets no "required" announcement on focus. *Fix:* add `required` to the genuinely mandatory fields as a baseline; keep the richer JS validation layered on top (it is already good).

**J3-F29 · P3 · `role="timer"` accessible name changes every second.** `app.js:248-249` rewrites `#count`'s `aria-label` on each tick. `role="timer"` implies `aria-live="off"` so most screen readers stay quiet, but some (NVDA in certain configurations) announce on accessible-name change, which would mean a once-per-second interruption. *Fix:* keep the per-tick label for on-demand reading but throttle rewrites to once per minute above the 1-minute mark, writing seconds only inside the final minute.

### Sam red flags (Crossover)
- `"Sign up free"` — the control Sam most needs — renders white on pink at **3.33:1**; a low-vision user cannot read the primary CTA.
- Three `<h1>`s, one of them blank (`#tkTitle`, line 356), so the heading list is unreliable.
- 5 photos announce as filenames (`1000487450.jpg`) instead of descriptions.
- `.bento .zoom` never appears on `:focus-visible`, so a keyboard user has no visible cue that a photo opens.
- No `<main>` and no skip link — the gate, nav and chips must be traversed before content.
- *Credit where due:* the lightbox (Enter/Space/Esc/arrows/trap/focus-return) and the countdown's live `aria-label` both work correctly. Sam can use the photo viewer here and nowhere else on the site.

### Riley red flags (Crossover)
- 18 of 19 photos load from a path containing spaces and parentheses — `…/KP2 Birmingham Crossover (demo)/assets/media/…` — one encoding slip and the page is imageless a week before the event.
- `<img data-photo="hall">` has **no `src`**: block JS and that image is permanently blank.
- Add-to-calendar writes a finish time the config file itself flags as a placeholder.
- No `required` attributes: with JS blocked, the booking form posts empty.
- Under `prefers-reduced-motion`, `.bento .zoom` is frozen at `scale(0)` — invisible forever, because the reduced-motion block does not reset its transform.
- `?cdtest=15` / `?cdtest=m15` skews the clock from a URL parameter; harmless but it means a shared link can show a visitor a fake countdown.

---

# D. HOPE REMAINS — `hope-remains.html` → 8.1/10 (26/32, 8 scored)

Heuristics: status 3 · real-world 3 · control **4** · consistency **4** · error-prevention **n/a** (no forms, inputs or destructive actions — verified 0 `<form>`, 0 `<input>`) · recognition 3 · flexibility 3 · minimalist **4** · error-recovery **n/a** (no async operations or error paths) · help 2

### Measured evidence
- **Headings: 1 × `<h1>`, 5 × `<h2>`, 17 × `<h3>`, 17 × `<h4>`, 2 × `<h5>` — correctly ordered, no skips.**
- **Landmarks: `<main>` 1, `<nav>` 1, `<header>` 1, `<footer>` 1, `<section>` 6, `<article>` 1 — full set. SKIP LINK: 1 (the only page on the site that has one).**
- Focus: `:124` global `:focus-visible{outline:3px solid var(--gold-2);outline-offset:3px;border-radius:6px}` plus `:129` `.skip:focus-visible{translate:-50% 0}`.
- **Focus ring contrast: `--gold-2 #ffd877` on `--night #060f26` = 13.89:1, on `--navy #0b1c3f` = 12.25:1 — passes emphatically.** One exception: on the single `background:var(--ice)` section, `#ffd877` on `#bcd6ff` = **1.08:1 — invisible** (see J3-F32).
- **Reduced motion — the best implementation on the site.** `:719-727`: kills all animation/transition/`scroll-behavior`, `display:none` on `.stage-open`/`.stage-dim`/`.snow`, forces `.hero-copy > *`/`.hero-poster`/`[data-r]`/`[data-stagger] > *` to `opacity:1;transform:none`, hides `.progress`, resets `.hw-ink{clip-path:none}` so the handwritten letter lands fully written, and removes `.hw-pen`. JS mirrors it at `:1246-1254` with a `requestAnimationFrame` **safety net** (`lightUp()`) so the page never stays dark if anything throws.
- **Alt coverage: 30/30** (2 `alt=""` decorative). `loading="lazy"`: 27/30.
- Text contrast, all computed and all passing: `--ice #bcd6ff` on night **12.86:1** / navy **11.34:1**; `--muted #9fb6dd` on night **9.25:1** / navy **8.15:1**; `--cream #eaf2ff` on night **16.89:1** / navy **14.89:1**; `--gold #f5b02a` on night **10.08:1** / navy **8.89:1**; white on `--blue #1f6fe0` **4.76:1**; `#060f26` on gold **10.08:1**. `--blue` (3.99:1 on night) is used **only in `conic-gradient` decoration** at lines 482 and 508, never as text — verified, so not a finding.
- **Type floor violations:** `font:600 10px/1` ×2 (`.nav-brand .nb span` line 168, and line 333's section label) at `letter-spacing:.22em` uppercase; `font:700 10.5px` ×1; `font:800 11px` ×1; `font:700 12px` ×3; `font:800 12.5px`, `font:700 12.5px`, `font-size:12.5px` ×2 (`.cast-bio` 500, `.ens-card .r` 514, `.crew-role` 639); `font-size:12px` ×2; `font-size:13px` ×2.
- Assets: **1 stylesheet, 0 external scripts.** 2 `<button>`, 19 `<a href>`, **0 `onclick`**.
- `no-referrer` meta: **absent** despite CDN images.
- `lang="en-GB"`, no zoom lock.
- 17 × `<h4>` suggests deep cast/crew listings; `.cast-bio{max-width:24ch}` — narrow but these are names/roles, not prose.

### Strengths
1. **The only page on the site with a working skip link**, and it has the full landmark set (`main`/`nav`/`header`/`footer`) plus a correctly ordered single-h1 heading tree.
2. **Best-in-class `prefers-reduced-motion` handling** — it does not merely stop animation, it reasons about end states: reveals forced visible, `clip-path` reset so the handwritten letter lands complete, the pen removed, decorative stage/snow layers hidden, and a JS safety net that lights the page even if the script throws.
3. **100% alt coverage across 30 images, 27 lazy, zero `onclick`, one stylesheet, no external scripts** — and every text colour pair passes AA body by a wide margin (lowest text pair measured: 8.15:1).

### Minor-change list (8/10 → minor)

**J3-F30 · P2 · Text below the readable floor: 10px and 10.5px uppercase at .22em tracking.** `hope-remains.html:168` (`.nav-brand .nb span`, `font:600 10px/1`), `:333` (section label, `font:700 10.5px`, `letter-spacing:.22em`, uppercase). At 10px with heavy tracking this is near-illegible on a phone even for full-sighted users and does not survive 200% zoom gracefully. *Fix:* raise both to a 12px minimum and reduce tracking to `.12em`; if the label must stay small, drop the uppercase transform, which costs more legibility than the size does.

**J3-F31 · P2 · Missing `no-referrer` meta despite CDN images.** `hope-remains.html` head — 0 occurrences, while the page loads bunny CDN media. Per the project's hard constraint, local preview on 127.0.0.1 is refused. *Fix:* add `<meta name="referrer" content="no-referrer">`, matching `New Year's Page/index.html:8`.

**J3-F32 · P2 · Focus ring is invisible on the one light section.** `hope-remains.html:124` — `--gold-2 #ffd877` measures 13.89:1 on `--night` but **1.08:1 on `background:var(--ice) #bcd6ff`**. Any focusable element inside that ice-ground section has an effectively invisible ring. *Fix:* scope a darker ring inside it, e.g. `.ice-section :focus-visible{outline-color:#0b1c3f}` (`#0b1c3f` on `#bcd6ff` = 11.34:1).

**J3-F33 · P3 · Secondary text at 12–12.5px across cast, ensemble and crew listings.** `:500` `.cast-bio`, `:514` `.ens-card .r`, `:639` `.crew-role`, `:314` `.hero-poster figcaption` (12px). Readable but at the floor, and these are the names of real people in the production. *Fix:* raise to 13–14px; `--muted #9fb6dd` at 8.15:1+ has contrast headroom to spare, so size is the only lever needed.

**J3-F34 · P3 · 17 `<h4>` siblings under 17 `<h3>`.** Heading order is correct, but a flat run of 34 headings at two levels makes heading-list navigation long. *Fix:* group cast/ensemble/crew under a named `<section aria-labelledby>` each so Sam can skip a whole block by landmark rather than stepping through 34 headings.

### Sam red flags (Hope Remains)
- 10px / 10.5px uppercase labels at `.22em` tracking (lines 168, 333) are hard to resolve at any zoom level.
- Focus ring `#ffd877` drops to **1.08:1** inside the `--ice` section — focus is lost there.
- 34 headings at h3/h4 in an undifferentiated run makes heading navigation slow.
- *Credit:* this is the one page where Sam gets a skip link, a full landmark set, a clean heading tree, 100% alt coverage, and a reduced-motion mode that leaves no content hidden.

### Riley red flags (Hope Remains)
- Local preview shows zero images — `no-referrer` is missing and bunny refuses the Referer from 127.0.0.1.
- `--blue #1f6fe0` sits in the token block at 3.99:1 on night; it is currently gradient-only, but nothing stops a future edit from using it as text.
- *Credit:* the reduced-motion path was clearly tested — the `clip-path:none` and `.hw-pen{display:none}` resets are exactly the end-state bugs Riley would hunt for, and they are already fixed.

---

# E. GALLERY HUB — `Gallery-Navigation.html` → 4.4/10 (16/36, 9 scored)

Heuristics: status 1 · real-world 3 · control 1 · consistency 1 · error-prevention 2 · recognition 3 · flexibility **0** · minimalist 3 · error-recovery **n/a** (no inputs or validation despite 3 `<form>` elements — they contain 0 inputs) · help 2

### Measured evidence
- **Headings: 3 × `<h1>` (one inside each modal) and 3 × `<h3>` card titles that appear BEFORE them in document order. No page-level heading at all.**
- **Landmarks: `<main>` 0, `<nav>` 0, `<header>` 0.** Only `<footer>` 1, `<section>` 1. **Skip link: 0.**
- **`:focus-visible`: 0. `aria-*`: 0. `role=`: 0. `tabindex`: 0.** Nothing authored.
- **Modal implementation (lines 444-458):** `openModal(id)` sets `display:"flex"`; `closeModal(id)` sets `display:"none"`; `window.onclick` closes on backdrop click. **No Esc handler. No focus moved into the dialog. No focus trap. No focus return. No `role="dialog"`. No `aria-modal`. No `inert`/`aria-hidden` on the background** — Tab walks straight out behind the overlay.
- **Close control: `<span class="close" onclick="closeModal('modal1')">&times;</span>`** — `color:#aaa; float:right; font-size:28px`, no width/height. Measured **`#aaa` on `#fefefe` = 2.30:1 (fails AA body 4.5 and non-text 3:1)**; hit area ≈ **17 × 33px (under 44×44)**; and being a `<span>` with no `tabindex` or `role`, **it is not focusable or activatable by keyboard at all.**
- **3 `<form>` elements containing 0 `<input>`** — `<form class="modal-content">` used purely as a dialog box.
- Text contrast: `#6b7280` on `#f9fafb` = **4.63:1 (passes, narrowly)**; `#6b7280` on `#fefefe` = **4.79:1 (passes)**; `#1f2937` on `#f9fafb` = **14.05:1 (passes)**; `#750c83` on `#f3e5f5` = **8.11:1 (passes)**; white on `#750c83` = **9.83:1**, on `#5a0a68` = **12.51:1 (passes)**. **`#c084fc` on `#750c83` = 3.72:1 — fails AA body, passes large only.**
- `.btn--back-home`: `padding:8px 18px; font-size:14px` → height ≈ **35px, under 44×44**.
- `.modal-btn`: `padding:12px 24px; font-size:15px` → ≈ 44px tall, acceptable.
- `.card-button`: `width:100%`, `background:none`, `border:none` wrapping the card — large target, good.
- Alt coverage: **3/3.** 0 `loading="lazy"` (only 3 images — acceptable).
- **`prefers-reduced-motion`: 0.**
- 3 breakpoints (1200 / 768 / 480). 13,974 bytes, 0 external stylesheets, 0 external scripts. `lang="en"`, no zoom lock.
- **Broken reference:** none originating here, but it is the entry point to pages that carry 93 broken refs.

### Strengths
1. **Mechanically the lightest page on the site** — 14 KB, zero external stylesheets, zero external scripts, no fonts, no frameworks.
2. **3/3 alt coverage** and plain, literal card labels ("Sunday Service Gallery", "Midweek Service Gallery", "Special Events & Services") — a first-time visitor reads them correctly.
3. The `.card-button` wrapper makes the whole card a single `width:100%` target, which is the right call for thumbs — and the body/ink text pairs (`#1f2937` at 14.05:1, `#6b7280` at 4.63:1) both pass AA.

### Rework list (below 8 → detailed)

**J3-F35 · P0 · The modal close control is keyboard-unreachable and fails contrast.** `Gallery-Navigation.html:375, 396, 417` — `<span class="close" onclick="closeModal('modalN')">&times;</span>`. A `<span>` with no `tabindex`, no `role`, no key handler: **not in the tab order and not activatable by keyboard.** Measured **`#aaa` on `#fefefe` = 2.30:1** (needs 4.5:1 as text, 3:1 as a control) and a hit area of roughly **17 × 33px** against the 44×44 floor. Combined with J3-F36 there is no keyboard way out of the dialog. *Fix:* replace with `<button type="button" class="close" aria-label="Close">` styled to **44×44 minimum** with `color:#1f2937` (**14.05:1**).

**J3-F36 · P0 · Modal has no Esc, no focus management and no focus trap.** `Gallery-Navigation.html:444-458`. Opening sets `display:"flex"` and nothing else: focus stays on the card button behind the overlay, Tab walks out into the page behind it, Esc does nothing, and on close focus is not restored. There is no `role="dialog"`, no `aria-modal="true"`, and the background is not `inert`. Sam is never told a dialog opened. *Fix:* on open — set `role="dialog" aria-modal="true" aria-labelledby="<heading id>"`, store `document.activeElement`, move focus to the dialog's first control, and set `inert` on the page wrapper; add a `keydown` Esc handler and a Tab cycle; on close — clear `inert` and restore the stored element. The working reference is already in the repo at `New Year's Page/assets/js/app.js:698-730`.

**J3-F37 · P1 · Three `<h1>` elements and no page heading.** `Gallery-Navigation.html` — one `<h1>` per modal (3 total), preceded in document order by 3 `<h3>` card titles. The page itself has no top-level heading, and Sam's heading list opens with level-3 entries followed by three level-1s. *Fix:* add one page `<h1>` ("Photo galleries"), demote the three modal headings to `<h2>`, and re-level the card titles to `<h3>` beneath the page h1 so order is monotonic.

**J3-F38 · P1 · No landmarks at all except `<footer>`.** `Gallery-Navigation.html` — `<main>` 0, `<nav>` 0, `<header>` 0, skip link 0. Sam has no way to jump to content or navigation. *Fix:* wrap the card grid in `<main id="main">`, put the back-home link in `<nav aria-label="Breadcrumb">`, and add a skip link.

**J3-F39 · P1 · Zero authored focus styling.** `Gallery-Navigation.html` — 0 `:focus-visible` rules. Every control falls back to the browser default ring, which differs per browser and is easily lost against the `#f9fafb` ground. *Fix:* add `:focus-visible{outline:3px solid #750c83;outline-offset:3px}` — measured **9.83:1 against white, 8.11:1 against `#f3e5f5`**, well clear of 3:1.

**J3-F40 · P1 · `#c084fc` on `#750c83` = 3.72:1 — fails AA body.** `Gallery-Navigation.html`, the accent text on the purple ground. Passes only if rendered at large-text size (≥24px, or ≥18.66px bold). *Fix:* lighten the accent to approximately `#E0BBFF` (clears 4.5:1 on `#750c83`), or confirm every use is large text and document it.

**J3-F41 · P2 · `.btn--back-home` is 35px tall — under the 44×44 touch floor.** `Gallery-Navigation.html`, `padding:8px 18px; font-size:14px`. It is the page's only escape route back to the homepage and it is the smallest target on it. *Fix:* raise to `min-height:44px` with `padding:12px 18px`.

**J3-F42 · P2 · `<form>` used as a modal container.** `Gallery-Navigation.html:374, 395, 416` — `<form class="modal-content">` with **0 inputs and no `action`**. Screen readers announce a form region with nothing in it, and an Enter keypress inside it can trigger a spurious submit/navigation. *Fix:* change the three `<form>` elements to `<div>`.

**J3-F43 · P2 · No `prefers-reduced-motion` block.** `Gallery-Navigation.html` — 0 occurrences, while `.modal-btn` and `.btn--back-home` both carry `transition`. *Fix:* add the standard `@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`.

**J3-F44 · P3 · No visibility that a dialog opened.** `Gallery-Navigation.html:445` — `openModal` changes only `display`. There is no announcement, no active state on the originating card, and no indication of position. *Fix:* covered mechanically by J3-F36's `role="dialog"` + focus move; additionally mark the originating `.card-button` with `aria-expanded`.

### Sam red flags (Gallery hub)
- Opening any of the three gallery cards puts Sam in a dialog with **no announcement, no focus move, no Esc and no reachable close control** — the `<span class="close">` is not in the tab order at all.
- Tab from inside the open modal walks out behind the overlay into page content that is still focusable (no `inert`, no `aria-hidden`).
- Three `<h1>`s preceded by three `<h3>`s, and no page-level heading.
- No `<main>`, no `<nav>`, no skip link — zero landmark navigation.
- Zero `:focus-visible` rules: the focus indicator is whatever the browser supplies, against a `#f9fafb` ground.

### Riley red flags (Gallery hub)
- Open a modal, press Esc — nothing happens. Press Tab repeatedly — focus disappears behind the overlay and activating a hidden link navigates away from under the open dialog.
- `window.onclick` is assigned directly (not `addEventListener`), so any later script that also sets `window.onclick` silently destroys backdrop-dismiss, leaving the modal with *no* mouse exit either.
- Three `<form>` elements with no `action` and no inputs: pressing Enter inside one can trigger a navigation the author never intended.
- `.close` at `#aaa` on `#fefefe` (2.30:1) is hard to even locate with a mouse, let alone activate.

---

# F. ALBUM SELECT — `Gallery-Selection/Sunday-Service-Album-Select.html` → 3.3/10 (12/36, 9 scored)

Representative of 3 (`Sunday-Service-Album-Select.html`, `Midweek-Service-Selection.HTML`, `Events-selection.HTML`).

Heuristics: status 1 · real-world 2 · control 1 · consistency **0** · error-prevention 2 · recognition 2 · flexibility **0** · minimalist 2 · error-recovery **n/a** (37 `<form>` elements but 0 inputs, no validation surface) · help 2

### Measured evidence
- **Headings: 37 × `<h1>`, 37 × `<h3>`, 6 × `<h2>`.** Thirty-seven top-level headings on one page — one per modal.
- **37 `<form>` elements containing 0 `<input>`** — the same forms-as-dialogs pattern as the hub, multiplied.
- **Landmarks: `<main>` 0, `<nav>` 0, `<header>` 0.** `<footer>` 1, `<section>` 1. Skip link 0.
- **`:focus-visible`: 0. `aria-*`: 0. `role=`: 0. `tabindex`: 0.** 76 `onclick` handlers.
- **Alt coverage: 37/37 — but all 37 are the identical string `alt="Event"`.** Sam gets 37 images named "Event" with no way to distinguish albums.
- **`loading="lazy"`: 0 of 37 images.** 61,485 bytes of HTML; 0 external stylesheets.
- Same modal defects as E: no Esc, no `role="dialog"`, no focus move/trap/return, background stays focusable, `<span class="close">` at **`#aaa` on `#fefefe` = 2.30:1**, ≈17×33px, not focusable.
- Same `#c084fc` on `#750c83` = **3.72:1** accent failure. Body pairs pass: `#1f2937` on `#f9fafb` **14.05:1**, `#6b7280` on `#f9fafb` **4.63:1**.
- **Broken references originating here:** `/Album-gallery.html` (8 refs across the 3 album-select pages — file does not exist); `\Album-gallery-SS\Album-gallerySS-4.HTML` at **line 567** — **Windows backslash separators in an `href`**, which no web server will resolve; and in the sibling `Events-selection.HTML`, lines 767-768 point at `/Album-gallery-Event-Services/JuneFasting-W4-Midweek.HTML` and `…-Weekday.HTML`, neither of which exists.
- **`<title>KP2 Birmingham Website</title>`** — shared verbatim with 2 other pages.
- `prefers-reduced-motion`: 0. 3 breakpoints. `lang="en"`, no zoom lock.

### Strengths
1. **Every one of the 37 images carries an `alt` attribute** — the mechanism is wired even though the value is wrong, so fixing it is a content pass, not a markup rewrite.
2. **Zero external stylesheets and scripts** — the page is self-contained and fast to parse.
3. Body text contrast is sound (`#1f2937` at **14.05:1**, `#6b7280` at **4.63:1**), and the card-button wrapper gives each album a large tap target.

### Rework list (below 8 → detailed)

**J3-F45 · P0 · 37 `<h1>` elements on one page.** `Gallery-Selection/Sunday-Service-Album-Select.html` (and both sibling select pages). Sam's heading list returns 37 level-1 headings; heading navigation is useless, and there is no single page heading. *Fix:* one `<h1>` for the page ("Sunday service albums"), demote all 37 modal headings to `<h2>`, and level the 37 card titles as `<h3>`.

**J3-F46 · P0 · All 37 images share `alt="Event"`.** Same file. Sam hears "Event, image" 37 times and cannot tell 4 January from 12 October. *Fix:* set each `alt` to the album's own date/occasion — e.g. `alt="Sunday service, 4 January 2026"` — or, since each card already has a visible text title, set `alt=""` and let the title be the accessible name. Either is correct; the current identical string is the one option that is not.

**J3-F47 · P0 · Modal is keyboard-inaccessible — no Esc, no focus management, close control not focusable.** Same file, 37 instances. Identical to J3-F35/J3-F36: `<span class="close">` at **2.30:1** and ≈17×33px, not in the tab order; no `role="dialog"`, no `aria-modal`, no focus move, no trap, no return, background not `inert`. *Fix:* same remedy as J3-F36 — port the working pattern from `New Year's Page/assets/js/app.js:698-730` and apply it once to a shared handler rather than 37 times.

**J3-F48 · P0 · 37 full-size images with no lazy loading.** Same file — `loading="lazy"` count is 0. Every album cover downloads on first paint before the visitor has chosen anything. *Fix:* add `loading="lazy"` and `decoding="async"` to all 37, plus `width`/`height` to reserve layout, and request CDN-resized covers rather than originals.

**J3-F49 · P1 · Broken link: backslash path separators.** `Gallery-Selection/Sunday-Service-Album-Select.html:567` — `<a href="\Album-gallery-SS\Album-gallerySS-4.HTML" class="modal-btn">Open</a>`. Backslashes are not path separators in a URL; this link is dead on any web server. *Fix:* `href="/Album-gallery-SS/Album-gallerySS-4.HTML"`.

**J3-F50 · P1 · Broken link: `/Album-gallery.html` (8 references).** Across all three album-select pages. The target does not exist anywhere in the project (verified). *Fix:* repoint each to the intended album page, or remove the control — a visible "Open" button that 404s is worse than no button.

**J3-F51 · P1 · Broken links: two June-fasting albums.** `Gallery-Selection/Events-selection.HTML:767-768` — `/Album-gallery-Event-Services/JuneFasting-W4-Midweek.HTML` and `JuneFasting-W4-Weekday.HTML`; neither file exists. *Fix:* create the two album pages or remove the two "Midweek Service" / "Weekday Service" buttons from that modal.

**J3-F52 · P1 · No landmarks and no focus styling.** Same file — `<main>` 0, `<nav>` 0, `<header>` 0, skip 0, `:focus-visible` 0. *Fix:* as J3-F38/J3-F39 — add `<main id="main">`, a skip link, a breadcrumb `<nav>`, and `:focus-visible{outline:3px solid #750c83;outline-offset:3px}` (**9.83:1** on white).

**J3-F53 · P2 · 37 `<form>` elements with no inputs and no action.** Same file. 37 empty form regions announced to screen readers, each able to swallow an Enter keypress. *Fix:* change all 37 to `<div>`.

**J3-F54 · P2 · `#c084fc` on `#750c83` = 3.72:1.** Same accent failure as the hub. *Fix:* lighten to approximately `#E0BBFF`.

**J3-F55 · P2 · Duplicate `<title>`.** `<title>KP2 Birmingham Website</title>`, shared with 2 other pages. Browser tabs, history and bookmarks are indistinguishable. *Fix:* `"Sunday service albums · Galleries · KP2 Birmingham"` and equivalents for the siblings.

**J3-F56 · P3 · No `prefers-reduced-motion` block.** Same file, 0 occurrences, with transitions on `.modal-btn`. *Fix:* add the standard reduce block.

### Sam red flags (Album select)
- **37 `<h1>`s** — heading navigation returns 37 identical-level entries and no page heading.
- **37 images all named "Event"** — no way to identify which album is which.
- Thirty-seven dialogs, none of which announce themselves, trap focus, respond to Esc, or expose a focusable close control.
- No `<main>`, no `<nav>`, no skip link, no `:focus-visible` — zero landmark and zero focus affordance.
- Three visible "Open" buttons lead to files that do not exist (`/Album-gallery.html` ×8, two June-fasting albums), so Sam commits a navigation and lands on a 404.

### Riley red flags (Album select)
- `href="\Album-gallery-SS\Album-gallerySS-4.HTML"` (line 567) — a Windows path shipped as a URL; dead on every server.
- 8 "Open" buttons point at `/Album-gallery.html`, which is not in the repo.
- 37 full-size covers load before any choice is made; on a phone the page is heavy before it is useful.
- 37 `<form>` elements with no `action`: Enter inside any of them can navigate unexpectedly.
- `<title>` is identical to two other pages — open three tabs and they are indistinguishable.

---

# G. ALBUM PAGE — `Album-gallery-SS/Album-gallerySS-1.HTML` → 2.0/10 (8/40)

Representative of 75.

Heuristics: status **0** · real-world 2 · control 2 · consistency **0** · error-prevention **0** · recognition 2 · flexibility **0** · minimalist 1 · error-recovery **0** · help 1

> This score reflects keyboard, screen-reader, mobile and mechanical health only. A sighted mouse user on fast broadband gets a clean, legible photo grid.

### Measured evidence
- **No `lang` attribute** (`<html>` bare) and a **UTF-8 BOM** at byte 0.
- **Headings: 1 × `<h2>`, no `<h1>`.**
- **`:focus-visible`: 0. `aria-*`: 0. `role=`: 0. `tabindex`: 0.** 94 `onclick` handlers.
- **Alt coverage: 181 `<img>`, 91 with `alt`, 90 with none at all.** The 91 that have one are all the identical string `alt="Service Photo"`. The 90 with no `alt` are the modal slideshow copies (`<img src="…" style="width:100%">`).
- **Image weight — measured from the local mirror:** the album's source folder (`C:\HTML Files\KP2-web-media\media\Service photos\Sunday Photos\Sunday 04.01.2026\`) holds **90 files, 49.9 MB, averaging 0.55 MB each**. The page references **90 unique CDN URLs twice each = 180 image requests** (thumbnail grid + modal slides), with **no resize query string, `loading="lazy"` count 0, and no `width`/`height`**. `.mySlides{display:none}` does not prevent fetching. **Total ≈ 99.8 MB per page load.**
- **The lightbox cannot be opened by keyboard.** Thumbnails are `<img class="demo" onclick="openModal();currentSlide(N)" alt="Service Photo">` — no `tabindex`, no `role="button"`, no key handler, so they are **not in the tab order**. Esc (line 1165-1168) and ArrowLeft/ArrowRight (1172-1180) *are* wired and work — but only in a state Sam can never enter.
- **Modal controls are non-focusable by construction:** `:634` `<span class="close cursor" onclick="closeModal()">&times;</span>` (a span); `:1087` `<a class="prev" onclick="changeSlide(-1)">❮</a>` and `:1088` `<a class="next" onclick="changeSlide(1)">❯</a>` — **anchors with no `href`, which are not focusable.**
- Modal has **no `role="dialog"`, no `aria-modal`, no focus trap, no focus return.**
- Touch targets: `.close` — `font-size:35px` glyph, no declared box ≈ **21 × 41px**, positioned `top:10px; right:25px` (top corner, out of thumb reach). `.prev`/`.next` — `padding:16px; font-size:20px` ≈ **42 × 52px** (width marginally under 44), pinned to `left:0`/`right:0` at `top:50%`.
- **`.btn--download`: `position:fixed; bottom:27px; left:calc(46%)` with no `transform:translateX(-50%)`, no `max-width`, and no media-query override** (verified: no `.btn--download` rule inside any `@media` block). At `padding:16px 32px 15px 20px; font-size:16px` the control is ≈215-230px wide and starts at 165.6px on a 360px viewport → **overflows the right edge by roughly 20-35px**. It is also a fixed overlay permanently occupying the thumb zone with **no dismiss**.
- **"Download all photos" (`:353`, handler `:1184`) has no feedback of any kind.** It iterates `.gallery-row .demo` (90 images) with `await fetch` **sequentially**, zipping in memory — roughly **50 MB downloaded and ~100 MB peak memory**. No `disabled` state, no progress, no size warning, no confirmation, and failures go to `console.error` only (`:1196`). The button stays clickable, so repeated taps launch concurrent 90-request loops.
- **`External_demo.css` 404 on every load** (`:6`) — confirmed: `find . -iname "External_demo.css"` returns **0** results. The page renders off an inline `<style>`.
- **`<style>` block placed inside `<body>`** (line 19) — invalid document structure.
- **5 stylesheets / 2 scripts, all render- or parser-blocking in `<head>`:** JSZip 3.10.1 and FileSaver 2.0.5 from cdnjs (no `defer`), **two duplicate Google `Material+Symbols+Outlined` requests for the same `person` icon** (lines 9 and 10, differing only in axis ranges), Oswald, and the full FontAwesome 4.7.0 stylesheet.
- **`prefers-reduced-motion`: 0** (one `fade-up` keyframe, unguarded).
- Contrast — the few pairs present all pass: `#f2f2f2` on `#000` = **18.76:1**; `#999` on `#000` = **7.37:1**; white on `#3d2544` = **13.58:1**; white on `rgb(115,16,118)` = **10.17:1**.
- **`<title>Service Gallery</title>`** — shared verbatim with **58 other pages**.
- `<main>` 0, skip link 0. 4 breakpoints (1200/800/768/500). `.column{width:50%}` at 768, `width:100%` at 500.

### Strengths
1. **Esc and arrow-key handlers are already written** (lines 1165-1180) and correct — the modal's keyboard *behaviour* exists; only its keyboard *entry point* is missing, which makes this a much smaller fix than it appears.
2. **Every colour pair on the page passes AA comfortably** (lowest measured: `#999` on `#000` at 7.37:1), and the dark modal ground with `#f2f2f2` counter text at 18.76:1 is genuinely readable.
3. The responsive grid is real — 4 breakpoints collapsing `.column` from 50% to 100% at 500px — so the layout itself adapts to a phone even though its payload does not.

### Rework list (below 8 → detailed)

**J3-F57 · P0 · The lightbox cannot be opened, or operated, by keyboard.** `Album-gallery-SS/Album-gallerySS-1.HTML` ×75 pages. Thumbnails are `<img onclick=…>` with no `tabindex`/`role`/key handler (**0 `tabindex`, 0 `role` on the page**); the close control at `:634` is a `<span>`; prev/next at `:1087-1088` are **`<a>` elements with no `href`**, which are not focusable. The Esc and arrow handlers at `:1165-1180` work but guard `modal.style.display === "block"`, a state no keyboard user can reach. **Sam cannot view a single photograph.** *Fix:* wrap each thumbnail in `<button type="button" class="demo-btn">` (or add `tabindex="0" role="button"` plus an Enter/Space handler); convert `.close` to `<button type="button" aria-label="Close gallery">`; convert `.prev`/`.next` to `<button type="button" aria-label="Previous photo">`/`"Next photo"`. Then add `role="dialog" aria-modal="true"`, a focus trap, and focus return — the working implementation is in the same repo at `New Year's Page/assets/js/app.js:698-730`.

**J3-F58 · P0 · ~99.8 MB of images per page load.** Same file ×75. **90 unique CDN images, each referenced twice (180 requests), measured at 49.9 MB total / 0.55 MB average, with `loading="lazy"` = 0, no `width`/`height`, and no CDN resize parameters.** `.mySlides{display:none}` (line 148) does not stop the fetch. On a mid-range phone this is the single most severe defect on the site. *Fix:* three changes, in order of impact — (a) **stop duplicating**: build the modal slide from the clicked thumbnail's `src` at open time instead of shipping 90 hidden `<img>`s, halving requests immediately; (b) **lazy-load**: `loading="lazy" decoding="async"` plus `width`/`height` on every thumbnail; (c) **serve thumbnails at thumbnail size**: append bunny's resize query (e.g. `?width=400`) to grid images and reserve the original only for the opened slide.

**J3-F59 · P0 · "Download all photos" gives no feedback during a ~50 MB operation.** `:353` / handler `:1184-1200`. No `disabled` state, no progress indicator, no size warning, no confirmation; failures reach `console.error` only; the button remains clickable so repeat taps spawn concurrent 90-request loops; and the in-memory zip peaks near 100 MB, which will terminate the tab on most phones. *Fix:* on click — disable the button and swap its label to a live `aria-live="polite"` progress string ("Preparing 12 of 90…"); confirm first with the measured size ("This will download about 50 MB"); surface failed images in the UI rather than the console; re-enable on completion or error. Better still, generate the ZIP server-side (or at the CDN) and serve one URL.

**J3-F60 · P0 · 90 images with no `alt`, and the other 91 all say "Service Photo".** Same file ×75. Alt coverage 91/181; the 90 modal copies have no `alt` attribute at all, so screen readers fall back to reading CDN filenames (`image00001.jpeg`). The 91 thumbnails share one identical non-descriptive string, which is also the accessible name of each control once J3-F57 makes them buttons. *Fix:* give the modal copies `alt=""` (they duplicate the thumbnail and are decorative in context), and name each thumbnail control for what it does — `aria-label="Open photo 1 of 90"` — with the album date in the page heading so the context is available once rather than 90 times.

**J3-F61 · P0 · No `lang` attribute.** Same file — `<html>` with no `lang` (one of **75 pages of 86** in this state). Screen readers fall back to the system voice, mispronouncing English content for non-English default voices. *Fix:* `<html lang="en-GB">`.

**J3-F62 · P1 · `External_demo.css` 404s on every load.** `:6` `<link rel="stylesheet" type="text/css" href="External_demo.css">` ×75 pages. Confirmed absent from the project. A failed render-blocking stylesheet request on every album view, 75 pages over. *Fix:* delete the `<link>` from all 75 files (the inline `<style>` already supplies everything), or create the file and move the shared inline CSS into it — the latter also removes ~35 KB of duplicated inline CSS per page.

**J3-F63 · P1 · Fixed "Download all" button overflows narrow viewports and cannot be dismissed.** `.btn--download` — `position:fixed; bottom:27px; left:calc(46%)`, **no `transform:translateX(-50%)`, no `max-width`, no media-query override** (verified). On a 360px viewport it starts at 165.6px and runs ~215-230px wide, overflowing the right edge; it also permanently covers the bottom of the grid — the thumb zone — with no close control. *Fix:* `left:50%; transform:translateX(-50%); max-width:calc(100% - 32px)`, and below 500px make it a non-fixed button in the page flow (or collapse it to an icon button with an accessible label).

**J3-F64 · P1 · No `<h1>`; the only heading is a single `<h2>`.** Same file ×75. *Fix:* make the album's name and date the `<h1>` ("Sunday service · 4 January 2026") — which also supplies the per-photo context removed in J3-F60 and fixes the duplicate-title problem in J3-F67.

**J3-F65 · P1 · Zero authored focus styling.** Same file — `:focus-visible` count 0. Once J3-F57 makes the controls focusable they will have no visible indicator beyond the browser default, against a near-black modal ground. *Fix:* `:focus-visible{outline:3px solid #FFC93C;outline-offset:3px}` inside the modal (**gold on `#000` ≈ 13:1**) and `outline:3px solid #750c83` on the light grid (**9.83:1 on white**).

**J3-F66 · P1 · Two duplicate Google Material Symbols stylesheets for the same icon.** `:9` and `:10` both request `Material+Symbols+Outlined` with `icon_names=person`, differing only in axis ranges. Two render-blocking requests for one glyph, alongside the full FontAwesome 4.7.0 stylesheet for a single `fa-download` icon. *Fix:* delete one of the two Material Symbols links; replace the FontAwesome dependency with an inline SVG for the one download glyph, removing a whole render-blocking stylesheet.

**J3-F67 · P1 · `<title>Service Gallery</title>` shared with 58 other pages.** Same file. Tabs, history and bookmarks are indistinguishable across the entire gallery. *Fix:* `"Sunday service · 4 January 2026 · KP2 Birmingham"`, generated per album from the same source as the new `<h1>`.

**J3-F68 · P2 · JSZip and FileSaver block the parser in `<head>`.** `:13-14` — two cdnjs scripts with no `defer`, loaded on every album view for a feature most visitors never use. *Fix:* add `defer`, or load them on demand inside the download handler so the 90-image grid is not waiting on them.

**J3-F69 · P2 · `<style>` block inside `<body>`.** `:19`. Invalid placement; causes a style recalculation after body parsing begins. *Fix:* move it into `<head>`, or into the shared external stylesheet created in J3-F62.

**J3-F70 · P2 · Modal controls under the 44×44 touch floor and placed outside the thumb zone.** `.close` ≈ **21 × 41px** at `top:10px; right:25px`; `.prev`/`.next` ≈ **42 × 52px** pinned to the screen edges at `top:50%`. On a phone the close control is a small glyph in the far top corner. *Fix:* give all three `min-width:44px; min-height:44px` and, below 640px, move prev/next to the bottom of the viewport — the pattern already used on the crossover page at `styles.css:230`.

**J3-F71 · P2 · No `prefers-reduced-motion` block.** Same file — 0 occurrences, with a `fade-up` entrance animation on `.btn--download`. *Fix:* add the standard reduce block.

**J3-F72 · P3 · UTF-8 BOM at the start of the file.** Byte 0 of `Album-gallerySS-1.HTML`. Can emit a stray character before `<!DOCTYPE>` and push some browsers toward quirks mode. *Fix:* save as UTF-8 without BOM — **and verify CRLF line endings byte-for-byte afterwards**, per the project's documented gallery constraint (some of these files have previously been committed as 0-byte blobs after a careless write).

**J3-F73 · P3 · No `<main>` landmark and no skip link.** Same file ×75. *Fix:* wrap the gallery grid in `<main id="main">` and add the skip link.

### Sam red flags (Album page)
- **Sam cannot open a single photograph.** Thumbnails are `<img onclick>` with no `tabindex`, `role` or key handler; the close control is a `<span>`; prev/next are `<a>` with no `href`. Zero of the 90 photos are reachable.
- 90 images announce as CDN filenames (no `alt`); the other 91 all announce as "Service Photo".
- No `lang` → wrong pronunciation voice for the whole page.
- No `<h1>`, no `<main>`, no skip link, and a `<title>` identical to 58 other pages.
- Zero `aria-*` and zero `role` attributes on the entire document; the modal is not a dialog to any assistive technology.
- "Download all photos" is operable but reports nothing — Sam has no way to know whether a multi-minute job started, progressed or failed.

### Riley red flags (Album page)
- Tap "Download all photos" on a phone: ~50 MB fetched sequentially with no progress, ~100 MB peak memory, and the tab likely dies. The button stays enabled throughout, so impatient taps stack concurrent 90-request loops.
- A failed image fetch inside that loop is swallowed to `console.error` and the ZIP is delivered **silently incomplete** — the user gets 87 of 90 photos and is never told.
- Every page load requests `External_demo.css`, which does not exist — a guaranteed 404 on 75 pages.
- At 360px the fixed download button runs off the right edge (`left:calc(46%)` with no `translateX(-50%)` and no media override) and cannot be dismissed, permanently covering the grid.
- 180 image requests totalling ~99.8 MB with no lazy loading: refresh mid-scroll and the whole payload restarts.
- The page ships a BOM before `<!DOCTYPE>`.

---

# MECHANICS — Site-wide mechanical health → 2.8/10 (11/40)

Heuristics: status 1 · real-world 2 · control 1 · consistency 1 · error-prevention 1 · recognition 1 · flexibility **0** · minimalist 1 · error-recovery 1 · help 2

### Hard numbers

**`lang` attribute — 75 of 86 HTML files missing (87%).** Only these 11 have it: `Index.html`, `hope-remains.html`, `Gallery-Navigation.html`, `Redesign-Demo/index.html`, `New Year's Page/index.html`, `New Year's Page/KP2 Birmingham Crossover (demo)/index.html`, all 3 `Gallery-Selection/*`, and both `demos/KP2 Birmingham production add-on/*`. **Every one of the 75 album pages lacks it.**

**Duplicate `<title>` — 72 of 86 pages share a non-unique title:**
| Title | Pages |
|---|---|
| `Service Gallery` | **59** |
| `NYE Service` | 6 |
| `Sunday Services` | 4 |
| `KP2 Birmingham Website` | 3 |
Only 14 pages have a distinct title.

**Broken local references — 93 instances, verified** (resolving root-absolute paths against the project root):
| Reference | Count | Status |
|---|---|---|
| `External_demo.css` | **75** | File absent from project (`find -iname` → 0 results) |
| `/Album-gallery.html` | 8 | Absent; referenced from all 3 album-select pages |
| `Images/Favicon_and_Logo.ico` | 6 | Absent; `Album-gallery-NYE.HTML` + 5 `June_Fasting_2026/*` |
| `/Album-gallery-Event-Services/JuneFasting-W4-{Midweek,Weekday}.HTML` | 2 | Absent; `Events-selection.HTML:767-768` |
| `\Album-gallery-SS\Album-gallerySS-4.HTML` | 1 | Backslash separators; `Sunday-Service-Album-Select.html:567` |
| `assets/cast/timi-adelagun.jpg` | 1 | Absent; `demos/KP2 Birmingham production add-on/hope-remains.html:1047` |

*Two candidates I excluded as false positives after checking them:* `mapsUrl` (×5) is a `data-cfg-href` **attribute value**, not an href; `${imagePath}` (×1, `Valentine's-BASS2026.HTML:678`) is inside a **JS template literal**. Neither is a broken reference.

**Focus indicators — authored in 3 of 7 archetypes:**
| Archetype | `:focus-visible` | Ring colour | Measured vs ground |
|---|---|---|---|
| A Homepage | 1, **scoped to `.kp2r`** | `#FFC93C` | **1.45:1 on mist — FAIL** |
| B Redesign demo | 1, global | `#FFC93C` | **1.45:1 on mist — FAIL** |
| C Crossover | **6** (incl. slider, lightbox, zoomable) | `#3A5BFF` / `#FFC93C` | **4.83–11.66:1 — PASS** |
| D Hope Remains | 2 (incl. skip link) | `#ffd877` | **13.89:1 on night — PASS** (1.08:1 on the one ice section) |
| E Gallery hub | **0** | — | browser default |
| F Album select ×3 | **0** | — | browser default |
| G Album pages ×75 | **0** | — | browser default |
→ **78 of 86 files have no authored focus indicator**, and of the two archetypes that do have a global one, both use a gold that fails the 3:1 requirement on light grounds.

**Keyboard access to the primary interaction:**
- Crossover lightbox — **fully working** (open/Esc/arrows/trap/return).
- Gallery hub modal — no Esc, no focus management, close control not focusable.
- Album select modal ×37 ×3 pages — same.
- Album page lightbox ×75 — **cannot be opened at all**; Esc/arrows written but unreachable.
→ **Keyboard users can operate the photo galleries on 0 of the 78 gallery files.**

**`prefers-reduced-motion`:** honoured on `hope-remains.html` (most thorough), `Redesign-Demo/index.html`, `New Year's Page` (global `*` kill covering all **36 keyframes**), partially on `Index.html` (its own blocks yes; Elementor's `fadeIn*`/`coblocks-animation` library no). **Absent from all 78 gallery files.**

**Landmarks and skip links across 86 pages:** `<main>` present on **2** (hope-remains, Redesign-Demo). Skip link present on **1** (hope-remains).

**Alt coverage:**
| Page | imgs | with alt | missing | notes |
|---|---|---|---|---|
| `Index.html` | 27 | **27** | 0 | 6 decorative `alt=""` |
| `hope-remains.html` | 30 | **30** | 0 | 2 decorative |
| `Redesign-Demo/index.html` | 21 | **21** | 0 | 5 decorative |
| `Gallery-Navigation.html` | 3 | **3** | 0 | |
| `Sunday-Service-Album-Select.html` | 37 | 37 | 0 | **all identical `alt="Event"`** |
| `Midweek-Service-Selection.HTML` | 33 | 33 | 0 | |
| `Events-selection.HTML` | 14 | 14 | 0 | |
| `New Year's Page/index.html` | 20 | 15 | **5** | + 9 decorative |
| `Album-gallerySS-1.HTML` | 181 | 91 | **90** | the 91 all `alt="Service Photo"` |

**Asset weight:**
- `Index.html`: **43 stylesheets + 41 scripts**, all from `kp2-website-pz.b-cdn.net/media/`; **1 `defer`, 3 `async` → 37 parser-blocking**. Includes jQuery + jQuery Migrate, Google Maps `places.js`, moment + moment-timezone, handlebars, and **3 separate FontAwesome stylesheets**. ~30 filenames end `.js.download` (WordPress "Save Page As" artefacts) plus `iframe_api`, `js`, `js(1)`.
- Album pages ×75: **5 stylesheets / 2 parser-blocking cdnjs scripts**, **2 duplicate Material Symbols requests for one icon**, and **~99.8 MB of images** (90 unique × 2 references; measured 49.9 MB / 0.55 MB avg) with **0 lazy loading**.
- `hope-remains.html` and `Redesign-Demo/index.html`: **1 stylesheet, 0 external scripts** each.

**`<meta name="referrer" content="no-referrer">`** (required by project constraint on any page loading CDN media): present on `New Year's Page/index.html` and `Redesign-Demo/index.html`; **absent on `Index.html` and `hope-remains.html`**, both of which load CDN images.

**Zoom:** no page sets `maximum-scale` or `user-scalable=no` — **86/86 clean.**

### Strengths
1. **No page anywhere locks pinch-zoom** — all 86 ship `width=device-width, initial-scale=1` with no `maximum-scale` or `user-scalable=no`.
2. **The repo already contains correct implementations of everything it is missing**: an accessible modal (`New Year's Page/assets/js/app.js:698-730`), a working skip link (`hope-remains.html:124-129`), and a thorough reduced-motion block (`hope-remains.html:719-727`). The gallery fixes are a porting job, not a design problem.
3. **Alt coverage is 100% on 7 of the 9 pages audited**, and every authored colour pair in the house palette and the hope-remains palette passes AA body — the contrast failures are confined to accent-on-accent and focus-ring choices, not body text.

### Rework list (below 8 → detailed)

**J3-F74 · P0 · 75 of 86 pages have no `lang` attribute.** All 75 album pages. Screen readers use the system default voice, mispronouncing English for any user whose default differs. *Fix:* add `lang="en-GB"` to `<html>` across all 75 — a single scripted pass, with **byte-level CRLF verification afterwards** per the project's gallery constraint.

**J3-F75 · P0 · Keyboard users cannot operate the photo galleries on any of 78 files.** `Gallery-Navigation.html`, 3 × `Gallery-Selection/*`, 75 × album pages. Album thumbnails are non-focusable `<img onclick>`; prev/next are `<a>` without `href`; close controls are `<span>`; no modal has `role="dialog"`, Esc, a focus trap or focus return. *Fix:* write one shared `gallery-modal.js` implementing the pattern already proven in `New Year's Page/assets/js/app.js:698-730` and include it on all 78 pages, replacing the per-page `onclick` handlers.

**J3-F76 · P0 · 93 broken local references.** Breakdown in the table above. The 75 `External_demo.css` 404s fire on every album view; 11 user-facing "Open" buttons lead nowhere. *Fix:* delete the `External_demo.css` link from all 75 (or create the file and move the duplicated inline CSS into it); repair the backslash href at `Sunday-Service-Album-Select.html:567`; repoint or remove the 8 `/Album-gallery.html` links and the 2 June-fasting links; add the 6 missing favicons or point them at the CDN logo already used elsewhere.

**J3-F77 · P0 · The focus ring itself fails non-text contrast on both pages that have a global one.** `Redesign-Demo/index.html:45` and `Index.html:540`, both `outline:3px solid var(--gold)` with `--gold:#FFC93C`: measured **1.45:1 on `--mist #FBF7FC`, 1.54:1 on white, 1.34:1 on `--lilac #F6ECF8`** against a 3:1 requirement. Because `Redesign-Demo` is the house-language reference, the defect is actively propagating. *Fix:* change the token used for focus to `--purple #750C83` (**9.83:1 on white, 8.55:1 on lilac**) and keep gold only inside inverted `--plum`/`--night` sections, where it measures 11.66:1+.

**J3-F78 · P1 · 72 of 86 pages share a non-unique `<title>`** — 59 of them identical ("Service Gallery"). Tabs, browser history, bookmarks and search results are indistinguishable across the whole gallery. *Fix:* generate each title from the album's own name and date, e.g. `"Sunday service · 4 January 2026 · KP2 Birmingham"`, in the same pass that adds the missing `<h1>` (J3-F64).

**J3-F79 · P1 · 78 of 86 files have no authored focus indicator.** All gallery archetypes: `:focus-visible` count 0. *Fix:* add one shared rule to the gallery stylesheet created in J3-F76 — `:focus-visible{outline:3px solid #750c83;outline-offset:3px}` on light grounds (**9.83:1**), `#FFC93C` inside the dark modal (**~13:1 on `#000`**).

**J3-F80 · P1 · No reduced-motion support on any of the 78 gallery files.** *Fix:* include the standard block in the shared gallery stylesheet: `@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`.

**J3-F81 · P1 · `<main>` on 2 of 86 pages, skip link on 1 of 86.** Only `hope-remains.html` has both; `Redesign-Demo` has `<main>` without a skip link. *Fix:* add `<main id="main">` and the skip link to every page, porting `.skip` / `.skip:focus-visible` from `hope-remains.html:124-129`.

**J3-F82 · P1 · Four unrelated visual languages mean no mechanical convention is shared.** Archetypes A (Elementor + `.kp2r` + `hrx`), B/C/D (three separate token sets), E/F/G (system sans and Oswald). Focus rings, reduced motion, landmarks and alt conventions each exist in some archetypes and not others, so every fix must be applied 4–7 times. *Fix:* extract the shared mechanical layer — focus ring, reduced-motion block, skip link, landmark scaffold, `no-referrer` meta — into one stylesheet plus one partial included by every page, independent of the visual migration.

**J3-F83 · P2 · `no-referrer` meta missing on 2 of the 4 pages that load CDN media.** `Index.html` and `hope-remains.html`. Per the project's documented constraint, local preview on 127.0.0.1 is refused by bunny and the page renders imageless. *Fix:* add `<meta name="referrer" content="no-referrer">` to both heads.

**J3-F84 · P2 · WordPress save-page artefacts shipped as production assets.** ~30 CDN filenames ending `.js.download`, plus `iframe_api`, `js`, `js(1)`, referenced from `Index.html`. *Fix:* as sections migrate to `.kp2r`, delete the corresponding assets from the bunny zone rather than re-uploading them.

**J3-F85 · P2 · Identical non-descriptive `alt` strings on 128 images.** `alt="Event"` ×37 (and the equivalents across the other 2 select pages), `alt="Service Photo"` ×91 per album page ×75. Alt attributes are present but carry no information. *Fix:* derive alt text from each album's own date/occasion in the same generation pass as J3-F64 and J3-F78, or set `alt=""` where a visible adjacent title already names the item.

**J3-F86 · P3 · UTF-8 BOM on album pages.** Present at byte 0 of `Album-gallerySS-1.HTML` and likely its siblings. *Fix:* re-save as UTF-8 without BOM, verifying CRLF byte-for-byte afterwards and confirming no file lands as a 0-byte blob — a failure mode this repo has hit before.

### Sam red flags (site-wide)
- **87% of pages (75/86) do not declare their language.**
- **The photo galleries — the site's evidence of changed lives — are keyboard-inoperable on all 78 gallery files.** On the album pages Sam cannot open a single photograph.
- **78 of 86 files have no authored focus indicator**, and on the two archetypes that do have a global one the ring measures **1.45:1** against its own background.
- `<main>` on 2 pages, a skip link on 1 — on every other page Sam traverses the full nav and header before reaching content.
- 59 pages titled "Service Gallery" and 128 images sharing two generic `alt` strings: nothing in the gallery is individually identifiable.
- Moving homepage → hub → album, Sam crosses three documents with no shared landmark, heading or focus convention.

### Riley red flags (site-wide)
- **93 broken references ship live**, including a `.css` 404 on 75 pages and 11 user-facing "Open" buttons that lead nowhere — one with Windows backslashes in the href.
- A single album page requests **~99.8 MB** of images with no lazy loading; its "Download all" button then fetches ~50 MB more with no progress, no guard, and silent partial failure.
- The homepage's 84 CSS/JS requests all come from one CDN host: one slow host and the front door renders unstyled.
- Two pages that load CDN images lack the `no-referrer` meta the project's own notes require, so local preview silently shows nothing.
- Four visual languages with no shared mechanical layer means fixing contrast, focus or motion requires 4–7 separate edits, and a fix applied to one archetype demonstrably has not reached the others (the gold focus ring propagated from `Redesign-Demo` into `Index.html`, carrying its 1.45:1 failure with it).

---

## Cross-cutting notes for the coordinator

**Highest-leverage fixes, by measured impact:**
1. **J3-F58** — stop duplicating the 90 modal images and add `loading="lazy"` (~99.8 MB → ~a few MB per album view, ×75 pages).
2. **J3-F75 / J3-F57** — one shared accessible-modal script, ported from `app.js:698-730`, restores keyboard access to 78 files at once.
3. **J3-F74 + J3-F78 + J3-F76** — one scripted pass over the 75 album pages fixes `lang`, `<title>`, `<h1>`, `alt`, and the `External_demo.css` 404 together. **Verify CRLF byte-for-byte after writing.**
4. **J3-F77** — change the focus-ring token from `--gold` to `--purple` in `Redesign-Demo/index.html:45` and `Index.html:540`; two lines, and it stops the defect propagating into future migrated sections.
5. **J3-F18** — `.btn-pink{color:var(--ink)}` in `New Year's Page/assets/css/styles.css:18` takes the crossover page's primary CTA from **3.33:1 to 5.46:1**. One property, and the event is a week away.

**Where the project is already strong, and should be copied rather than rewritten:** `hope-remains.html` (skip link, landmarks, heading tree, 100% alt, best-in-class reduced motion) and the crossover lightbox (`app.js:698-730` — the only correct modal on the site). Every major gallery fix above is a port of code already in this repo.

**Scripts I left behind:** contrast calculator at `C:\Users\Musa\AppData\Local\Temp\claude\s\258054015656\scratchpad\wcag2.py` (verified against #000/#FFF = 21.00:1, #777/#FFF = 4.48:1, #FFF/#FFF = 1.00:1). Usage: `python -I wcag2.py "#FFFFFF,#FF3E8A,label"`. Note this is the session scratchpad and may be cleared; it is 20 lines and trivial to recreate.

**One correction to my own working notes, in case it reaches other judges:** an early single-line `grep` undercounted alt coverage on `Index.html` and `hope-remains.html`. The multiline-aware recount is authoritative — **both pages are at 100% alt coverage (27/27 and 30/30)**, not the lower figures a naive grep returns. Similarly, `mapsUrl` and `${imagePath}` are *not* broken references; the verified broken-reference count is **93**.