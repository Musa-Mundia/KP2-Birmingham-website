# Crossover 2027: project overview

*Written 7 Nov 2026. Deadline: Tue 10 Nov 2026.*

---

## 1. What the site is

**Crossover 2027 · KP2 Romford** is the New Year's Eve event page for KP2 Romford (part of Kharis Church). It is a one-page app with three views that switch without reloading the page:

| View | What it does |
|---|---|
| **Gate** (`#gate`) | A dark intro screen. You drag a slider from **2026 to 2027**: the year swaps, a pink "dawn" glow grows, and the line changes from *"Old things are passed away…"* to *"All things are become new."* A `sessionStorage` flag (`crossed`) skips the intro on later visits in that tab. |
| **Home** (`#home`) | Hero ("Crossing over", 2026 → 2027), the event chips (date, time, venue), a scrolling ticker, a **live countdown** to 31 Dec 2026 20:30, a church photo, an illustrated **SVG map**, a "What to expect" timeline, a 9-photo grid, the 2 Corinthians 5:17 scripture block and a sign-up call to action. |
| **Sign-up** (`#signup`) | A ticket-style event banner and a booking form: name, 11-digit phone, who invited you, first-time tickbox, up to **5 guests**, and a hidden honeypot field for spam. When you submit, it shows one coloured ticket stub with a QR code per person, an optional "email me my tickets" form, a "What to bring" list and a bookmarking tip. Bookings can be reopened with a link (`?booking=ID`). |

---

## 2. Technology

### What the saved folder actually is

The folder `Crossover 2027 · KP2 Romford_files/` is a **browser "Save page as" snapshot** of a **Google Apps Script web app**. It is not the source code. Google wraps your page in three nested layers:

```
script.google.com/macros/s/AKfy…/exec        ← "Crossover 2027 · KP2 Romford.html"
 │  Google page shell + warden.js (security/CSP reporting)
 └─ iframe#sandboxFrame → userCodeAppPanel.html
     │  mae_html_user.js (Apps Script client runtime, maeInit_)
     └─ iframe#userHtmlFrame → blank.html     ← ★ YOUR PAGE (HTML + CSS + JS)
```

| File in `_files/` | What it is | Do you edit it? |
|---|---|---|
| `blank.html` (57 KB) | **Your page**: all markup, CSS and JS, as Apps Script served it | This is the only file with your code in it, but edit the Apps Script project instead |
| `userCodeAppPanel.html` | Google's sandbox iframe wrapper | No |
| `*-warden_bin_*.js`, `*-mae_html_user_*.js`, `jsapi`, `*.css` | Google's runtime | No |
| `css2` | Google Fonts stylesheet (Bricolage Grotesque, Fraunces) | No |
| `*.jpg` (10 photos) | Saved copies of the Drive photos | No, the live page loads them from Drive |
| `icon` | Favicon | No |

### Full tech stack

| Layer | Technology | Notes |
|---|---|---|
| **Hosting / runtime** | Google Apps Script **Web App** (`HtmlService`) | Free, no server to manage, and runs as your Google account. Served from `script.google.com/macros/s/…/exec`. |
| **Server code** | Apps Script (`.gs`, JavaScript V8) | Not included in the saved files. From the page I can infer `doGet()`, `submitBooking(payload)`, `getBooking(id)` and `sendTicketsEmail(id, email)`. |
| **Server → page data** | Templated `BOOT` JSON | `{bookingId, view, photos, maxGuests}` is injected into the page by `doGet()`. |
| **Page ↔ server calls** | `google.script.run` | Async RPC with success and failure handlers. |
| **Deep links / back button** | `google.script.history` | Handles `?view=signup` and `?booking=ID`. |
| **Data storage** | *Probably* a Google Sheet (inferred) | Each booking gets an ID and ticket codes, and is read back by `getBooking`. |
| **Email** | *Probably* `MailApp`/`GmailApp` (inferred) | Sends the "Send confirmation" email. |
| **QR codes** | Generated **server-side** (inferred) | Each ticket arrives with a `qr` image URL. |
| **Front end** | **Plain HTML, CSS and ES5 JavaScript.** No framework, no build step | About 270 lines of JS. Uses `$()`, `esc()` (XSS-safe escaping) and `store()` (safe `sessionStorage`). |
| **Styling** | One inline `<style>` with **CSS custom properties** | Uses `clamp()` for fluid type, flex-wrap and grid `auto-fit` for responsive layout, and no media queries except one. |
| **Graphics** | **Inline SVG** for everything: sparkles, arrows, icons and the map | No icon library and no image files for illustrations. |
| **Fonts** | Google Fonts: **Bricolage Grotesque** (UI) + **Fraunces Italic** (serif accents) | |
| **Photos** | **Google Drive** via `lh3.googleusercontent.com/d/<ID>=w1600` | Falls back to `drive.google.com/thumbnail` if a photo fails to load. |
| **Spam protection** | Honeypot input `#website` | It is hidden off-screen, so only bots fill it in. |
| **Accessibility** | `aria-label`s, `role="alert"` errors, `aria-invalid`, focus rings, `prefers-reduced-motion` | Already good. |

