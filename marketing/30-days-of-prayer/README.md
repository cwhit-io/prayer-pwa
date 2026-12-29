# 30 Days of Prayer (January 2027): first drafts

| What | Where |
|---|---|
| Landing page | `landing/index.html` + `landing/assets/` |
| Mailer, front and back | `postcard/postcard.html` |
| Print proof (PDF) | `postcard/30-days-of-prayer-mailer-proof.pdf` |
| Screenshots | `screenshots/` |
| Re-render everything | `node marketing/30-days-of-prayer/render.mjs` (needs Playwright Chromium, `pdftoppm`, `gs`) |

**Why this folder:** the page belongs on blackhawkministries.org, not in the app. A top-level `marketing/`
folder is outside `src/` and `public/`, so it adds no route and is not part of the running container.

## Moving the page to the main site (WordPress + Breakdance)

1. Upload the files in `landing/assets/` to the WordPress media library.
2. Create the page as a draft and add one **Code Block** element in a full-width, zero-padding section.
3. Paste everything between `COPY FROM HERE` and `COPY TO HERE` in `landing/index.html`.
4. Replace the `assets/...` paths (hero in the CSS, logo and four focus images in the HTML) with the media URLs.
5. Load Roboto Condensed (400, 700, 900) through the site's font settings, or add the
   `fonts.googleapis.com` stylesheet link from the file's `<head>`.
6. Turn off the theme page title. The page has its own `<h1>`. Keep the site header and footer, and delete
   the `plc30-foot` line if the site footer already shows the address.
7. Fill or remove every dashed `CONFIRM` box, then set the page to indexable (the draft has `noindex`).

All CSS is scoped under `.plc30`. Theme styles may still override some elements, so preview before publishing.
App links are absolute (`https://fortwayneprays.org/...`).

## Mailer specs

- 9 x 6 in trim, 0.125 in bleed (9.25 x 6.25 in page), 0.25 in safe margin. PDF has TrimBox and BleedBox.
- Text is converted to outlines. The proof is **not** converted to CMYK; ask the printer what they want.
- The lower 0.625 in of the address side is blank for the USPS barcode. Open `postcard.html?guides`
  to see the guides (`screenshots/postcard-guides.png`).
- Check the layout, indicia and address placement with whoever handles the mailing before printing.
  9 x 6 in is **not** EDDM eligible (EDDM needs a longer side over 10.5 in or a height over 6.125 in).
- When the page has a real address: replace the QR placeholder and the URL box in `postcard.html`, then re-render.

## Open facts to confirm

1. Exact start and end dates of the 30 days.
2. Is "30 Days of Prayer" the public name, and is it presented as part of Fort Wayne Prays / Pray Like Crazy?
3. Landing page address on blackhawkministries.org (needed for the mailer URL and QR code).
4. Prayer gatherings: any, with name, date, time, room.
5. Kids and students plan, or drop that card.
6. Contact person, email or phone for questions.
7. Any daily prompt plan or fasting element. The drafts promise neither.
8. Mailer: size, quantity, list (households or saturation), mail class, permit number, drop date, print vendor.
9. Approval of the new copy, which was written for this draft and has no approved source.
10. The Prayer Field Guide is the existing campaign guide. Confirm it should be linked here.

The church websites could not be opened from the build machine, so nothing here was checked against the live
main site. A web search found no published Blackhawk details for this emphasis.
