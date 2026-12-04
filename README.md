# almerico.org

Free, sign-up-free printable tools. First tool: a handwriting worksheet generator.

| Page | Language |
|---|---|
| https://almerico.org/propisi/ | Russian |
| https://almerico.org/propysy/ | Ukrainian |
| https://almerico.org/name-tracing/ | English |

## How it is built

- `src/propisi.html`: the tool itself, one self-contained page (HTML, CSS, JS). All UI text lives in the `T` table in its script.
- `static/`: files copied as-is (root language redirect, `robots.txt`, `sitemap.xml`).
- `build.mjs`: makes `public/` with one page per language, with that language's text already in the HTML so search engines see it without running JavaScript.

No dependencies beyond Node 18+. Fonts come from Google Fonts (SIL Open Font License); the PDF library (jsPDF) loads from cdnjs on demand.

## Build and deploy

```sh
node build.mjs
firebase deploy --only hosting --project almerico
```

Hosting: Firebase Hosting, Google Cloud project `almerico`. DNS: Cloud DNS zone `almerico-org-2`.
