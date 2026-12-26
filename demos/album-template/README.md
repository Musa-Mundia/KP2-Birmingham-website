# Album page template — demo

`index.html` in this folder. Open it directly; no server needed. It replaces the
~75 files in `Album-gallery-SS/`, `Album-gallery-MW/` and
`Album-gallery-Event-Services/`.

This is a **Read** surface. Ambition here shows as precision and speed, not
expression — the photographs are the content and the page's job is to disappear.

---

## Why this one matters most

It is one template behind 75 pages, and the current one has a performance
problem that is invisible in the source but brutal on a phone.

Measured on `Album-gallery-SS/Album-gallerySS-1.HTML`:

| | Current | This template |
|---|---|---|
| `<img>` elements | **181** | 90 |
| Unique photographs | 91 | 90 |
| **Photographs loaded twice** | **90** | 0 |
| `loading="lazy"` | 0 | all below the first 12 |
| Images with width/height | 0 | all |
| Inline `onclick` handlers | 94 | 0 |
| Markup size | 53,061 bytes | 16,817 bytes |

**Every photograph is in the document twice** — once as a grid tile, and again
inside the modal, which stacks all 90 full-size slides in the DOM and hides 89
of them. With no lazy-loading and no dimensions, a phone on Erdington 4G is
asked for ~180 full-size 2048px images at once, and the layout shifts the whole
time they arrive.

This template keeps **one** `<img>` for the viewer and swaps its `src`,
prefetching only the two neighbours.

---

## The other fixes

- **`External_demo.css` is gone.** All 75 pages link it; it does not exist
  anywhere in the project. The pages render off their inline `<style>`, so it
  was a silent 404 on every single page load.
- **`lang="en-GB"`** — 32 album pages have a bare `<html>`.
- **A real title.** 54 of 57 album pages share `<title>Service Gallery</title>`,
  which makes browser tabs, history, bookmarks and search results useless. Here
  it is album + date + church.
- **Per-photograph `alt`** — *"Sunday Service, Sunday 4 January 2026 —
  photograph 7 of 90"*. The current pages put `alt="Service Photo"` on all 90
  tiles and nothing at all on the 90 modal copies.
- **Real buttons.** The close control was `<span onclick="closeModal()">`,
  which no keyboard can reach. Every control here is a `<button>` with an
  `aria-label` and the shared focus ring.
- **Full keyboard path:** Esc closes, ←/→ move, Home/End jump, Tab is trapped
  inside the dialog, and **focus returns to the thumbnail you came from**.
- **Touch:** swipe left/right, and the prev/next buttons move to the bottom of
  the screen on narrow viewports so a thumb can reach them.
- **`prefers-reduced-motion`** honoured.
- **Download-all** keeps working, but JSZip (~95 KB) is fetched on the first
  click instead of on every page load, it reports progress, and a photograph
  that fails no longer disappears from the zip silently — the button says
  `"88 saved, 2 skipped"`.

---

## Cloning it for a new album

Edit **one object**, plus the `<h1>`, `<title>` and meta description:

```js
const ALBUM = {
  title : 'Sunday Service',
  date  : 'Sunday 4 January 2026',
  folder: 'Service photos/Sunday Photos/Sunday 04.01.2026',
  count : 90,
  prefix: 'image',   // image00001.jpeg
  pad   : 5,
  ext   : 'jpeg',
  zip   : 'kp2-birmingham-sunday-04-01-2026.zip'
};
```

That single source of truth also retires a standing bug in this project:
cloned album pages keeping the template's photographs. There is no longer a
screenful of URLs to miss — change `folder` and `count` and the whole page
follows.

**Caveat:** this assumes each album's files are a contiguous
`image00001…imageNNNNN` run. Spot-check a few albums before converting in bulk;
where the names are irregular, give `ALBUM` a `files: [...]` array instead and
have `url()` read from it. `Album-gallerySS-3.HTML` is a known case — it
references 12 `copy_*.jpeg` files that never existed.

---

## Before converting all 75

1. Verify the filename runs per album against the bunny storage listing (the
   authoritative source — the pull zone can't be probed from a sandbox).
2. Keep line endings **CRLF** and check byte-level after writing; some gallery
   pages in this repo have previously been committed as 0-byte blobs.
3. Convert one album, view it, then batch the rest.