### Stack diagram: current setup, and where it should go

```mermaid
flowchart LR
  subgraph NOW["Today"]
    A1["Apps Script editor<br/>(script.google.com)<br/>Code.gs + Index.html"] -->|Deploy → Web app| A2["/exec URL"]
    A2 --> A3["Visitor browser<br/>google.script.run"]
    A3 <--> A4["Google Sheet<br/>(bookings)"]
    A3 --> A5["Gmail<br/>(ticket email)"]
    A6["Google Drive<br/>(photos)"] --> A3
  end

  subgraph NEXT["Recommended"]
    B1["Local folder + git<br/>clasp pull / push"] -->|clasp push| B2["ONE Apps Script project<br/>Config per site"]
    B2 -->|"?site=romford"| B3["Romford page"]
    B2 -->|"?site=birmingham"| B4["Birmingham page"]
    B5["bunny.net CDN<br/>(all photos)"] --> B3 & B4
    B2 <--> B6["Sheet: 1 tab per site"]
  end
```

---

## 3. Visual style

The style is **playful neo-brutalism**: flat bright colours, thick ink outlines, hard offset shadows with no blur, slightly rotated cards and bouncy motion. It is lively without looking childish.

**Palette** (CSS variables in `:root`):

| Token | Hex | Used for |
|---|---|---|
| `--ink` | `#1B1035` | Text, every border, dark sections, the gate |
| `--cream` | `#FFF8EC` | Page background |
| `--yellow` | `#FFC93C` | 2027 badge, slider thumb, scripture band, shadows |
| `--pink` | `#FF3E8A` | Ticker, primary buttons, "dawn" glow, shadows |
| `--blue` | `#3A5BFF` | Main call to action, focus rings, accents |
| `--mint` | `#2EC4A0` | Badges, the "12 AM" step, shadows |
| `--err` | `#B4123F` | Form errors |

**Signature moves:**

- `border: 3px solid var(--ink)` combined with **hard offset shadows** like `box-shadow: 8px 10px 0 var(--pink)`. Every card, photo and button uses this.
- **Pill buttons** (`border-radius: 999px`) that lift 2px on hover.
- **Rotated elements:** countdown tiles at −2° to +2°, the old year at −4° with a pink strikethrough, the ticker at −1.5°.
- **Type:** huge, tightly spaced Bricolage 800 headings (`letter-spacing: -.04em`, up to 140px with `clamp`) next to italic Fraunces for the emotional lines.
- **Motion** (7 keyframes): `marquee` (ticker), `bob` (2027 badge), `spin` (sparkles), `nudge` (slider hint), `twinkle` (gate stars), `reveal` and `pop` (view entrances). All of it switches off under `prefers-reduced-motion`.

---

## 4. The KP2 Birmingham demo

📁 `KP2 Birmingham Crossover (demo)/index.html`. Open it by double-clicking.

| Changed | Romford → Birmingham |
|---|---|
| Name everywhere | KP2 Romford → **KP2 Birmingham** |
| Venue | Kashas Royal, RM7 0AU → **Erdington Methodist Church, B23 6TX** |
| Directions links | Point to Erdington Methodist Church, B23 6TX |
| Map | New illustrated **West Midlands map**: Birmingham city centre, a pin on **Erdington**, the M6, Wolverhampton, Walsall, Dudley, West Bromwich, Sutton Coldfield, Solihull, Lichfield, Tamworth, **Coventry** and **Stafford**. Positions come from real coordinates. |
| Photos | 11 photos from **last year's NYE service** (`media/Event Services/NYE Service/`), loaded from the bunny CDN as your README requires. The snapshots section is retitled "Snapshots from last year". |
| Countdown | **Unchanged**: 31 Dec 2026, 20:30 UK time |
| Design | **Unchanged**: the CSS is copied byte-for-byte, plus 3 small additions |

It also works as a full demo: the slider, the countdown, form validation, adding guests, ticket generation with real QR codes, and the email step (simulated). A yellow "Demo mode" bar says that nothing is saved.

> ⚠️ **Placeholders to confirm:** I copied the event times (doors 8 PM, service 8:30 PM, prayer at 11:55 PM) from Romford. Change them in `assets/js/config.js` and in the "What to expect" list in `index.html` if Birmingham's are different.

---

## 5. Folder-level optimisation (makes edits quicker)

These are in order of **payoff before Tuesday**.

### 🔴 Do now (under 1 hour, saves the most time)

