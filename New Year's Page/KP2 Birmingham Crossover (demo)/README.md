# Crossover 2027 · KP2 Birmingham — demo

A copy of the KP2 Romford crossover page, re-branded for KP2 Birmingham. It has the same design and the same countdown (31 Dec 2026, 8:30 PM).

**Open it:** double-click `index.html`. No server is needed.
**Demo mode:** when you open it as a plain file, bookings, tickets and emails are faked in the browser and nothing is saved. When you deploy it in Google Apps Script, it uses `google.script.run` automatically.

## Where to edit what

| I want to change… | Edit this |
|---|---|
| Church name, venue, postcode, date, times, maps link, countdown target | `assets/js/config.js` (one place) |
| Photos | `assets/js/config.js` → `photos` (bunny CDN URLs) |
| Colours, fonts, spacing | `assets/css/styles.css` (colour tokens are at the top, in `:root`) |
| Page wording, sections, the map | `index.html` |
| Behaviour (slider, countdown, form, tickets) | `assets/js/app.js` |

Any element marked `data-cfg="key"` in `index.html` gets its text from `CONFIG.key` in `config.js`. Change it in the config, not in the HTML.

## Interactive extras

| Feature | Where | Notes |
|---|---|---|
| **Animated countdown** | Home | Digits roll like a flip clock, tiles bounce on each change, drain bars, a glossy shine, a shake in the last 60 s, and confetti when a tile is tapped. After the service starts it counts on **to midnight**, then shows "Happy New Year". There's also a "2026 is 85.12345% done" bar. |
| **Preview the countdown** | Add `?cdtest=15` to the address | Starts 15 s before the service. `?cdtest=m15` starts 15 s before midnight. |
| **Share buttons** | Sign-up card on Home, and on the tickets page | Native share (phones), WhatsApp, Facebook, X, Email, Copy link. Text comes from `shareText` / `shareTextBooked` in `config.js`. |
| **Add to calendar** | Same places | Google, Outlook and an `.ics` file (Apple/others) with a reminder 2 hours before. Uses `doorsUTC` / `endUTC`. |
| **The 2027 wall** | Home, after the scripture | People pin a prayer or hope (140 characters, name optional) and others tap 🙏 Amen. In the demo it's stored only in your browser. Live, it needs `apps-script/Wall.gs`. |
| **Photo lightbox** | Snapshots grid | Click a photo to enlarge it. Arrows, swipe and the keyboard (← → Esc) all work. |
| **Confetti** | Crossing the gate, booking tickets, pinning a note, tapping a countdown tile | Turned off for anyone with "reduce motion" switched on. |

⚠ **Before going live:**
- Set `shareUrl` in `config.js` to the public `/exec` link. Inside Apps Script the page can't see its own address, so without it the Facebook and Copy link buttons are hidden.
- Confirm `endUTC` (the finish time used in calendar invites).
- Add `apps-script/Wall.gs` to the project, or the wall stays hidden. You can delete a note by typing `hide` in its Status cell. If you'd rather approve every note first, set `WALL_REQUIRE_APPROVAL = true`.

## Moving this into Apps Script

1. `styles.css` goes into `Styles.html`, wrapped in `<style>…</style>`.
2. `config.js` and `app.js` go into `Script.html`, wrapped in `<script>…</script>`.
3. In `Index.html`, replace the `<link>` and `<script src>` tags with `<?!= include('Styles'); ?>` and `<?!= include('Script'); ?>`.
4. Keep the server functions `submitBooking`, `getBooking` and `sendTicketsEmail` from the Romford project. Update any "Romford" wording in the email template and the Sheet name.

## Photos used

All 11 photos come from `media/Event Services/NYE Service/` on the bunny CDN (last year's crossover). Each one returns HTTP 200. These photos have a "2026 New Year" logo in the bottom-left corner.
