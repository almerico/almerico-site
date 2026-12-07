# almerico.org: growth plan (new generators, SEO, earning)

December 2026. Written from two seats: SEO/growth strategist and early-years teacher.
No repo files were changed. Repo facts come from `README.md`, `docs/page-contract.md`, `build.mjs`
and the four tool pages in `src/pages/`.

---

## 0. Summary

**Biggest finding:** the site already makes alphabet, capitals, lowercase, digits 0–9, numbers 1–20,
letter-of-the-day, class-list and Seyès sheets. Search engines cannot see any of them. Every preset lives
in the URL `#hash`, so each language has exactly **one** indexable tracing URL, and it targets
"name tracing". The cheapest traffic win is to give the presets the site already has their own pages.

**Top new tools (ranked):** 1) tracing landing pages (alphabet, numbers, cursive, copywork, Cyrillic and
French for English speakers), 2) lined and grid paper maker (primary, story paper, Seyès, slanted Cyrillic
ruling, squares), 3) pre-writing lines generator (graphisme / графомоторика), 4) token boards and picture
reward/routine charts, 5) maths facts sheets in Ukrainian, Russian and French school formats.

**Top SEO actions:** indexable variant pages; real images (sample sheets, a preview image per tool, Pinterest
pins); a measurement loop with Search Console (DNS-verified, so nothing is added to the site).

**Money:** a Ko-fi link with no widget, plus at most a community sponsor credit. No ads. ARASAAC's
non-commercial licence alone rules out ads and paid packs on the picture tools.

---

## 1. Method and caveats