1. **Stop editing the saved snapshot.** `Crossover 2027 · KP2 Romford_files/` is a browser capture full of Google runtime files. The real source is in the Apps Script editor. If you want it as local files, install **clasp** (`npm i -g @google/clasp` → `clasp login` → `clasp clone <scriptId>`). You can then edit in VS Code and run `clasp push`.
2. **Put every site-specific value in one config object.** Today "KP2 Romford" is hard-coded in about 15 places, and the venue and times are repeated in about 8. The demo shows the fix: `config.js` plus `data-cfg="…"` attributes. A venue or time change becomes a one-line edit.
3. **Birmingham before Tuesday, the quick way:** in Apps Script, use **File → Make a copy** on the Romford project, paste in the demo's markup, CSS and config, point it at a **new Sheet** (or a new tab), and change any "Romford" text in the **server-side email template**. That last one is easy to miss because it isn't in the page.

### 🟡 Do after the deadline

4. **One project, many sites.** Replace the copy-pasted projects with one Apps Script project and `const SITES = { romford: {...}, birmingham: {...} }`. Pick the site in `doGet(e)` with `e.parameter.site`. Each site gets its own Sheet tab and deployment link. Bug fixes then only need doing once.
5. **Split the single HTML file** with the standard Apps Script include pattern:
   ```
   crossover-2027/
   ├─ apps-script/            ← clasp project (+ git)
   │  ├─ appsscript.json
   │  ├─ Code.gs              doGet(), include(), routing
   │  ├─ Bookings.gs          submitBooking / getBooking (Sheet)
   │  ├─ Email.gs             sendTicketsEmail + template
   │  ├─ Config.gs            SITES = { romford, birmingham }
   │  ├─ Index.html           markup only
   │  ├─ Styles.html          <style> … </style>
   │  └─ Script.html          <script> … </script>
   ├─ demo/                   ← the static demo (current folder)
   └─ docs/PROJECT-OVERVIEW.md
   ```
   ```js
   // Code.gs
   function include(name) { return HtmlService.createHtmlOutputFromFile(name).getContent(); }
   // Index.html
   <?!= include('Styles'); ?>   …   <?!= include('Script'); ?>
   ```
6. **Rename folders without spaces, apostrophes or "·".** Names like `New Year's Crossover Page/Crossover 2027 · KP2 Romford_files` break shell commands, URLs and scripts. Use something like `crossover-2027/`.
7. **Put it under git.** This folder isn't a repo, while your Birmingham site is. Make it a separate repo (or a `crossover/` folder in the existing one) so you can roll back.
8. **Move the Romford photos from Drive to bunny.** `lh3.googleusercontent.com/d/…` is an unofficial Drive URL. It can be rate-limited or stop working, which is why the page needs a thumbnail fallback. You already run a CDN, so one photo source is simpler.
9. **Reduce inline `style=""`.** Most section padding and heading sizes are written inline over and over. Turning them into about 6 classes (`.section`, `.h2-xl`, …) would roughly halve the markup and make restyling easier.

### 🐛 Bugs and issues I found along the way

| Where | Issue | Fix |
|---|---|---|
| Crossover page (Romford too) | The rotated ticker sticks out about 6px, so phones scroll sideways | `#home{overflow-x:clip}` (fixed in the demo) |
| Crossover page | The "Make another booking" handler calls `google.script.history` without checking it exists | Guarded with `hasRun &&` in the demo |
| Crossover page | After midnight the countdown just sits at 0 | Optional: swap in a "Happy New Year 🎉" message when `diff === 0` |
| **KP2 Birmingham repo CI** | `.github/Workflows/ci.yml` won't run: **(1)** the folder must be lowercase `.github/workflows`, **(2)** `push:` and `pull_request:` aren't indented under `on:`, so the YAML is invalid, **(3)** `npm ci` and `npm test` fail because the repo has no `package.json` | Rename the folder, fix the indentation, and replace the npm steps with an HTML validator or link checker (as your README suggests) |
| `KP2-web-media/bunny-ftp-password.txt` | A plain-text credential next to the media mirror | Make sure no repo or zip ever includes it, and consider a password manager |

---

## 6. Checklist before Tuesday

- [ ] Confirm Birmingham's **times** (doors, service start, prayer) and update `config.js` and "What to expect"
- [ ] Confirm the **venue** wording and test the Google Maps link
- [ ] Decide whether the "2026 New Year" logo on last year's photos is OK, or swap any photos (`config.js` → `photos`)
- [ ] Copy the Apps Script project, paste in the demo markup, CSS and JS, and **point it at a new Sheet**
- [ ] Update the **email template** (server-side) to say Birmingham
- [ ] Deploy → New deployment → Web app → test a full booking on a phone: slider → form → tickets → QR → email
- [ ] Share the `/exec` link
