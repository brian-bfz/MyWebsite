# bfzhao.com

My personal site. Plain HTML, hosted on GitHub Pages.

- `index.html`: zipline hero, intro and the Writing list (edit the `posts` array near the bottom to add an entry)
- `posts/`: one HTML file per post. `posts/zipline.html` is an unlisted example to copy from.
- `404.html`: shown by GitHub Pages for any missing page.
- `sw.js`: removes the offline service worker the old Gatsby site installed in visitors' browsers. Leave it in place.

## Style guide

Keep it simple: one column, plain text, no decoration that doesn't earn its place.

**Colour: alpine sunrise**

| Token | Hex | Use |
|---|---|---|
| `--bg` Snowfield | `#FAF7F2` | Page background |
| `--surface` Cloud sea | `#EDF0F5` | Code blocks, figures, valley haze in the hero |
| `--text` Summit rock | `#2A2B33` | Body text, headings |
| `--accent` Dusk blue | `#4A5E80` | Links, sky in the hero |
| `--clay` Clay | `#E5967A` | Sparingly: link hover, pull-quote rule, the sun |

Only these five colours. Other shades are a palette colour at reduced opacity: secondary text (dates, captions, notes) is `--muted`, Summit rock at 70% (`#2A2B33B3`); dividers are `--rule`, Summit rock at 15% (`#2A2B3326`).

**Type**

- Manrope for everything; JetBrains Mono for code.
- Body 17px on the home page, 18px in posts, line height about 1.6–1.7.
- Post titles 30–42px, bold, tight line height. Section headings 22px bold.
- The intro and section labels on the home page are regular body text, not big titles.
- Sentence case everywhere.

**Layout**

- Text column max 680px with 24px side padding.
- Hero is the only full-width element.
- Generous vertical space between sections; no cards, boxes or shadows.

**Links**

- Dusk blue, turning clay on hover.
- External pieces in the Writing list get a ↗ after the title.
- Posts have one nav link at the top: "← Home", pointing to `../index.html#writing`.

**Hero**

- Flat shapes only: layered ridges, a fixed sun, one white cable. No textures or 3D.
- Respect `prefers-reduced-motion` (no sway).

**Posts**

- Copy `posts/zipline.html`, replace the content, and add an entry to the `posts` array in `index.html`.
- Order: title, date, body. Use headings, lists, figures with captions, pull quotes and footnotes as needed.
