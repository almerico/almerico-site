# almerico.org

Free, sign-up-free tools for parents, teachers and therapists, mostly things to print,
in four languages: English, French, Ukrainian and Russian.

| Group | Tool | en | fr | uk | ru |
|---|---|---|---|---|---|
| Writing and reading | Tracing sheets | [/en/name-tracing/](https://almerico.org/en/name-tracing/) | /fr/ecriture/ | /uk/propysy/ | /ru/propisi/ |
| | Lined and grid paper | /en/lined-paper/ | /fr/papier-ligne/ | /uk/kosa-liniia/ | /ru/kosaya-lineyka/ |
| | Reading by syllables | /en/syllables/ | /fr/syllabes/ | /uk/po-skladakh/ | /ru/po-slogam/ |
| | Spelling / dictation | /en/spelling/ | /fr/dictee/ | /uk/dyktant/ | /ru/diktant/ |
| Visual supports | Schedules, step strips, boards | /en/visual-schedule/ | /fr/horaire-visuel/ | /uk/rozklad/ | /ru/raspisanie/ |
| | Token boards and reward charts | /en/token-board/ | /fr/tableau-de-motivation/ | /uk/tablytsia-zaokhochen/ | /ru/tablitsa-pooshchreniy/ |
| | Picture stories | /en/picture-stories/ | /fr/histoires-en-images/ | /uk/istorii-v-kartynkakh/ | /ru/istorii-v-kartinkakh/ |
| | "All about me" passport | /en/all-about-me/ | /fr/fiche-de-presentation/ | /uk/pasport-dytyny/ | /ru/pasport-rebenka/ |

Tracing also has pages with their own default sheet, for search: /en/alphabet-tracing/,
/en/number-tracing/, /en/cursive-worksheets/, /en/ukrainian-cursive-worksheets/,
/en/russian-cursive-worksheets/, /fr/lettres-a-tracer/, /fr/chiffres-a-tracer/, /fr/ecriture-cursive/,
/uk/propysy-bukv/, /uk/propysy-tsyfr/, /ru/propisi-bukvy/, /ru/propisi-tsifry/
(`variants` in `src/pages/propisi/meta.json`).

Everything runs in the browser: no accounts, cookies, analytics scripts or ads. Visits are counted only from Firebase Hosting request logs, exported to Cloud Logging since 9 Dec 2026 (kept 30 days).

## How it is built

```
src/pages/<id>/meta.json   slugs, titles, descriptions, nav label, fonts, credits
src/pages/<id>/page.html   the page content: its own <style>, markup and <script>
src/pages/<id>/*           other files, published at /assets/<id>/
src/pages/<id>/samples/    sample sheet images for the tool's variant pages
src/shared/site.css        shared design tokens, header, footer, components
src/shared/frame.json      header and footer text in each language
static/                    copied as-is (favicon, link-preview images)
build.mjs                  wraps each page in the shared frame, once per language
```

The build fills every `data-i` text slot with the page's language, so the published HTML
is already translated before JavaScript runs. It also writes the sitemap (with hreflang),
the root language redirect and the 404 page. See [docs/page-contract.md](docs/page-contract.md)
for the rules a page follows.

No dependencies beyond Node 18+. Fonts come from Google Fonts (SIL Open Font License); the
PDF library (jsPDF) loads from cdnjs on demand. Pictograms on the schedules page come from
[ARASAAC](https://arasaac.org) (Sergio Palao, Government of Aragón, CC BY-NC-SA).

## Develop

```sh
node build.mjs                                   # everything into public/
ONLY=propisi OUT=/tmp/p node build.mjs           # one page into its own folder
SITE_ROOT=/tmp/p python3 dev/shot.py /ru/propisi/ --out shot.png   # offline screenshot
python3 dev/og.py                                # link-preview images
```

## Deploy

Firebase Hosting, Google Cloud project `almerico`; DNS in Cloud DNS zone `almerico-org-2`.

Every push to `main` deploys automatically (`.github/workflows/deploy.yml`):
the workflow runs the syllable tests, builds, signs in to Google Cloud through
Workload Identity Federation (no stored keys) and runs `firebase deploy`.
The Google side (service account `github-deploy`, pool `github`, provider
`almerico-site`, limited to this repo's `main` branch) was created once with
`dev/setup-deploy.sh` in Cloud Shell.

Manual deploy, if ever needed:

```sh
node build.mjs
firebase deploy --only hosting --project almerico
```

## Weekly statistics

Every Monday at about 06:17 Ottawa time `.github/workflows/stats.yml` runs `dev/stats.mjs`. It reads the past week's
Firebase Hosting request logs (Cloud Logging) and Google Search Console numbers with a short-lived token for the
`github-deploy` service account (roles: Logs Viewer; restricted Search Console user), and commits aggregate numbers to
the `stats` branch (`stats/latest.md`, `stats/latest.json`, one JSON per week). Visitors are people who opened at least
one real page; bots and visitors who only fetched the bare address are skipped. No IP addresses or browsers are stored.
Run it by hand: Actions → Weekly stats → Run workflow.

