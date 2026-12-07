# almerico.org

Free, sign-up-free tools for parents, teachers and therapists, mostly things to print,
in four languages: Russian, Ukrainian, English and French.

| Tool | ru | uk | en | fr |
|---|---|---|---|---|
| Handwriting / tracing sheets | [/ru/propisi/](https://almerico.org/ru/propisi/) | [/uk/propysy/](https://almerico.org/uk/propysy/) | [/en/name-tracing/](https://almerico.org/en/name-tracing/) | [/fr/ecriture/](https://almerico.org/fr/ecriture/) |
| Visual schedules and communication boards | /ru/raspisanie/ | /uk/rozklad/ | /en/visual-schedule/ | /fr/horaire-visuel/ |
| Reading by syllables | /ru/po-slogam/ | /uk/po-skladakh/ | /en/syllables/ | /fr/syllabes/ |
| Spelling / dictation practice | /ru/diktant/ | /uk/dyktant/ | /en/spelling/ | /fr/dictee/ |

Everything runs in the browser: no accounts, cookies, analytics or ads.

## How it is built

```
src/pages/<id>/meta.json   slugs, titles, descriptions, nav label, fonts, credits
src/pages/<id>/page.html   the page content: its own <style>, markup and <script>
src/pages/<id>/*           other files, published at /assets/<id>/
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
