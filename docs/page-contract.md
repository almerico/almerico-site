# How a page on almerico.org is built

almerico.org is a set of free, sign-up-free tools for parents, teachers and therapists,
mostly things to print. Every page exists in four languages: **en, fr, uk, ru** (English is the main one).
The audience includes families of autistic and chronically ill children, newcomers to
Canada and Saturday-school teachers, so clarity, calm design and accessibility matter
more than flash.

## Files

```
src/pages/<id>/meta.json   slugs, titles, descriptions, nav label, fonts, credits
src/pages/<id>/page.html   everything that goes inside <main>: <style>, markup, <script>
src/pages/<id>/*           any other file is published at /assets/<id>/<file>
```

`node build.mjs` wraps each page in the shared frame (header with tool menu and language
switch, footer) and writes `public/<lang>/<slug>/index.html` for each language.
**Do not edit** `build.mjs`, `src/shared/*` or other pages' folders. If you need a
change there, say so in your report.

## meta.json

```json
{
  "kind": "tool",
  "group": "support",
  "order": 40,
  "slug":        { "ru": "raspisanie", "uk": "rozklad", "en": "visual-schedule", "fr": "horaire-visuel" },
  "nav":         { "ru": "Расписание", "uk": "Розклад", "en": "Schedules", "fr": "Horaires" },
  "title":       { "ru": "…", "uk": "…", "en": "…", "fr": "…" },
  "description": { "ru": "…", "uk": "…", "en": "…", "fr": "…" },
  "card":        { "ru": "one sentence for the home page card", "uk": "…", "en": "…", "fr": "…" },
  "fonts": ["Andika:wght@400;700"],
  "credits": { "ru": "trusted HTML shown in the footer", "uk": "…", "en": "…", "fr": "…" }
}
```

- `title` is the browser/search title (≤ 60 chars), `description` ≤ 155 chars, both written
  for what people actually search in that language.
- `fonts`: Google Fonts family specs, SIL OFL only. Golos Text (UI font) is always loaded.
  ru/uk need Cyrillic coverage.
- `nav` is short (one word if possible): it sits in the top menu next to the other tools.
- `group` and `order` place the tool in the menu. The groups are listed, with their names in each
  language, under `groups` in `src/shared/frame.json`: `write` (writing and reading: tracing 10,
  paper 15, syllables 20, spelling 30) and `support` (visual supports: schedules 40, reward charts 50,
  stories 60, about me 70). The header shows both groups as a labelled row on screens 900px and
  wider and folds them behind a "Tools" button below that; the footer and the home page list every
  tool by group. A new group needs a name in all four languages in `frame.json`.

## page.html structure

```html
<style>
  body.tool-<id> .something { … }      /* scope everything under body.tool-<id> */
</style>

<section class="hero"><div class="wrap">
  <h1 data-i-html="h1">Заголовок</h1>
  <p class="lede" data-i="lede">Одна-две фразы о том, что это и для кого.</p>
</div></section>

<div class="stage"><div class="wrap">
  … the tool: controls + live preview …
</div></div>

<section class="help"><div class="wrap"> … </div></section>

<script type="application/json" id="i18n">{"ru":{…},"uk":{…},"en":{…},"fr":{…}}</script>
<script>{ … }</script>
```

### Text and languages

- All visible text comes from the `i18n` JSON block. All four languages must have exactly
  the same keys (the build fails otherwise).
- Static text in markup: `data-i="key"` (plain text, element must have no child tags),
  `data-i-html="key"` (trusted HTML), `data-i-attr="placeholder:key;aria-label:key2"`.
  The build fills these per language, so the published HTML is already translated.
- At runtime the block holds **only the current language**:
  `const L = JSON.parse(document.getElementById('i18n').textContent); const LANG = document.documentElement.lang;`
- Plurals with `new Intl.PluralRules(LANG)`; numbers/dates with `Intl`.
- Do **not** build your own language switch: the frame header links to the same page in the
  other languages.
- Write each language natively (not word-for-word). Ukrainian uses ’ for the apostrophe.
  French is Canadian-friendly but standard (e.g. "courriel" is fine, avoid slang).
  Canadian context: Letter paper is the default when the time zone is `America/*`, else A4.

### Help section (important for search and for people)

300–600 words per language under the tool, in `.help` with `.cols` for two columns on
desktop: what it is for, how to use it in 3–5 steps, printing tips (print at 100%, no
"fit to page"), ideas for teachers/therapists/parents, and a short FAQ with
`<details><summary>`. Honest and specific, no filler, no claims you cannot back.
No medical or clinical advice.

Put `<!--HELP-LINKS-->` under the lede: the build turns it into "How to use · Printing tips ·
Questions" and fails unless the help has `id="help-how"`, `id="help-print"` and `id="help-faq"`
in every language. For a term that needs a one-line explanation next to a control, use
`<button type="button" class="tip" aria-expanded="false" aria-controls="x">?</button>` and
`<p class="tip-body" id="x" hidden>…</p>` (the frame's script toggles it; give the button an
`aria-label`). After "Download PDF" and "Print", tell people to print at Actual size (100%).

### Behaviour

- Works fully in the browser; no backend, no sign-up, no cookies, no analytics, no ads.
- External scripts: only jsPDF from cdnjs, loaded lazily when the user asks for a PDF:
  `https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js`.
- Opens in a working state with a realistic example, never empty.
- Settings are kept in the URL (`#…` or `?…`) so a link reproduces the sheet (parents share
  links in Telegram/WhatsApp), and in `localStorage` under `almerico:<id>` (wrap in try/catch).
- Primary action ("Download PDF") plus "Print" (window.print with `@page` CSS) and
  "Copy link". On phones keep the primary action reachable (`.bar.sticky`).
- PDF download: create a Blob and click a temporary `<a download>`. File names use letters,
  digits, spaces, `. _ -` only.
- Escape any user text before putting it into HTML/SVG strings, or use textContent.

### Design

Use the shared tokens and components from `src/shared/site.css` (read it):
`--paper --panel --cream --ink --muted --line --line-2 --green --green-2 --red --blue`,
`.wrap .hero .stage .panel .field .label .hint .seg .chip .check .btn .btn-primary
.btn-ghost .link-btn .bar .bar.sticky .count .status .sheet .help .label-row .tip-row .tip .tip-body`.
Light paper ground, white panels, dark ink, the green brand band at the top, red only for
the primary action and focus. Calm, readable, generous spacing, 16–17px body text,
nothing below 13px, 44px touch targets. Layout: controls panel + large live preview on
desktop (≥ 900px); on phones: title, preview, controls, sticky action bar. No horizontal
page scroll at 360px. Respect `prefers-reduced-motion`. Keyboard and screen-reader
friendly (labels, `aria-*`, alt text, focus visible).

## Check your work

Several people may build at once, so build only your page into your own folder:

```
ONLY=<id> OUT=/tmp/<id>-site node build.mjs
SITE_ROOT=/tmp/<id>-site python3 dev/shot.py /ru/<slug>/ --out /tmp/<id>-a.png            # desktop
SITE_ROOT=/tmp/<id>-site python3 dev/shot.py /fr/<slug>/ --w 390 --h 844 --out /tmp/<id>-b.png --full   # phone
SITE_ROOT=/tmp/<id>-site python3 dev/shot.py /en/<slug>/ --eval "document.querySelectorAll('.sheet').length"
```

`dev/shot.py` serves `public/` offline and fakes Google Fonts, jsPDF and ARASAAC images,
then prints console errors and the page width (must equal the viewport width). Look at
the screenshots with the Read tool. Fix every console error.