- I had no keyword-volume tool. "Demand" and "competition" below are **qualitative reads** from search
  results: how many big brands rank, whether results are generators or static PDFs, and how much
  parasite spam targets the term. One number I did find: "tracing font" gets about 6,600 searches a month
  with low difficulty ([rankhero](https://www.rankhero.com/keywords/tracing-font)). That suggests many
  people try to build tracing sheets themselves.
- **Spam as a signal.** For "name tracing worksheet generator", "sentence tracing worksheet generator",
  "cursive name tracing", "russian cursive worksheets pdf" and "pre-writing strokes", my search engine
  returned mostly parasite pages on a hacked subdomain (certtest.bart.gov). Spammers go after terms that
  have commercial volume but **weak genuine supply**. Google's results may be cleaner, but the pattern
  marks these as open niches.
- Check every bet after launch with Google Search Console (actual queries), Google Keyword Planner (free),
  Google Trends (compare languages and countries) and Pinterest Trends.

Effort scale (one developer, all four languages, help text included): **S** ≈ 1–3 days, **M** ≈ 1–2 weeks,
**L** ≈ 3+ weeks.

---

## 2. Strengths to build on

| Asset | Where | Reuse potential |
|---|---|---|
| Tracing engine: 5 scripts (Russian/Ukrainian cursive, print, English and French cursive), 4 rulings (slanted, three-line with red baseline, Seyès, none), wrapping, grey/dotted letters, model row, class list | `propisi` (`layout()`, `svg()`, `draw()`) | alphabet/number/cursive/copywork pages, lined paper, pre-writing lines |
| Picture library (ARASAAC search, photos kept on the device, bilingual labels, Fitzgerald colours, card grids, cut lines) | `visual` | token boards, reward charts, social stories, flashcards, bingo, calendars |
| Syllable splitter with stress marks and silent letters (ru/uk/en/fr) | `syllables` | sight-word and reading hubs |
| Read-aloud word lists, spelling test, word cards, Seyès test sheet | `dictee` | high-frequency words hub, word search and bingo inputs |
| Shared infrastructure: settings in the hash, localStorage, Letter/A4 by time zone, PDF on demand, print CSS | all pages | every new tool |
| Positioning: free, no sign-up, no tracking, 4 languages, Canadian defaults | README and privacy page | the main edge over competitors |

Main competitors for comparison:
- [Tim van de Vall's maths site](https://math.timvandevall.com/): about 210 free maths generators, no sign-up, ad-supported.
- [Super Teacher Worksheets generators](https://www.superteacherworksheets.com/full-generators-index.html).
- K5 Learning, Education.com, Twinkl, Canva, Template.net.
- [kissmyskills](https://kissmyskills.com/fr/pages/handwriting-worksheet-maker): free and in-browser. It has no cursive yet and strips accents and characters outside A–Z, and it sells paid plans.
- [childdevelop.com.ua](https://osvita.ua/school/59353/): Ukrainian generators. Downloads require registration.

---

## 3. Ranked list of new tools

### Overview

| # | Tool | Demand | Competition | Effort | Main reuse |
|---|---|---|---|---|---|
| 1 | Tracing landing pages: alphabet, numbers, cursive, copywork, Cyrillic/French for English speakers | Very high (head terms) + good long tail | Very high (en head), medium (fr/uk/ru), weak (heritage) | **S** (after a one-time variant feature) | 100% `propisi` |
| 2 | Lined and grid paper maker | High, evergreen | Medium | **S** | `propisi` ruling code |
| 3 | Pre-writing lines generator | High (fr/ru/uk), medium-high (en) | Low for generators (mostly static PDFs) | **M** | `propisi` layout and PDF, `visual` pictures |
| 4 | Token boards and picture reward/routine charts | High | High (generic charts), medium (token boards) | **S–M** | `visual` |
| 5 | Maths facts sheets, uk/ru/fr school formats first | Very high | Saturated (en), medium (fr), weak (uk/ru) | **M → L** | shared infrastructure only |
| 6 | High-frequency words hub (Dolch/Fry, French mots fréquents, словникові/словарные слова) | High | High (en), low-medium (French for English speakers) | **S–M** | `dictee`, `propisi`, `syllables` |
| 7 | Social story builder | Medium + strong per-situation long tail | Medium | **M** | `visual` |
| 8 | Bilingual picture flashcards (imagier, картки) | Medium-high (very strong in ru/uk) | Medium | **S** | `visual` Cards mode |
| 9 | Word search, then crossword | Very high | Very high | **M** (crossword **L**) | word lists from 6 |
| 10 | Bingo / loto (pictures, words, sounds) | High | High | **S–M** | `visual` grid |
| 11 | Visual week calendar and countdown | Medium | Medium | **S–M** | `visual` |

### Details

#### 1. Tracing landing pages (new pages, almost no new code)

- **Pages to create.** en: `/en/alphabet-tracing/`, `/en/number-tracing/`, `/en/cursive-worksheets/`,
  `/en/letter-of-the-day/`, `/en/handwriting-practice/` (sentences and copywork),
  `/en/ukrainian-alphabet-worksheets/`, `/en/russian-cursive-worksheets/`, `/en/french-cursive-worksheets/`.
  fr: `/fr/alphabet-a-tracer/`, `/fr/chiffres-a-tracer/`, `/fr/ecriture-cursive/`.
  uk: `/uk/propysy-abetka/`, `/uk/propysy-tsyfry/`, `/uk/spysuvannia/`.
  ru: `/ru/propisi-bukvy/`, `/ru/propisi-tsifry/`, `/ru/spisyvanie/`.
- **Keywords.**
  - en: alphabet tracing worksheets, letter tracing worksheets, abc tracing printable, capital and lowercase letter tracing, number tracing worksheets 1-20, cursive alphabet worksheets, cursive writing practice sheets, handwriting practice sheets, letter of the day worksheet, editable name tracing class list.
  - Heritage and immersion (en): ukrainian alphabet printable/tracing, ukrainian cursive alphabet, russian cursive alphabet worksheet, cyrillic handwriting practice, french cursive alphabet, french immersion handwriting.
  - fr: lettres à tracer maternelle, alphabet cursive à imprimer, fiche écriture cursive CP, chiffres à tracer, écriture GS, copie CE1.
  - uk: прописи букв, прописи українська абетка, прописи цифри, прописи для дошкільнят, списування 1 клас.
  - ru: прописи буквы, прописи алфавит распечатать, прописи цифры, прописи для дошкольников, списывание 1 класс.
- **Demand and competition.** The English head terms are among the biggest in printables and are held by
  K5, Education.com, Twinkl and Super Teacher. Long-tail modifiers (cursive, Seyès, Letter size,
  class list, capitals only, 1–20) are served mostly by static PDFs or spam. In uk/ru, the
  [childdevelop.com.ua generators](https://osvita.ua/school/56483/) require registration. Heritage terms
  are served by Etsy, TES and a few static sheets ([ukrainianlessons](https://www.ukrainianlessons.com/handwriting-worksheets/),
  [Whizki](https://whizki.com/learning-hub/printable-library/science/bilingual-eng-ukr/alphabet-knowledge)).
  I found no customisable Cyrillic generator in English.
- **Why we can win.** It is a real generator (any letters, size, ruling, cursive) where most results
  are fixed PDFs. It needs no sign-up, unlike childdevelop. It handles cursive and Cyrillic, unlike
  kissmyskills. It is the only one with Ukrainian/Russian cursive and English UI together, which suits
  Saturday schools and adult learners.
- **Reuse.** The existing presets (`pre_abc`, `pre_up`, `pre_low`, `pre_d09`, `pre_n20`, letter of the
  day, one sheet per name) become each page's default state. Sentences already wrap.
- **Needed once (owner decision, since the page contract forbids touching `build.mjs`).** A
  `variants` field in `meta.json`. Each variant gets its own slug, title, description, h1, lede, help
  text and default state, all from one `page.html`. It must allow **language-specific variants**: the
  heritage pages exist only in en, and hreflang should list only real equivalents. Today the build
  requires all four languages and identical i18n keys.
- **Teacher notes (also the help text).**
  - Group letters by formation family (c a d g o q; l t i j; r n m h b p), not A–Z.
  - Add a start dot and arrows on the large model letter. Static sheets rarely offer this, and it
    makes the pages more than template clones.
  - Be honest about limits. Marck Script's Cyrillic does not join like school copybooks; the current
    FAQ already says so. Look for an OFL school-style Cyrillic cursive later.

#### 2. Lined and grid paper maker

- **Keywords.**
  - en: handwriting paper printable, primary lined paper, kindergarten writing paper, dotted midline paper, story paper / draw and write paper, highlighted handwriting paper, graph paper printable, dot grid paper.
  - fr: papier seyès à imprimer, feuille seyès A4 pdf, lignage seyès, grands carreaux à imprimer, petits carreaux, papier ligné.
  - uk: зошит у косу лінію шаблон, аркуш у клітинку А4 друк.
  - ru: косая линейка распечатать, тетрадь в клетку распечатать, лист в клетку А4, узкая линейка.
- **Demand and competition.** High and evergreen; adults also search for graph paper. Competitors:
  Vertex42, dadsworksheets, thewordfinder, Template.net, Canva, the
  [Lifehacker.ru paper generator](https://lifehacker.ru/generatedpaper/) and
  [osvita.ua templates](https://osvita.ua/school/nus/91205/). In French, "papier seyès" results were
  mostly Canva templates and shops selling notebooks: a weak result set for a precise need.
- **Why we can win.** No other site offers all four school ruling systems in one place, accurate to the
  millimetre, on Letter and A4. Extras that matter to teachers: name/date header, drawing box (story
  paper), margin line, a highlighted writing band (an occupational-therapy favourite), line weight and
  colour.
- **Effort S.** The ruling code exists. Each ruling becomes its own landing page (Seyès, slanted ruling,
  primary, story paper, squares), which also makes this tool a hub for internal links.

#### 3. Pre-writing lines generator (graphisme / графомоторика)

- **Keywords.**
  - en: pre-writing worksheets, tracing lines worksheets, pre-writing strokes, fine motor tracing preschool, tracing lines for toddlers.
  - fr: graphisme maternelle à imprimer, fiches graphisme PS MS GS, boucles, vagues, ponts, graphisme.
  - uk: графомоторика для дошкільнят, доріжки для обведення.
  - ru: графомоторика распечатать, обводилки, дорожки для обводки, прописи для малышей линии.
- **Demand and competition.** Graphisme is a pillar of French maternelle, and "графомоторика" is a
  standard kindergarten term. Supply is **static PDFs**
  ([Pass Education "fichier graphisme"](https://www.pass-education.fr/fichier-graphisme-ps-ms-gs-maternelle),
  Russian kindergarten PDFs). In English the results were spam-heavy. I found no real generator.
- **Why we can win.** Teachers can match the sheet to the child, which no static PDF allows:
  - stroke: vertical, horizontal, diagonal, cross, circle, waves, zigzag, loops, bridges, spiral;
  - size and row count;
  - grey or dotted;
  - start dot and arrow;
  - a picture at each end ("help the bee reach the flower"), taken from ARASAAC.

  "Next step" links lead into name tracing.
- **Effort M.** New path generators drawn in both `svg()` and `draw()`. Paper, layout, PDF, hash and
  storage come from `propisi`; pictures come from `visual`'s loader.
- **Teacher note.** Present the usual order (vertical, horizontal, circle, cross, diagonal, square,
  triangle) as a common progression, not a clinical prescription. This follows the contract's
  no-medical-advice rule.

#### 4. Token boards and picture reward/routine charts

- **Keywords.**
  - en: token board printable, token board template, reward chart printable, sticker chart, potty training chart, toothbrushing chart, chore chart with pictures, routine chart for kids.
  - fr: tableau de motivation à imprimer, tableau de récompenses, tableau de jetons autisme, tableau de routine enfant.
  - uk: таблиця заохочень, жетонна система.
  - ru: таблица поощрений, жетонная система аутизм.
- **Demand and competition.** Generic reward and chore charts have huge demand and stiff competition
  (Canva, Template.net, blogs, Etsy). Token boards are narrower. Competitors there are the
  [special-learning.com maker](https://www.special-learning.com/tools/token-board/), Twinkl (paywalled)
  and single PDFs from agencies such as
  [Texas Education Agency](https://spedsupport.tea.texas.gov/resource-library/autism-toolkit/token-board).
- **Why we can win.**
  - Builds on the visual tool: pictures or the child's own photo kept on the device, bilingual labels.
  - An "I'm working for…" slot, a choice of 3/5/10 tokens, and tokens to cut out with Velcro guides.
  - A routine checklist with pictures and tick boxes.
  - A "bravery chart" for blood tests and treatments, a direct fit for the site's chronically ill
    children audience.
- **Effort S–M.** Reuses `visual`'s library, search, photo handling, grids and PDF.
- **Teacher note.** Frame it as positive reinforcement for one child: achievable steps, quick reward.
  Do **not** build public classroom "clip charts" or behaviour charts, which are widely criticised for
  shaming.

#### 5. Maths facts sheets (uk/ru/fr school formats first)

- **Keywords.**
  - en: addition worksheets within 10/20, subtraction worksheets, number bonds worksheets, ten frame worksheets, missing number, telling time worksheets, multiplication drills.
  - fr: calcul CP à imprimer, additions CE1 à imprimer, tables d'addition, tables de multiplication à imprimer, calcul mental CE1, lire l'heure.
  - uk: приклади з математики 1 клас, приклади в межах 10/20, склад числа будиночки.
  - ru: примеры по математике 1 класс распечатать, примеры в пределах 10/20, состав числа домики.
- **Demand and competition.**
  - English is saturated: [Tim van de Vall](https://math.timvandevall.com/) (about 210 free
    generators), Math-Drills, K5, Super Teacher, Education.com.
  - French: mostly static PDFs from Pass Education, plus Canva templates and miniwebtool.
  - Ukrainian/Russian: few web generators. One is [childdevelop](https://osvita.ua/school/59353/), with
    sign-up to download. Others are 1C/desktop tools on infostart and static documents on
    infourok/naurok.
- **Why we can win (outside English).** Real local formats ("домики/будиночки" number houses, "в
  пределах", French squared paper), a different sheet every time, an answer key, no sign-up, and one
  link for a whole Saturday class. In English, aim only for the long tail; don't fight for "addition
  worksheets".
- **Effort M, growing to L.** Ship in phases: (a) +/− within 10/20 and number houses; (b) compare
  (< > =) and missing numbers; (c) times tables; (d) clocks.
- **Teacher note.** Young children need 10–20 large problems per page, not 100. Add ten frames for the
  youngest. Offer timed "mad minute" drills as an option, never the default; they add stress for
  anxious children.

#### 6. High-frequency words hub

- **Keywords.**
  - en: dolch sight words list printable, fry sight words, sight word worksheets/flashcards, kindergarten sight words, heart words.
  - Canada-specific (en): french sight words kindergarten, french immersion sight words. These look low-competition.
  - fr: mots outils CP, mots fréquents CP, mots invariables CE1.
  - uk: словникові слова 1 клас.
  - ru: словарные слова 1/2 класс.
- **Demand and competition.** High demand. English competition is strong (K5, Education.com, Super
  Teacher, This Reading Mama, Kuraplan).
- **Why we can win.** One list leads to sheets the site already makes: tracing, spelling with audio,
  syllables and word cards. Later, word search and bingo too. Build it as hub pages listing words by
  level, with "open in…" links that carry the list in the `#hash`.
- **Licensing.** The Dolch list (1936) is widely republished freely. Fry's *1000 Instant Words* is sold
  in books: a plain list of common words is probably not protectable, but don't copy any publisher's
  layout or grouping. For French, use Éduscol's published frequency list.
- **Teacher note.** Teach these as "heart words": decode the regular part and learn the tricky part by
  heart, rather than drilling whole-word memorisation. That makes the help text genuinely expert.

#### 7. Social story builder

- **Keywords.**
  - en: social story template, social stories for autism free, social story maker, social story doctor / blood test / first day of school / new school.
  - fr: scénario social autisme, histoire sociale à imprimer.
  - uk: соціальна історія аутизм.
  - ru: социальные истории для детей с аутизмом, социальная история к врачу.
- **Competition.** Storyboard That (freemium), [special-learning](https://www.special-learning.com/tools/social-story/),
  Template.net, Twinkl, the [Autism Speaks templates](https://autismspeaks.org/family-services/personalized-stories)
  and Etsy packs.
- **Why we can win.**
  - The audience matches exactly: the doctor, blood test and hospital templates already exist.
  - Bilingual output.
  - Photos stay on the device, which matters for home and medical photos.
  - Prints as a fold-in-half booklet.
  - Pages per situation ("blood test", "MRI", "first day at a new school in Canada") hold different
    real text, so they are not thin.
- **Effort M.**
- **Cautions.** "Social Stories" is Carol Gray's trademark, so use the generic wording and describe
  honestly. Give no clinical claims. Ideally have a child-life specialist review the medical stories.

#### 8. Bilingual picture flashcards (imagier / картки)

- **Keywords.**
  - en: printable picture flashcards, bilingual flashcards english french/ukrainian, ESL picture cards.
  - fr: imagier à imprimer, imagier maternelle.
  - uk: картки для дітей роздрукувати, картки Домана.
  - ru: карточки для детей распечатать, карточки Домана, карточки по темам.
- **Why we can win.** `visual`'s Cards mode already prints cut-out picture cards with a second-language
  line. Add theme sets (animals, food, clothes, body, school, feelings) and large word-only cards.
  Newcomer families need English–Ukrainian and French–Ukrainian sets. Offer word-only cards, but don't
  endorse the claims behind the Doman method.
- **Effort S.** Mostly variant pages and theme lists.

#### 9. Word search, then crossword

- **Keywords.**
  - en: word search maker, word search generator, printable word search for kids, picture word search.
  - fr: mots mêlés à imprimer, générateur de mots mêlés, and **mots cachés** (the Quebec term), mots croisés à imprimer.
  - uk: філворд створити онлайн, кросворд генератор.
  - ru: филворд составить онлайн, генератор кроссвордов.
- **Competition.** Very high: Canva, Adobe Express, Discovery Puzzlemaker, Super Teacher, edu-games,
  kissmyskills, miniwebtool and [univers.studio](https://univers.studio/fr/wordsearch/).
- **Why we can win (narrowly).**
  - Correct Cyrillic (й ї є ґ, apostrophe handling).
  - The Quebec wording.
  - Early-reader modes: picture clues, only left-to-right and top-to-bottom, big letters, a
    capitals/lowercase choice.
  - It takes the week's spelling list from the spelling tool.
- **Effort M** (crossword **L**).
- **Teacher honesty.** Word searches add little to literacy. Present them as a calm activity and as
  practice with the week's words, not as reading instruction.

#### 10. Bingo / loto

- **Keywords.**
  - en: bingo card generator, printable bingo cards, sight word bingo, picture bingo.
  - fr: loto à imprimer, loto des sons, loto des mots.
  - uk: лото для дітей роздрукувати.
  - ru: лото для детей распечатать.
- **Competition.** High: [Tim's bingo](https://bingo.timvandevall.com/), edu-games, Teach Starter,
  bingocardcreator, Canva.
- **Why we can win.** Picture bingo for speech therapy and ESL, a unique card for each child, caller
  cards, and French maternelle's "loto" tradition.
- **Effort S–M.**

#### 11. Visual week calendar and countdown

- **Keywords.**
  - en: visual calendar for kids printable, weekly picture schedule, countdown calendar printable.
  - fr: calendrier visuel enfant, semainier enfant à imprimer.
  - uk: візуальний календар для дітей.
  - ru: визуальный календарь для ребенка.
- **Why it fits.** Countdowns to a hospital stay or a treatment day, and a week overview for autistic
  children (school, home and therapy days).
- **Effort S–M.**

### Not recommended

- **Per-name pages**: see section 4.
- **AI-generated worksheets.**
- **Colouring pages.** Demand is huge, but they need original line art.
- **Public behaviour charts.**
- **Accounts or "save to cloud".** They would break the core promise.

---

## 4. Programmatic pages: `/en/name-tracing/emma/`?

**Verdict: don't.**

- **No added value.** A per-name page is the same tool with different default text, and typing a name
  takes two seconds. That is close to the definition in Google's
  [March 2024 spam policies](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)
  ("scaled content abuse": many pages made mainly to rank, however they are produced).
- **Site-wide risk.** Quality signals apply to the whole site. John Mueller has
  [warned](https://www.techwyse.com/news/search-seo/google-john-mueller-programmatic-seo-site-trust-recovery)
  that programmatic sites can lose Google's trust and take a long time to win it back. A few thousand
  name pages could pull down the four strong pages.
- **Hard to win anyway.** Name queries are full of Etsy personalised products and spam.

**Do instead:**
- **Intent variants** (section 3, #1): about 10–20 per language, each with its own default state, help
  text and sample images.
- **One "examples" gallery per tool**, e.g. `/en/name-tracing/examples/`: 12–20 sample images with a
  teacher's note on when to use each, each opening the exact sheet through a `#hash` link. Hash links
  create no extra indexable URLs.

---

## 5. Top 5 SEO actions for the existing pages

1. **Make the presets indexable (variant pages).** This is the biggest lever. Besides the tracing
   variants, candidates include:
   - First/Then board, choice board, communication board, picture cards, hospital and doctor schedules (`visual`);
   - syllable tables (BA BE BI / МА-МО-МУ) and word pyramids (`syllables`);
   - spelling test maker and Look-Say-Cover-Write-Check (`dictee`).

   Each needs a real title and description, 300–600 words of its own help text, and its own sample
   images. Add them to the sitemap with hreflang only where a true equivalent exists.
2. **Ship real images.** Today every tool shares one site-wide link-preview image (`site-{lang}.png`),
   and no page has a static image of a sheet.
   - Render 3–6 sample sheets per page as WebP/PNG (`dev/shot.py` can do it at build time), with
     descriptive file names and alt text ("cursive-alphabet-tracing-letter.png").
   - Make a link-preview image for each tool and language (`dev/og.py`).
   - Make 2:3 Pinterest images (1000×1500).

   This opens Google Images, a major entry point for printables, and gives better previews when parents
   share in Telegram and WhatsApp.
3. **Set up a measurement loop that adds nothing to the site.**
   - Verify a Search Console **Domain property** by DNS TXT in Cloud DNS (no code, no cookies). Add Bing
     Webmaster Tools, which can import from Search Console.
   - Submit the sitemap and check indexing for all four languages.
   - Each month, rewrite titles and descriptions to match the queries that actually bring impressions.
     For example, test "Editable" or "Printable PDF" in the English tracing title, and "en ligne" in the
     French dictée title.
   - Skip FAQ and HowTo structured data: Google limited those rich results in 2023. Keep the existing
     `WebApplication` markup.
4. **Link the tools by need.**
   - A "Next step" block in each tool, passing the same words along in the `#hash`: tracing → spelling
     → syllables → cards.
   - Collections on the home page: "Starting school", "Doctor & hospital", "French immersion at home",
     "Saturday school (Ukrainian/Russian)".
   - Footer or hub links to every variant page in the current language, plus breadcrumbs on variant
     pages.
5. **Earn links from places that list free tools.**
   - [osvita.ua](https://osvita.ua/school/59353/) writes roundups of generators and has covered tools
     that require registration. The pitch: "no registration, Ukrainian cursive".
   - [outilstice.com](https://outilstice.com/2026/01/puzzlegenio-creer-facilement-des-mots-croises-et-jeux-pedagogiques-en-ligne-gratuitement-et-sans-inscription/)
     reviews French tools that are free and need no sign-up.
   - ARASAAC's own materials and software listings.
   - Canadian Parents for French chapters, Ukrainian school networks (e.g.
     [ULEC, University of Alberta](https://www.ualberta.ca/en/canadian-institute-of-ukrainian-studies/centres-and-programs/ulec/index.html)),
     hospital child-life programs and autism organisations' resource lists.
   - In parent and teacher groups, answer real questions; don't post drive-by links.

### Pinterest (worth a separate effort)

- Claim the domain by **DNS TXT**. Don't install the Pinterest tag or the `pinit.js` button: both are
  trackers. A plain `pinterest.com/pin/create/button/?url=…&media=…&description=…` link works without
  scripts.
- Make one pin per variant and language from real sheets, with clear text overlay. Set up boards per
  topic and language (e.g. "Visual schedules for autism", "Écriture maternelle", "Ukrainian for kids").
- **Link each pin to the exact sheet** using a `#hash` preset, so the click opens what the image showed.
- Pin fresh images every week with Pinterest's own scheduler. Start seasonal topics 6–8 weeks early:
  back-to-school from late June, letter-of-the-day sets in August.
- Pinterest's own analytics work for a claimed domain, which adds no tracking to almerico.org.

---

## 6. Earning a little without breaking trust

**Constraints first:**
- The README, privacy page and FAQ promise "no accounts, cookies, analytics or ads… nothing to buy".
  That promise is the edge over Canva, Twinkl and ad-funded generators.
- ARASAAC pictograms are CC BY-NC-SA. ARASAAC's terms say ["DO NOT MAKE COMMERCIAL USE OF THEM"](https://aulaabierta.arasaac.org/en?p=66857)
  and exclude use "within any product or publication for commercial purposes". That rules out ads and
  paid packs on any page or product that uses the pictograms: schedules, token boards, social stories
  and picture bingo. Before adding even a donation link on those pages, ask ARASAAC by email; their
  terms say to contact them for questions outside the terms.

**What to do:**
1. **Ko-fi, as a plain link (no widget script).** One-off tips carry no platform fee on Ko-fi's free
   plan; card processing still applies. The shop and memberships carry 5%
   ([wmtips](https://www.wmtips.com/technologies/compare/github-sponsors-vs-ko-fi/),
   [comparison](https://www.lilachbullock.com/buy-me-a-coffee-vs-ko-fi/)). Buy Me a Coffee takes a flat 5%.
   GitHub Sponsors takes 0% on personal accounts, but parents and teachers aren't on GitHub.
   - Placement: footer, plus one calm line after a PDF download ("This sheet was free. If it helped,
     you can help keep the site running"). No pop-ups, no counters.
   - Expect a thank-you jar, not income: tens of dollars a month at modest traffic.
2. **A sponsor credit (optional).** For example, a community foundation or credit union funds the
   Saturday-school pages, credited in plain text with no tracking and no logo wall. Small Canadian
   community grants for newcomer families or inclusion projects are also worth a look.
3. **Paid packs: maybe later, and only from your own content.** For example, a "pay what you want"
   year of letter-of-the-day sheets, or a Ukrainian Saturday-school starter pack, on the Ko-fi shop. Use
   your own text and the OFL fonts: the OFL allows selling documents made with the fonts, but not the
   fonts themselves. Never include ARASAAC images, and never lock a generator feature.
4. **Affiliate links: skip.** At most, one clearly disclosed "supplies we use" page (laminator, Velcro
   dots, dry-erase sleeves, a visual timer), kept off the ARASAAC pages. Earnings would be tiny, and it
   contradicts the "nothing to buy" FAQ line.
5. **Ads: no.**
   - Display ads need cookies and a consent banner (GDPR visitors, Quebec Law 25), which breaks the
     privacy promise.
   - Google can treat a site as child-directed even without tagging, and then
     [disables interest-based and remarketing ads](https://support.google.com/adsense/answer/3248194?hl=en),
     so earnings per page drop.
   - Rough illustration (my assumption, not measured): 20,000 pageviews a month at $3–10 per thousand
     comes to about $60–200 a month.
   - Ads beside a sheet for an autistic or sick child add visual noise and risk "autism cure" or
     supplement ads.
   - ARASAAC's non-commercial terms apply on the picture pages.

---

## 7. Suggested sequence (90 days)

1. **Weeks 1–2.** Search Console and Bing via DNS. Add the `variants` feature to the build (owner).
   Ship 6–8 English tracing variants plus fr/uk/ru equivalents, sample images, and a preview image per
   tool.
2. **Weeks 3–4.** Lined and grid paper maker with ruling variant pages. Pinterest account claimed by
   DNS; first 30 pins.
3. **Month 2.** Pre-writing lines generator; token boards and reward/routine charts; outreach to
   osvita.ua, outilstice and ARASAAC.
4. **Month 3.** Maths phase 1 (uk/ru/fr: number houses, +/− within 10/20); high-frequency words hub.
   Then re-rank the remaining list using Search Console queries.

---

## Sources consulted

- Repo: `README.md`, `docs/page-contract.md`, `build.mjs`, `src/pages/*/meta.json`, `src/pages/*/page.html`
- [Tim van de Vall maths generators](https://math.timvandevall.com/) · [Tim's bingo](https://bingo.timvandevall.com/)
- [Super Teacher Worksheets generators](https://www.superteacherworksheets.com/full-generators-index.html)
- [kissmyskills handwriting maker (fr)](https://kissmyskills.com/fr/pages/handwriting-worksheet-maker)
- [osvita.ua: childdevelop generators roundup (2024)](https://osvita.ua/school/59353/) · [osvita.ua: Ukrainian propysy generator](https://osvita.ua/school/56483/)
- [Lifehacker.ru paper generator](https://lifehacker.ru/generatedpaper/) · [osvita.ua A4/A5 sheet templates](https://osvita.ua/school/nus/91205/)
- [Pass Education: fichier graphisme](https://www.pass-education.fr/fichier-graphisme-ps-ms-gs-maternelle)
- [outilstice: Puzzlegenio review (free, no sign-up)](https://outilstice.com/2026/01/puzzlegenio-creer-facilement-des-mots-croises-et-jeux-pedagogiques-en-ligne-gratuitement-et-sans-inscription/)
- [univers.studio word search (fr)](https://univers.studio/fr/wordsearch/) · [miniwebtool fiches d'écriture](https://miniwebtool.com/fr/fiches-ecriture/)
- [special-learning token board](https://www.special-learning.com/tools/token-board/) · [special-learning social story](https://www.special-learning.com/tools/social-story/) · [TEA token board](https://spedsupport.tea.texas.gov/resource-library/autism-toolkit/token-board)
- [ukrainianlessons handwriting worksheets](https://www.ukrainianlessons.com/handwriting-worksheets/) · [Whizki bilingual ENG/UKR](https://whizki.com/learning-hub/printable-library/science/bilingual-eng-ukr/alphabet-knowledge)
- [K5 Learning Dolch/Fry flashcards](https://www.k5learning.com/blog/k5-adds-free-and-printable-dolch-and-fry-sight-words-flashcards) · [Dolch word list (Wikipedia)](https://en.wikipedia.org/wiki/Dolch_word_list)
- [ARASAAC terms of use](https://aulaabierta.arasaac.org/en?p=66857)
- [Google: March 2024 core update and spam policies](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) · [Mueller on programmatic SEO trust](https://www.techwyse.com/news/search-seo/google-john-mueller-programmatic-seo-site-trust-recovery)
- [AdSense: child-directed treatment](https://support.google.com/adsense/answer/3248194?hl=en)
- [GitHub Sponsors vs Ko-fi fees](https://www.wmtips.com/technologies/compare/github-sponsors-vs-ko-fi/) · [Buy Me a Coffee vs Ko-fi](https://www.lilachbullock.com/buy-me-a-coffee-vs-ko-fi/)
- [rankhero: "tracing font" volume](https://www.rankhero.com/keywords/tracing-font)
