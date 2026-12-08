# Build brief, 8 December 2026 (six parallel builders)

The owner chose four directions after the research in `docs/research/2026-12-07/`:
reward charts and token boards; picture stories and step strips; an "All about me" passport;
search-friendly tracing pages plus a lined-paper maker. Builders A, B, C, D and F work at the same
time in the **same repository** (`/home/claude/almerico-site`), each only in its own folder.
Builder E (shared build and menu) runs afterwards, on top of their pages.

## Rules for every builder

- Edit only the files you own (listed in your task). Other builders are editing other folders right now.
- **Do not run any git command that changes state** (no add, commit, push, stash, checkout, reset, restore,
  clean). The coordinator reviews and commits your folder when you report back. `git diff`/`git status` are fine.
- The build reads every page's meta.json; if it fails because of another builder's half-written file, wait a
  minute and retry (don't touch their files).
- Read first: `README.md`, `docs/page-contract.md` (all its rules apply, including help links,
  "?" tips, the print-size status message, i18n, URL settings, sticky bar, accessibility),
  `src/shared/site.css`, and the research report(s) named in your task.
- Build only what you need into your own folder: `ONLY=<id> OUT=/tmp/<id>-site node build.mjs`
  (add `home` to ONLY to see the home cards). Check with `dev/shot.py` (`SITE_ROOT=/tmp/<id>-site`) at
  1280 and 390 px in all four languages; no console errors, no sideways scroll. Generate at least one real
  PDF per mode and look at it (convert a page to PNG with `pdftoppm -r 50 -png` and Read it).
- Languages: en (main), fr, uk, ru. Write each natively. Ukrainian uses ’. French is standard and Canada-friendly.
- Only edit files you own (listed in your task). If you need something in a shared file, describe it in your
  report instead. Exceptions are listed per task.
- New page: `src/pages/<id>/meta.json` with `kind: "tool"`, `group`, `order` as assigned below, slugs in ASCII
  lowercase with hyphens, `nav` (one or two words), `title` ≤ 60, `description` ≤ 155, `card` (one sentence),
  `credits` if you use pictograms; `page.html`; `icon.svg` in the style of the existing `src/pages/*/icon.svg`.
- Pictograms: reuse `/assets/visual/pictos.json` at runtime (`{source, langs, cats, items:[{key,cat,id,en,fr,ru,uk}]}`;
  do not edit it unless your task says so). New IDs: pick from `docs/arasaac-candidates.md` (fetched for you; the
  sandbox cannot reach ARASAAC). Images: `https://static.arasaac.org/pictograms/{id}/{id}_500.png`, load with
  `crossOrigin="anonymous"` for canvas/PDF. Search: `https://api.arasaac.org/v1/pictograms/{lang}/search/{text}`
  (fr/ru/en work; uk returns 404, fall back to ru then en). Offline, `dev/shot.py` shows placeholders — expected.
  Look at how `src/pages/visual/page.html` does picking, search, own photos, the ARASAAC credit on every printed
  page, and PDF export; copy what you need (there is no shared module yet).
- Own photos: resized data URLs in `localStorage` only, never in the URL.
- **Health and personal data** (names in a medical context, diagnoses, allergies, medicines, contacts): only in
  `localStorage`, with a visible "Delete everything on this device" button; never in the URL or share link.
- Names and trademarks to avoid: PECS, Social Stories™ (say "picture stories"), Zones of Regulation,
  Boardmaker, Time Timer (no red disc timers), Wong-Baker / Faces Pain Scale. No medical advice; stories describe
  typical steps calmly and honestly and say every hospital or clinic does things a little differently.
- Praise coping, never "didn't cry" or "was good".
- External scripts: only jsPDF 2.5.1 from cdnjs, loaded lazily.

## Groups and order (for the menu)

The menu will be grouped (builder E implements it in `build.mjs` after the others finish):

| group | id | order | owner |
|---|---|---|---|
| write | propisi (tracing) | 10 | E |
| write | paper (new) | 15 | F |
| write | syllables | 20 | E sets the order |
| write | dictee | 30 | E sets the order |
| support | visual (schedules) | 40 | E sets order/group; C edits the page |
| support | charts (new) | 50 | A |
| support | stories (new) | 60 | B |
| support | about-me (new) | 70 | D |

E adds `group` and `order` to the existing four `meta.json` files (only those two keys). Others add both to
their new `meta.json`.

## Tasks

- **A — charts** (`src/pages/charts/`): token board, reward/sticker chart, "I did it!" certificate, countdown.
  Reports: autism.md (token board), hospital.md (charts), growth.md.
- **B — stories** (`src/pages/stories/`): "What will happen" picture stories with templates.
  Reports: autism.md, hospital.md.
- **C — step strips** (`src/pages/visual/` only): step-by-step templates (toilet, handwashing, teeth, getting
  dressed, winter dressing…), new pictos in `pictos.json`, and a compact strip layout if needed. Report: autism.md.
- **D — about-me** (`src/pages/about-me/`): "All about me" passport with pre-translated phrases, door poster,
  wallet card, interpreter card. Reports: autism.md, hospital.md.
- **E — tracing pages + menu groups** (`build.mjs`, `src/shared/*`, `src/pages/propisi/`, order/group keys in other
  metas): search-friendly variant pages for the tracing tool, grouped menu. Report: growth.md.
- **F — paper** (`src/pages/paper/`): lined and grid paper maker. Report: growth.md.

## Report back (final message, under 300 words)

The list of files you created or changed; what you built; URLs (all languages); anything skipped; strings you were
unsure of; any change you need in a shared file.
