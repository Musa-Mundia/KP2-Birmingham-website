# On-fire homepage (demo, 22 Dec 2026)

A copy of `Index.html` with the hero rebuilt and KP2's character written into the page.
**`Index.html` is untouched.** Everything below this point lives only in this folder.

## The brief

Keep the current page and stay close to kharis.org. Make it modern, and let people see the
energy of young people on fire for Jesus: radical, loud and proud for Him, not a Sunday thing,
*enjoy Christ, don't endure Him.*

## What changed

| Where | Before | After |
|---|---|---|
| Hero | Elementor gradient over a blurred flower photo; "WELCOME TO KHARIS PHASE 2 BIRMINGHAM" in capitals; the welcome film sat below it in a small frame | Same structure as kharis.org (picture header under the transparent nav, white type, the welcome line kept), but the picture **is the welcome film**, full width. Headline: *Don't endure Christ. Enjoy Him.* Then one paragraph on who we are, *Come this Sunday*, *Watch the film with sound*, and the three meeting times along the bottom |
| New strip | n/a | One purple line of moving text: *Young people on fire for Jesus · Not a Sunday thing · Enjoy Him, don't endure Him · Radical for Christ · Changing the world with a touch of His grace* |
| New section | n/a | **Loud and proud. For Jesus.** Four statements with real KP2 photos: *It's not a Sunday thing* (the street-evangelism shots), *We enjoy Him. We don't endure Him.*, *We push past comfortable* (includes the ten years of prayer and the building), *You won't do it alone* (links to fellowships). Closes on *Come and see what Christ is doing in us*, with the Kharis motto kept |
| Christmas production | Ribbon + big feature block | **Removed.** It was on 20 Dec, so it's over. The separate add-on demo still has it |
| Copy tweaks | | *This week*: "neither of them is quiet". Fellowships: **Find your people every Tuesday**. Highlights: "Loud worship, open Bibles, real people". Departments: "Don't just turn up. Get stuck in." |
| `<head>` | | Added `<meta name="referrer" content="no-referrer">` so the CDN serves the styles on a local preview |

Everything else (crossover card, posters, fellowships rail, gallery, departments film, messages,
testimonies, giving, footer) is exactly as it was.

## The film controls

- The film plays muted in the background, as before.
- **Watch the film with sound** restarts it with sound, and the words step aside so it can be watched. *Mute and close film* (or Esc, or scrolling away) brings them back.
- A pause button sits in the corner (moving video longer than 5 seconds needs one for accessibility).
- People who've set "reduce motion" on their phone see a still photo (the crossover crowd) until they press play, and the strip stops moving.

## Check before this goes live

1. **The building line.** *"Over ten years of prayer and hard work to see Christ found in people, and now we have our own building."* Is that right for KP2 Birmingham as worded? Add where or when if you want it said.
2. **"KP2 Birmingham is part of Kharis Church, and it's full of young people."** Make sure that's how you'd describe it.
3. The new section's photos come from `New Year's Page/.../assets/media/`, like the existing highlights mosaic does. Long term these belong on the bunny CDN.
4. The film controls were checked by reading the code, not by clicking through in a browser. Try them once.

## To preview

Serve the site root (for example `python -m http.server`) and open `/demos/on-fire-homepage/index.html`.
The paths are root-relative, so opening the file directly will miss the photos.
