# Crossover page

Our look, with the information the KP2 Peterborough page has and ours was missing.
Open `index.html` by double-clicking it. This is the working copy: the page visitors see is in `New Year's Page/` (copied there 28 Dec 2026), so make changes there.

| File | What it is |
|---|---|
| `index.html` | All the words. `🎨 CUSTOMIZE` marks placeholder wording |
| `crossover.css` | The look. Colours are at the top |
| `crossover.js` | Countdown, banner, slider, map, calendar, invitation. The facts it uses are at the top |
| `poster-data.js` | The official Start 2027 poster, used by the invitation |
| `photos/` | Smaller copies. The gallery photos are all from last year's crossover |

## Before this goes live
1. Add the finish time: search `index.html` for `➕ FINISH TIME` (two places). If you know it, also change `midnight` for the calendar's end in `crossover.js`.
2. Turn on the lift form (below).
3. Raise `?v=1` in `index.html` whenever `crossover.css` or `crossover.js` changes, or returning visitors keep the old file.

After midnight the page turns into an invitation to Sunday: `data-done` holds the replacement words, `data-pre` marks what disappears.

## Lift requests
The form is called `crossover-lift` and is received by Netlify, which hosts the site.
1. In Netlify, open the site, go to **Forms** and choose **Enable form detection**. Do this before pushing, or redeploy after.
2. Push the page. `crossover-lift` then appears under **Forms**.
3. Under **Forms > Submission notifications**, add the email address of whoever arranges lifts. An address outside the Netlify team must click a confirmation email first.
4. Send one test request from the real page and check it arrives. Look in **Spam submissions** too: anything filed there sends no email.

Until step 1 is done, the form tells people it didn't send and points them to Instagram.
Delete the entries once the lifts are done, as they hold names, phone numbers and postcodes.

## Preview the countdown
Add `?cdtest=15` for 15 seconds before the service, or `?cdtest=m15` for 15 seconds before midnight (through a local server or online).

## Where the facts came from
- 9 PM start, programme, car park, accessible entrance, children welcome, and coming without signing up: confirmed by Musa, 27 Dec 2026.
- Free catered food for everyone after the service (the church calls this hospitality), and a photo booth (photos printed there and then, or sent to phones): confirmed by Musa, 28 Dec 2026.
- Lifts: someone from the church gets in touch, case by case. Confirmed by Musa, 28 Dec 2026.
- Date, time, venue, free entry, TicketSource link: our live page and the official poster.
- Walking times (station, bus stops): worked out from OpenStreetMap on 26 Dec 2026. Worth a quick check on foot.
- Question wording: adapted from the KP2 Peterborough page as placeholders.
