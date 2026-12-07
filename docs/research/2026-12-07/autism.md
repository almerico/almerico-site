# almerico.org: new tools for autistic and neurodivergent children

A review written from four points of view: a speech-language pathologist (SLP), an occupational therapist (OT), a behaviour analyst (BCBA) and a parent of an autistic child. No repo files were changed.

Date: 2026-12-07

---

## 0. Method and limits

- **Read:** `README.md`, `docs/page-contract.md`, `build.mjs` (how assets are published), `src/pages/visual/page.html` (state, templates, layouts, renderers, PDF, ARASAAC search) and `src/pages/visual/pictos.json`.
- **Searched:** the web in English, French, Russian and Ukrainian for each tool type. I looked at what ranks (generators, static PDFs, paid marketplaces, apps). I also checked trademark and licence pages and evidence summaries.
- **Limits:**
  - No keyword-volume tool was available, and Google/Bing/DDG autocomplete endpoints are blocked from this sandbox. "Demand signal" below therefore means what the search results look like: how many dedicated tools, apps and paid packs exist, and whether anything exists in fr/uk/ru. It is not a measured search volume.
  - `api.arasaac.org` is blocked from this sandbox (proxy 403).
  - `https://arasaac.org/developers/api` could not be opened (permission request not answered). ARASAAC image options such as black-and-white, skin/hair colour and tense markers are therefore **unverified**; check them before building idea 14.

## 1. What exists today (relevant facts from the code)

**The five modes:**

| Mode | What it offers |
|---|---|
| Schedule (`s`) | Vertical or horizontal, optional times and a "done" box, max 20 steps |
| First/Then (`f`) | Also offers a "Now/Next" heading |
| Choice (`c`) | 2–6 options |
| Communication board (`b`) | 3–6 × 3–6 grid, Fitzgerald colours, max 72 cells |
| Cards (`k`) | 1.5″ / 2″ / 3″ squares with cut lines, max 60 |

**Templates:**
- Schedule (7): morning, bedtime, school day, doctor, blood test, hospital day, dentist.
- Board (4): core (20 words), hospital (24), feelings (16), school (20).
- Choice (4), including a small calming set: rest, hug, ear defenders, water.
- First/Then (5).
- Cards (2): routine, medical.

**Library and options:**
- 160 hand-picked ARASAAC pictograms in 8 categories, labelled natively in en/fr/uk/ru.
- Optional second-language line, letter case, label size, own photos (kept local and left out of links), text-only cards.

**Engine:**
- Each layout function returns a display list (`ops`: rect, path, line, image, text, hit area).
- That list is drawn to SVG for the preview and to canvas → jsPDF (200 dpi raster) for the PDF.
- A new layout is typically **20–80 lines**. The SVG already emits `hit` rectangles with item indexes, which is useful for any on-screen/tap mode.

**Where the real cost lies:**
- For most new tools the cost is **content, not code**: new pictograms picked by hand with four native labels, plus templates written natively in four languages.
- ARASAAC has no Ukrainian keywords. A Ukrainian search is sent to the `ru` and `en` endpoints with the Ukrainian text, so many Ukrainian queries find little. The curated `uk` labels are a real asset.

**Structure:**
- The mode switcher is a 5-column row. More than one or two extra modes will need grouping (e.g. "Schedules / Boards / Cards / Motivation / Stories") or sibling pages.
- The build publishes extra files from a page folder at `/assets/<id>/`. Sibling pages could therefore load a shared engine from `/assets/visual/engine.js` plus `pictos.json`. Under the page contract that needs the visual page's owner to agree to extract the engine. I recommend it for the bigger new tools, because separate pages also rank better for separate searches ("token board" vs "visual schedule").

## 2. Key market findings

- **French, Russian and Ukrainian have almost no generators.**
  - French searches for token boards, social stories and visual timers return mostly PDF guides from academies and autism resource centres, plus app lists. Russian and Ukrainian searches return methodology PDFs and journal articles.
  - A free, no-sign-up, multilingual generator would be close to alone in those languages. This is the strongest strategic signal.
- **English has many static PDFs and few good generators.**
  - Most English results are fixed PDFs on TpT, TES, Twinkl and Etsy, often paid or behind an account.
  - The closest generator, [Special Learning's token board maker](https://www.special-learning.com/tools/token-board/), is free but asks you to fill in a form first. Its printed headings are English only and it has no photo upload.
- **Free AAC already exists:** [Cboard](https://www.cboard.io/) is free, open-source and in 46 languages, with text-to-speech and PDF export. You need an account to save boards reliably.
- **Trademarks found, several of them material:**
  - **Time Timer** holds a registered colour mark: "the color red as applied to the face of timers and software featuring an image of a timer face" (Reg. 5592875, [Justia](https://trademark.justia.com/872/69/n-87269950.html)). A web visual timer must not use a red disc.
  - **Zones of Regulation** is a trademark. [Its sharing policy](https://zonesofregulation.com/sharing-the-zones/) asks that derivative works not be posted openly. It even calls a red-feelings visual titled "Emotional Zones" likely confusing.
  - **PECS** is a registered mark of Pyramid Educational Consultants (registered 2012, renewed 2022; [record](https://trademarkdir.com/trademark/pecs-85366856)). The **current ru/uk page titles say "карточки ПЕКС"**, and the English description says "PECS-style cards".
  - **Social Stories™** is Carol Gray's mark; her site uses ™ ([carolgraysocialstories.com](https://carolgraysocialstories.com/social-stories/)).
  - **Wong-Baker FACES** may not be modified or coloured, and publication requires permission ([FAQ](https://wongbakerfaces.org/faq/)).
- **A core word list you can use:** Project Core's **Universal Core** 36-word list is licensed **CC BY 4.0** ([UNC CLDS](https://www.med.unc.edu/ahs/clds/universal-core-vocabulary/)).
- **Evidence:**
  - The 2020 NCAEP review lists 28 evidence-based practices, including Visual Supports, Social Narratives, Task Analysis, Reinforcement, AAC, Self-Management, Cognitive Behavioral/Instructional Strategies and Exercise & Movement ([AFIRM/NCAEP list](https://autismpdc.fpg.unc.edu/ebps/)).
  - Sensory-based interventions other than Ayres Sensory Integration® (e.g. sensory diets, assorted sensory approaches) show mostly null or mixed results in the [Autism CRC review summarised by NDIS](https://ndis.gov.au/about-us/research-and-evaluation/early-childhood-interventions-research/autism-crc-early-intervention-report/sensory-based-interventions).
  - A meta-analysis on AAC and speech ([Millar, Light & Schlosser 2006](https://pubmed.ncbi.nlm.nih.gov/16671842/)) found no case of decreased speech: 89% showed modest gains.
- **Audience:** 298,128 people arrived in Canada under CUAET (the Ukrainian emergency-travel programme) between Mar 2022 and Apr 2024 ([IRCC](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/ukraine-measures/key-figures.html)). In Ottawa, CHEO and the airport made a social-story video to prepare neurodiverse children for travel ([CHEO](https://www.cheo.on.ca/en/news/creating-smoother-travel-for-neurodiverse-children.aspx)), which shows local appetite for "what will happen" material.

## 3. Summary table

**Effort:**
- **S:** about 1–2 days including four-language text.
- **M:** about 3–6 days.
- **L:** about 2 weeks or more.

**Cheap reuse:** whether the idea mostly reuses the existing layout, render and PDF code and `pictos.json`.

| # | Idea | Where it lives | Effort | Cheap reuse of pictogram engine | Demand signal |
|---|---|---|---|---|---|
| 1 | Token board | New mode in visual tool | S–M | **Yes** | Strong in en, clear in fr, nothing in uk/ru |
| 2 | Step-by-step sequences + toilet-training pack (+ winter dressing) | Templates + strip option in Schedule | S | **Yes** | Strong (many paid packs) |
| 3 | Picture stories ("what will happen") | New mode (or sibling page on the shared engine) | M | **Yes** | Strong en, gap fr/uk/ru |
| 4 | Feelings scale + daily check-in | New mode | S–M | **Yes** | Very strong (flooded with static printables) |
| 5 | Calm-down and break kit | Templates for Choice, Board, Cards | S | **Yes (cheapest)** | Strong |
| 6 | Keyring / lanyard cards, double-sided bilingual | New sizes in Cards | S | **Yes** | Medium-strong (teachers; Quebec "pictogrammes portatifs") |
| 7 | Home–school daily sheet ("Today at school") | Board template + tick marks, or small new layout | S–M | **Yes** | Medium (fr "cahier de liaison" is universal) |
| 8 | Week board: week plan, tick chart, countdown | New mode | M | **Yes** | Strong generic (routine/reward charts) |
| 9 | Visual timer (screen) + wait card + countdown strip | New page (+ card templates) | M | Partly | Very strong but crowded with apps |
| 10 | Screen mode: tap-to-done schedules, talking boards | Add-on to visual tool | M | **Yes** (hit areas exist) | Medium-strong ("free AAC app") |
| 11 | "All about me" passport with pre-translated phrases | New page | L | Partly | Strong (NHS passports, Quebec "portrait"), unique angle |
| 12 | Observation sheets (toileting log, ABC, sleep, scatterplot) | New page | M | Partly (renderer, few pictos) | Medium (BCBA/parent) |
| 13 | Core vocabulary upgrade (Universal Core 36, fixed core, fringe pages) | Templates + small layout option | S | **Yes** | Medium (SLPs) |
| 14 | Print options: ink saver B&W, colouring, skin/hair, high contrast | Global option | S | **Yes** | Weak search, high practical value |
| 15 | "Where does it hurt?" hospital board | Board template + body-map layout | M | Partly | Medium (hospital audience) |

---

## 4. The ideas

### 1. Token board ("I'm working for…")

**What it is**
- A strip or board with:
  - a reward picture ("I'm working for…");
  - 3, 5 or 10 token spaces (circles or squares);
  - an optional task picture.
- A second page of matching tokens to cut out: stars, ticks, any ARASAAC picture, or the child's own photo of a favourite thing.
- A variant: First/Then with tokens on the "First" side.

**Who and when**
- BCBA, teacher or parent, for effortful tasks: homework, a dentist chair, a haircut, therapy, toilet sits.
- Typical request: the therapist makes a "5 tokens for the dinosaur" board, copies the link and the parent prints the same thing at home.

**Why it beats what exists**
- The best free maker asks for a form first, prints English headings only and has no photo upload.
- Most others are fixed PDFs or iOS-only apps.
- Ours: four languages plus a second line, ARASAAC rewards, own photo, Letter/A4, and a shareable link.

**Fit with the code**
- New mode `t`. State: `{n:3–10, shape, items:[reward, token], tokens:true}`.
- Layout: a title band, a reward slot (existing `cardOps`), and a row of `r` ops with `r=w/2` for circles.
- The token sheet is `layK` at a fixed 25–32 mm size. About 100–150 lines plus i18n.
- Needs about 10 new pictograms: star, sticker, prize, trophy, tick, "I'm working for", tablet time, bubbles, etc.

**Effort:** S–M. **Cheap engine reuse:** yes.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | token board printable, token board template, token chart |
| fr | tableau de jetons, économie de jetons autisme, tableau de renforcement |
| ru | жетонная система, жетонная доска |
| uk | жетонна дошка, система жетонів |

Signal:
- English: a dedicated maker ([Special Learning](https://www.special-learning.com/tools/token-board/)), [Nick Helps token boards](https://www.nick.com/nick-helps/totally-awesome-token-boards/), [Vanderbilt caregiver tip sheet](https://vkc.vumc.org/assets/files/tipsheets/Token_System_Caregiver.pdf), iOS "My Token Board", Twinkl collections.
- French: the iOS app "Tokenat".
- Russian: academic PDFs only.

**Evidence (honest)**
- Token systems are a reinforcement procedure. "Reinforcement" is on the NCAEP list; token economy is not listed separately.
- They work when set up well: a reward the child actually wants, few tokens to start, and earned tokens never removed unless the BCBA plans it.
- Make no claims about meltdowns or behaviour.

**Team notes**
- BCBA: default to 3–5 tokens, with the reward always visible.
- Parent: say plainly that small tokens are a choking risk for children who mouth objects. The Special Learning page warns about this too.
- Affirming practice: do not suggest tokens for "calm body" during distress.

---

### 2. Step-by-step sequences + toilet-training pack

**What it is**
- Short numbered strips for one self-care task:
  - handwashing (water on, soap, rub, rinse, dry, water off);
  - toileting (pants down, sit, wee/poo, wipe, flush, pants up, wash hands);
  - toothbrushing, blowing the nose, getting dressed;
  - **winter dressing** (snow pants, boots, coat, hat, mittens). This is a daily problem in Ottawa kindergartens and daycares, and generic packs rarely cover it.
- Layouts: two or three strips per page to cut apart (above the sink, inside the toilet door), or one big strip.
- The toilet pack adds an "I need the toilet" card, a door sign and the toileting log from idea 12.

**Who and when**
- OT and parent during toilet training.
- Daycare and kindergarten washrooms; mornings in winter.

**Why it beats what exists**
- Existing sequences are fixed PDFs: one order, one set of pictures, English only.
- Families need to remove steps, swap potty for toilet, standing or sitting, wipes or paper, and photograph their own bathroom.
- The existing engine already does all of that.

**Fit with the code**
- Schedule templates, using the existing horizontal layout `laySH`. Add:
  - a "number the steps" option (replaces times);
  - a "strips per page" option (1/2/3).
- About 35 new pictograms: toileting steps, handwashing steps, toothpaste/spit/rinse, winter clothes.

**Effort:** S. **Cheap engine reuse:** yes.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | potty training visual, toilet visual schedule, hand washing visual sequence, toileting visual autism |
| fr | séquentiel lavage des mains, séquence toilettes pictogrammes, apprentissage de la propreté autisme, s'habiller l'hiver pictogrammes |
| ru | алгоритм мытья рук в картинках, приучение к горшку карточки |
| uk | алгоритм миття рук, привчання до горщика картки |

Signal:
- [Vanderbilt toilet-training guide](https://vkc.vumc.org/assets/files/resources/toilettrainasd.pdf), [Milestones toolkit "using a visual schedule"](https://www.milestones.org/resources/tool-kits/toilet-training-tool-kit/using-a-visual-schedule), [Autism Queensland "Steps to toileting"](https://aqkis.autismqld.com.au/resources/steps-to-toileting/), [Continence Foundation step-by-step](https://www.continence.org.au/about-incontinence/children-and-young-people/toilet-skills/step-by-step-guide-to-toileting/).
- Many paid Etsy and Payhip packs.

**Evidence (honest)**
- Task analysis and visual supports are both on the NCAEP list.
- Give no medical advice. The help text should say: pain, constipation or holding on are things to raise with the child's doctor.

**Team notes**
- OT: fewer steps is better at first; teach one step at a time.
- Parent: choose modest ARASAAC toileting pictures; offer a "sit to wee" variant.

---

### 3. Picture stories ("What will happen")

**What it is**
- A short first-person story: one sentence and one picture per panel.
- Layouts: one panel per page (a book), 2, 4 or 6 per page, or a folded half-Letter/A5 booklet.
- Templates written by the team with `[name]` and `[place]` placeholders:
  - medical: blood test, dentist, vaccination, hospital stay;
  - everyday: haircut, first day of school, a substitute teacher, a fire drill, a new baby, visiting grandparents;
  - travel and moving: airport and flight, **moving to a new country or school** (for newcomer families).

**Who and when**
- Parents in the days before a medical visit.
- Teachers before a fire drill or field trip; Child Life staff; newcomer families before the first school day.

**Why it beats what exists**
- English options are static templates ([Autism Speaks](https://autismspeaks.org/family-services/personalized-stories)), apps, or generators with accounts or upsells.
- In French, "scénario social" results are guides and apps; in Russian and Ukrainian, only methodology PDFs.
- Ours: four languages, a bilingual line (the child reads French at school, the parent reads Ukrainian at home), and a real photo of the actual clinic.

**Fit with the code**
- New mode `y`, or a sibling page on the shared engine.
- Raise the label limit from 80 to about 160 characters; `wrap()`/`fitLabel()` already do multi-line text. Reuse `prepSlot`/`cardOps`.
- New code: page imposition for the folded booklet.
- The link stays short: about 10 panels × 120 characters ≈ 1–2 KB.
- The main cost is writing about 12 stories × 8 sentences × 4 languages natively.

**Effort:** M. **Cheap engine reuse:** yes.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | social story template, social story maker, social story for haircut / dentist / doctor |
| fr | scénario social, histoire sociale autisme, scénario social dentiste |
| ru | социальная история аутизм, социальные истории в картинках |
| uk | соціальна історія для дитини з аутизмом |

Signal:
- [Special Learning social story creator](https://www.special-learning.com/tools/social-story/), App Store "Social Story Creator & Library", [Stanford iCanGo](https://ed.stanford.edu/node/6765).
- The CHEO and airport social-story video.
- Russian/Ukrainian results are method PDFs only ([example](https://shkolasanatornayanizhnevartovsk-r86.gosweb.gosuslugi.ru/netcat_files/userfiles/Kursy_dlya_roditeley/Aprel_/Metod_Sotsialnye_istorii_Aprel_2022.pdf)).

**Evidence (honest)**
- "Social Narratives" is on the NCAEP list. Results vary between studies.
- Stories should describe what happens, not order the child about.

**Team notes**
- SLP: first person, present tense, "might/may" rather than promises. Never write "it won't hurt".
- Parent: check the details with the clinic, e.g. whether numbing cream is offered.
- Naming: **don't call it "Social Stories"** (Carol Gray's ™). Use "picture story", "histoire en images" / "scénario social", "история в картинках" / "соціальна історія". The generic phrases in fr/ru/uk are common usage.

---

### 4. Feelings scale + daily check-in

**What it is**
- **(a) A feelings scale.** A vertical scale of 3 or 5 steps. Each row has:
  - a number;
  - one shade of a single colour (or a neutral grey, or a colour the user picks);
  - a feeling picture;
  - "what it looks like";
  - "what helps", filled with calm-down pictures (idea 5).
- **(b) A daily check-in.** "Today I feel…": 4–9 feelings with a velcro or marker spot, plus an "I need…" row.

**Who and when**
- SLP, OT, psychologist, teacher and parent: morning circle, after school, building a self-regulation plan with a therapist.

**Why it beats what exists**
- Thousands of static printables, mostly English. Many are Zones-derived, which is legally risky given its sharing policy.
- Ours: editable levels and wording, ARASAAC pictures, four languages, and no tie to any trademarked programme.

**Fit with the code**
- New mode `e`. Rows reuse the `laySV` logic: a number column where the time goes, and two slots per row (feeling, helps).
- The check-in is a Choice/Board template with a tick option.

**Effort:** S–M. **Cheap engine reuse:** yes.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | feelings thermometer printable, emotion check in chart, feelings chart for kids |
| fr | thermomètre des émotions, échelle des émotions, météo des émotions |
| ru | термометр эмоций, шкала эмоций |
| uk | термометр емоцій, шкала емоцій |

- "Météo des émotions" is a very common French classroom phrase, but at least one commercial product uses it as a name. Check before putting it in a title.
- Signal: search results are flooded with "feelings thermometer" printables and TES and Etsy listings.

**Evidence (honest)**
- Self-management and cognitive-behavioural strategies are on the NCAEP list. There is little direct evidence for any particular scale format.
- Present it as a communication tool, not therapy.

**Team notes**
- No "zones" wording.
- No four-colour blue/green/yellow/red set mapped to tired/calm/worried/angry.
- Don't use "Incredible 5-Point Scale", which is a book title.
- All feelings are OK: no "good/bad" or red/green moral framing.

---

### 5. Calm-down and break kit

**What it is**
- Templates for the existing modes:
  - "What helps me feel calm" choice board;
  - a break menu (movement and quiet options);
  - "I need a break", "help" and "too loud" cards;
  - a calm-corner poster (notice → choose → come back);
  - a desk break pass.
- It extends the existing calming choice template (rest, hug, ear defenders, water).

**Who and when:** OT, teacher and parent: classroom, home, waiting rooms.

**Why it beats what exists**
- Twinkl, TpT and Etsy decks are fixed, and often paid or in English only.
- From the OT's side, the whole point is that the choices are individual: some children hate hugs, some need to move. An editable kit is therefore better than any fixed deck.

**Fit with the code**
- Templates for the `c`, `b` and `k` modes.
- About 25 new pictograms: deep breath, count, squeeze ball, fidget, chewy, swing, jump/trampoline, wall push, blanket, tent/quiet corner, walk, bubbles, colouring, dim lights, sunglasses, hood.

**Effort:** S. **Cheap engine reuse:** yes, the cheapest idea here.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | calm down cards printable, coping skills cards, sensory break cards, break card, movement break cards |
| fr | cartes de retour au calme, coin calme pictogrammes, pause sensorielle, carte pause |
| ru | карточки для успокоения, сенсорная пауза |
| uk | сенсорна пауза, куточок спокою |

Signal: [Twinkl movement-break cards](https://www.twinkl.com/resource/t-s-729-time-for-a-movement-break-visual-support-cards), [Sanford "Keep Cool" cards](https://fit.sanfordhealth.org/resources/my-keep-cool-cards-printable-coping-strategy-cards-for-kids), Etsy "OT created" decks, TES brain-break packs.

**Evidence (honest)**
- A break choice board is a visual support and a way of making choices. "Exercise & Movement" is on the NCAEP list.
- Sensory diets and assorted sensory approaches show mostly null or mixed results. Do **not** say "sensory diet" or promise regulation.

**Team notes**
- No weighted-item recommendations (safety).
- Warn that chewy items can be a choking risk.
- Suggest building the menu with the child's OT.

---

### 6. Keyring / lanyard cards, double-sided and bilingual

**What it is**
- New sizes in Cards:
  - keyring, about 2″/50 mm square;
  - lanyard or badge, about 55 × 85 mm;
  - each with a hole-punch mark and rounded corners.
- A **double-sided** option: the even page is mirrored so the backs line up. The back can carry the same word in the second language, a "how to help me" line, or nothing.
- Templates:
  - staff lanyard: stop, wait, sit, toilet, eat, play, finished, help, line up, walk, coat, home;
  - child keyring: help, break, toilet, drink, too loud, it hurts, stop, I don't understand, yes, no;
  - hospital keyring.

**Who and when:** EA, ECE or teacher in class and on the playground; parent in public; Saturday school.

**Why it beats what exists**
- TES sets are fixed and in English.
- Bilingual backs suit newcomer children (French at school, Ukrainian at home).
- A Quebec tech column ([François Charron](https://francoischarron.com/gadgets-techno/gadgets/pictogrammes-portatifs-pour-les-enfants-ayant-des-troubles-dapprentissage/wmuTY47x1C/)) covers "pictogrammes portatifs", which shows interest in Quebec French.

**Fit with the code**
- Add sizes to `layK`, a hole-marker op, and a `duplex` flag that reverses the columns on even pages.

**Effort:** S. **Cheap engine reuse:** yes.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | lanyard visuals, keyring visuals autism, visual cue cards lanyard |
| fr | pictogrammes portatifs, pictogrammes porte-clés |
| ru | карточки на брелок, визуальные подсказки на шнурке |

Signal: many TES listings ([example](https://www.tes.com/teaching-resource/free-autism-visual-support-keyring-cards-13482845)), the [Autism Queensland lanyard tip sheet](https://aqkis.autismqld.com.au/wp-content/uploads/2024/03/Top-5-Visuals-Lanyard-Tips-Printable-Resource.pdf).

**Team notes**
- Parent/SLP: skip compliance-only sets ("quiet hands", "look at me"). Always include the child's own voice cards: stop, break, help.
- Duplex alignment varies by printer: say "flip on long edge" and offer a test page.

---

### 7. Home–school daily sheet ("Today at school")

**What it is**
- A one-page daily sheet:
  - a grid of activity pictures (circle, gym, art, recess, lunch, music, OT, speech);
  - "I ate: all / some / none";
  - "I felt…";
  - "Please send: clothes / diapers / snack";
  - toilet times;
  - a notes box.
- The teacher circles what happened. A child who speaks little can then "tell" the family about the day.
- An optional reverse sheet: "This weekend at home", from family to school.

**Who and when:** teacher or EA and parents, every day. SLPs often recommend this because it gives the child something to talk about.

**Why it beats what exists**
- French schools use a *cahier de liaison* everywhere, but it is text. Pictogram versions are mostly sold (e.g. Dynseo) or homemade.
- Ours matches the child's real timetable, is bilingual, and prints a week of sheets at once.

**Fit with the code**
- Simplest: a Board template plus a "tick circle" option.
- Better: a small "sections" layout with a section header and a row of small cards with circle marks, about 100 lines.

**Effort:** S–M. **Cheap engine reuse:** yes.

**Search terms and signal**

| Language | Terms |
|---|---|
| en | daily communication log autism, home school communication sheet, what I did at school today printable |
| fr | cahier de liaison pictogrammes, fiche de liaison école maison |
| ru | дневник школа-дом в картинках |
| uk | щоденник школа–дім |

Signal: [CRAIF school/after-school liaison sheet](https://craif.org/wp-content/uploads/2026/05/fiche-de-liaison-Ecole-Periscolaire.docx), [Dynseo communication notebooks](https://www.dynseo.com/en/communication-notebook-and-tools-for-school-home-tracking/).

**Evidence:** a communication aid; make no intervention claim.

**Team note:** keep the child's name and notes local, and out of the link by default.

---

### 8. Week board: week plan, tick chart, countdown

**What it is**
- A 7-column grid with day names from `Intl`, in three versions:
  - **(a) Week plan:** 1–2 pictures per day (school, swimming, OT, grandma, Saturday school).
  - **(b) Tick chart:** rows are routine steps, columns are days, with tick boxes (morning routine, brushing teeth twice a day).
  - **(c) Countdown:** N boxes ending in the event picture (hospital admission, trip, holiday, moving day), crossed off each day.

**Who and when:**
- Parents.
- A BCBA tracking self-management.
- Families preparing for a surgery date or a move.

**Why it beats what exists:** generic chart makers use no AAC pictograms, are in English, or need a Canva account.

**Fit with the code:** new mode `w` with a grid layout (about 120–150 lines). The week starts on Sunday or Monday by locale, with a manual switch; Canadian calendars often start on Sunday.

**Effort:** M. **Cheap engine reuse:** yes.

**Search terms**

| Language | Terms |
|---|---|
| en | weekly visual schedule, routine chart, chore chart printable, reward chart, countdown calendar for kids |
| fr | calendrier visuel semaine, tableau de routine, tableau de motivation, compte à rebours enfant |
| ru | расписание на неделю в картинках, таблица поощрений |
| uk | тижневий розклад у картинках |

**Evidence:** visual supports, self-management and reinforcement (NCAEP). Make no outcome claims.

---

### 9. Visual timer (on screen) + wait card + countdown strip

**What it is**
- A new page: a full-screen timer that shows the time left as a shrinking disc or bar.
  - Colours: green, blue or purple, **never red**.
  - An optional "Then:" picture (Now/Next).
  - Presets: 1, 2, 5, 10, 15 minutes.
  - A gentle ending: none, a soft tone, or vibration. No alarm.
  - Then a large "finished" picture. Respects reduced motion.
  - Keeps the screen awake (Wake Lock, where supported).
- Printable extras (Cards templates):
  - a "wait" card;
  - a 5-4-3-2-1 countdown strip with removable numbers;
  - a "finished" card.

**Who and when:**
- Transitions: screen time ending, leaving the park.
- Work periods in class; therapy sessions.

**Why it beats what exists:**
- The choice is crowded but weak in our niche: iOS apps (install, often paid or with ads), Chrome extensions, and classroom widgets with English UIs.
- Ours: no install, any phone, four languages, the next activity shown as a picture, calm by default, and a shareable link ("10 minutes, then bath").

**Fit with the code:**
- New page. The timer is new code.
- Pictures come from `pictos.json` and the ARASAAC search, which needs either copying or the shared engine.
- First/Then can link to it: "Add a timer" opens the timer with the "Then" picture.

**Effort:** M. **Cheap engine reuse:** partly (yes for the printables).

**Search terms and signal**

| Language | Terms |
|---|---|
| en | visual timer, visual timer for kids, online visual timer |
| fr | minuterie visuelle, sablier visuel, timer visuel enfant |
| ru | визуальный таймер |
| uk | візуальний таймер |

Signal:
- iOS "Autism Timer" and "Visual Timer for Education"; Chrome Web Store "Visual Timer for Kids"; [Classroomscreen](https://classroomscreen.com/widgets/timer).
- French results are guides recommending timers, with few French tools.

**Evidence (honest):** a commonly recommended visual support for transitions, but the research is mostly small single-case studies. Don't claim it prevents meltdowns.

**Watch-outs:**
- Time Timer's registered red-face colour mark covers software. No red disc and no "Time Timer" name.
- Loud end sounds are a sensory problem, so default to soft.

---

### 10. Screen mode: tap-to-done schedules and talking boards

**What it is**
- A "Use on screen" button for any sheet: full screen with large targets.
  - **Schedule:** tap a step to mark it done (it greys out); now/next is highlighted.
  - **First/Then:** tap "First" when done to reveal "Then", with an optional timer from idea 9.
  - **Choice:** tap to choose; the choice grows ("I choose…").
  - **Communication board:** tap to **speak** the word with the browser's built-in speech (`speechSynthesis`) in the chosen language, with an optional sentence bar ("I want" + "juice").

**Who and when:**
- A family on a phone in a waiting room.
- A bedside tablet in hospital.
- An SLP trying a layout before a device is chosen.

**Why it beats what exists:**
- Cboard is the free benchmark, but you need an account to save; paid AAC apps are expensive.
- Ours puts **the same board on paper and on screen**, in the same positions, which helps motor planning.
- It is link-shared with no account, with curated Ukrainian and Russian labels.
- Position it as a backup or trial board, not a full AAC system.

**Fit with the code:**
- `svgOf` already emits `hit` rectangles with item indexes, and the layouts are reused unchanged.
- Add a full-screen container, tap handlers and speech.
- If no voice exists for the language (Ukrainian varies by device), show the word large instead.

**Effort:** M. **Cheap engine reuse:** yes.

**Search terms**

| Language | Terms |
|---|---|
| en | free AAC app, AAC board online, talking communication board |
| fr | application CAA gratuite, tableau de communication en ligne |
| ru | приложение альтернативной коммуникации бесплатно, говорящие карточки |
| uk | альтернативна комунікація застосунок |

**Evidence:** AAC is on the NCAEP list. For the FAQ, the AAC meta-analysis is good material for "won't it stop my child from talking?"; keep its modest wording.

**Watch-outs:**
- Privacy: some browser voices are cloud voices (e.g. Chrome's "Google" voices). To keep "nothing leaves your device" true, prefer voices with `localService === true`, or say so plainly.
- Never record audio.
- Say that it does not replace an SLP's AAC assessment.

---

### 11. "All about me" passport with pre-translated phrases

**What it is**
- A new page: a guided form that produces a 1–2 page profile plus a wallet card. Sections each have a pictogram icon:
  - Me: name, photo, age;
  - How I communicate: speech, some words, signs, pictures, a device, repeating phrases, "I understand more than I can say";
  - What I like; what upsets me; how you can tell I'm upset or in pain; what helps me calm down;
  - Sounds, lights, touch, food textures;
  - Eating and drinking; toilet; sleep;
  - Safety: may run off, may hide, little sense of danger;
  - Important people; "Please do / please don't";
  - A free-text medical notes box.
- Each section is a **checklist from a phrase bank written natively in en/fr/uk/ru**, plus free text.
- **The print language is chosen separately from the page language, and can be bilingual.** A Ukrainian parent ticks phrases in Ukrainian and prints in English or French (or both). Free text is printed as typed and marked "(written in Ukrainian)".
- The wallet card says, for example: "I am autistic. I may not answer you. Please call…".

**Who and when:**
- Parents, especially newcomers: before daycare or school, camp, a babysitter, respite workers, the ER.
- Therapists hand it to families.

**Why it beats what exists:**
- NHS and National Autistic Society passports are English, UK-specific and fixed: [Sheffield](https://library.sheffieldchildrens.nhs.uk/wp-content/uploads/2022/09/Hospital-Passport-Sheffield-editable.pdf), [NAS](https://www.derbyshire.gov.uk/site-elements/documents/pdf/social-health/adult-care-and-wellbeing/disability-support/autism/my-hospital-passport-the-national-autistic-society.pdf), [Leeds](https://www.leedsth.nhs.uk/wp-content/uploads/2023/08/nhs-autism-health-passport.pdf).
- Quebec school "Mon portrait" forms are text-heavy French ([example](https://www.cssdgs.gouv.qc.ca/wp-content/uploads/2025/01/5FR-MonPortrait-Universel-Parents_Formulaire_FormatLégal-Juillet2024.pdf)).
- **None of them translate.** Here, translation needs no server because the phrases are written in advance. That is unique and fits the site's audience.

**Fit with the code:**
- A new page. Reuse the pictogram icons, fonts, text wrapping, jsPDF and the Letter/A4 logic.
- Data: about 150 phrases × 4 languages in a JSON file.
- **Privacy by design:**
  - Personal data stays in `localStorage`.
  - The share link carries only ticked phrase IDs and settings, not names or free text.
  - Free text is added to the link only with an explicit, clearly warned option.
  - A "Delete everything" button.

**Effort:** L. Most of it is careful writing, plus native-speaker review of the phrase bank, because a nurse or teacher will act on it.

**Cheap engine reuse:** partly.

**Search terms**

| Language | Terms |
|---|---|
| en | hospital passport, autism health passport, all about me template autism, one page profile, communication passport |
| fr | passeport santé autisme, fiche de présentation enfant autiste, portrait de l'élève |
| ru | паспорт ребёнка с аутизмом, анкета о ребёнке для школы |
| uk | паспорт дитини з аутизмом, анкета про дитину для школи |

**Evidence (honest):** health services widely recommend these as communication documents, but formal evaluation is limited. It is not a medical record.

**Watch-outs:**
- No medical advice; the medical section is free text only, with "please confirm with the parent".
- No diagnosis wording beyond what the parent writes.

---

### 12. Observation sheets: toileting log, ABC, frequency, sleep, scatterplot

**What it is**
- Printable data sheets. Choose:
  - the type;
  - the child's initials;
  - the date range;
  - the time interval (15, 30 or 60 minutes);
  - the definitions to record.
- **Bilingual column headings**, so a Ukrainian- or Russian-speaking parent can fill in a sheet for an English- or French-speaking team.
- The toileting log (time, sat yes/no, wet/dry, result, drinks) pairs with idea 2.
- An optional pictogram self-recording row for the child.

**Who and when:** parents asked to "keep a log for two weeks" by a BCBA, doctor or school team; BCBAs and teachers.

**Why it beats what exists:** free ones exist ([Rethink](https://www.rethinkbehavioralhealth.com/resources/free-aba-data-sheets/), [Vanderbilt ABC pre-toileting sheet](https://vkc.vumc.org/assets/files/emails/TRIAD/EI/13_Fall_2020/ABC_Pre-toileting_DataSheet.pdf)) but are English-only and fixed; Etsy sells the rest.

**Fit with the code:** a new page (or a "forms" page). Tables are just line and text ops, so the renderer and PDF code can be reused; few pictograms are needed.

**Effort:** M. **Cheap engine reuse:** partly.

**Search terms**

| Language | Terms |
|---|---|
| en | ABC data sheet, toilet training data sheet, scatterplot data sheet, sleep log child |
| fr | grille d'observation ABC, grille d'observation comportement, journal de propreté, agenda du sommeil enfant |
| ru | лист наблюдения ABC, дневник наблюдения за поведением |
| uk | щоденник спостережень за поведінкою |

**Evidence (honest):** ABC recording is a standard way to describe behaviour and is used within functional behaviour assessment (an NCAEP practice). Filling in a sheet is **not** an assessment; a qualified professional interprets it.

---

### 13. Core vocabulary upgrade

**What it is**
- A **"Universal Core (36)"** board template, 6 × 6: the Project Core word list, CC BY 4.0, credited in the footer.
- An option to **keep the core words in a fixed place**, with activity "fringe" pages (bath, meal, playground, art, car) that keep the same core column, so a word never moves.
- A wall-poster size for the classroom.
- Help text on modelling: adults point to words while they talk, and ask for nothing.

**Who and when:** SLPs, teachers and parents of children who speak little.

**Why it beats what exists:** Project Core's boards are in English with their own symbols. I found no ARASAAC core boards in Ukrainian or Russian, and few in French.

**Fit with the code:**
- Board templates. The current maximum (6 × 6, 72 cells) already fits.
- A "fixed core column" layout option is small.
- Translate carefully: Ukrainian and Russian are inflected, so pick the most useful base forms ("хочу" rather than "хотеть").

**Effort:** S. **Cheap engine reuse:** yes.

**Search terms**

| Language | Terms |
|---|---|
| en | core vocabulary board printable, core board, universal core vocabulary |
| fr | tableau de vocabulaire de base, tableau de communication CAA à imprimer |
| ru | коммуникативная доска, базовая лексика |
| uk | комунікативна дошка, базова лексика |

**Watch-outs:**
- Don't name or imitate branded AAC systems (LAMP, PODD, etc.).
- Test the abstract ARASAAC pictures for words like "it", "that" and "same" with an SLP.

---

### 14. Print and picture options for all modes

**What it offers**
- **(a) Black and white / ink saver.** A grayscale filter in `drawPage` (`ctx.filter`) and an SVG filter for the preview. It also works for photos. This is a few lines of code.
- **(b) A colouring (outline) version.**
- **(c) Skin and hair colour** for pictures of people.
- **(d)** Picture only / text only / both.
- **(e) High contrast:** thicker borders and bigger labels, for low vision.
- **Verification needed:** ARASAAC's website offers black-and-white and skin/hair variants, but I could not confirm the API parameters from here.

**Who and when:**
- Families printing on home inkjets; schools with black-and-white printers.
- Children who like to colour their own cards.
- Representation for children of colour.

**Effort:** S (more if the API lacks the options). **Cheap engine reuse:** yes.

**Search terms:** en "black and white visual schedule printable"; fr "pictogrammes noir et blanc". A modest search signal, but frequent practical feedback.

---

### 15. "Where does it hurt?" hospital board

**What it is**
- A neutral body outline, front and back, drawn by us, to point at.
- A simple "a little / a lot" picture row (our own design).
- Needs: drink, toilet, mom, cold, itchy, sick.
- Answers: yes, no, I don't know.

**Who and when:** hospital stays and the ER, children with chronic illness, after surgery when speaking is hard. The site already serves this audience.

**Fit with the code:** a Board template plus a body-map layout (SVG paths drawn once, region labels in four languages).

**Effort:** M. **Cheap engine reuse:** partly.

**Search terms**

| Language | Terms |
|---|---|
| en | hospital communication board, where does it hurt chart |
| fr | tableau de communication hôpital, où as-tu mal pictogramme |
| ru | где болит карточки |

**Watch-outs:**
- It is a **communication aid, not a pain assessment**; staff use their own validated scales.
- Do not reproduce or imitate Wong-Baker FACES, which cannot be modified and needs permission.

---

## 5. Top 5 (recommended order)

1. **Token board (idea 1).**
   - The top request from BCBAs and parents.
   - The best free English maker asks for a form first and prints only English headings; French has an app or two; Russian and Ukrainian have nothing.
   - S–M, entirely on the existing engine.
2. **Step sequences + toilet-training pack, including winter dressing (idea 2).**
   - Almost all content (templates plus about 35 pictograms) on layouts that already exist.
   - Toileting is among parents' most urgent needs, and every competitor is a fixed PDF.
   - Winter dressing is a real Ottawa need.
   - S.
3. **Picture stories (idea 3).**
   - Strong demand in every language, with a clear gap in fr/uk/ru.
   - Fits the site's medical templates (blood test, dentist, hospital) and newcomer life (new school, new country).
   - M, mostly writing.
4. **Feelings scale + calm-down kit (ideas 4 + 5, one release).**
   - The most-searched printable category.
   - We can offer a legally clean, editable alternative to the many Zones-derived sheets.
   - The calm-down templates are the cheapest idea in the list and fill the scale's "what helps" column.
   - S–M.
5. **"All about me" passport with pre-translated phrases (idea 11).**
   - The most distinctive idea. No passport anywhere translates, and ours can do it without a backend.
   - It serves newcomer families (about 300k Ukrainians arrived in Canada), hospitals and schools.
   - L, but it would be the site's flagship for its audience.

**Runners-up:**
- The visual timer (9): huge demand, but crowded and with a trademark trap.
- Screen and talking mode (10): a cheap technical lift because the hit areas already exist.
- Keyring cards (6): S, a good quick win to bundle with release 1.

**Suggested sequence:**
- **Release 1, about 1–2 weeks:**
  - one batch of about 100 new pictograms with four labels (toileting, handwashing, winter clothes, calm-down, tokens/rewards, time, travel, haircut);
  - templates for ideas 2, 5 and 13;
  - keyring sizes (6) and ink saver (14);
  - the PECS title fix (below).
- **Release 2:** token, scale and story modes (or sibling pages on the extracted engine).
- **Release 3:** the passport page, the timer page and screen mode.

## 6. Small improvements to the existing tool

- **Remove "ПЕКС" from the ru/uk `<title>`/description, and "PECS-style" from the en description.** Use e.g. "карточки на липучках" / "картки на липучках" / "picture cards for Velcro boards". The FAQ's "not affiliated with PECS" explanation can stay. Using the mark in titles for search is the risky part; have someone qualified confirm.
- **More schedule templates:** haircut, swimming lesson, grocery store, birthday party, Saturday school, car trip, airport, vaccination, OT/speech session.
- **Ukrainian search:**
  - Ukrainian queries are sent as-is to ARASAAC's ru/en endpoints, which match poorly.
  - A small built-in Ukrainian→English lookup for a few hundred common child words would make search far better. Write it by hand, or use a dictionary whose licence allows it.
- **A printable "finished" pocket/envelope label** for the "done" step of schedules.
- **Navigation:** before adding modes, decide between grouping the switcher and extracting the engine (`/assets/visual/engine.js`) for sibling pages. The second also gives each tool its own search title and description.

## 7. Things to avoid

**Trademarks and protected materials**

Do not use these as names, in titles or meta descriptions, or as look-alike designs:
- **Zones of Regulation®:** no "zones" wording, and no four-colour zone mapping. Its policy restricts open sharing of derivatives.
- **PECS®:** fix the current titles.
- **Boardmaker®:** including "Boardmaker alternative" in titles. Do not use PCS or SymbolStix symbols either; they are licensed.
- **Social Stories™.**
- **Time Timer®:** neither the name nor a red timer face (registered colour mark covering software).
- **"The Incredible 5-Point Scale"** (book title).
- **Wong-Baker FACES®:** no reproduction or modification.
- Branded methods such as TEACCH, Social Thinking, LAMP, PODD and Ayres Sensory Integration: do not claim to implement them.
- Generic descriptions ("visual schedule", "token board", "picture story", "feelings scale") are the safe vocabulary.

**Medical or clinical claims**
- Never write "reduces meltdowns/anxiety", "improves speech", "therapy" or "treatment".
- No pain assessment, no toilet-training medical advice.
- No sensory-diet or weighted-item recommendations.
- Use the honest framing already on the site: "many families and therapists use…; ask the child's SLP/OT/BCBA".

**Content that works against the child**
- Compliance-only visuals: "quiet hands", "look at me", "no stimming".
- Token boards that take tokens away, or that reward "calm body" during distress.
- Red/green behaviour charts.
- Medical stories that promise "it won't hurt".
- Every kit should include cards that give the child a voice: stop, break, help, too loud.

**Anything that needs a backend or breaks the privacy promise**
- Accounts or cloud save.
- AI-generated stories or translation of free text: needs a server or API key and sends a child's details to a third party.
- Analytics.
- Server-side PDFs.
- Personal data (names, health notes) in share links by default.
- Cloud text-to-speech voices without saying so.

**Other**
- Copying TpT, Twinkl or other printables.
- Mixing in another symbol set: confusing, and with different licences.
- Small cut-out pieces with no choking-hazard line.

## 8. Sources

- Repo: `/home/claude/almerico-site/README.md`, `docs/page-contract.md`, `build.mjs`, `src/pages/visual/page.html`, `src/pages/visual/pictos.json`.
- Evidence: [NCAEP/AFIRM EBP list](https://autismpdc.fpg.unc.edu/ebps/) · [NCAEP 2020 report](https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf) · [Autism CRC / NDIS: sensory-based interventions](https://ndis.gov.au/about-us/research-and-evaluation/early-childhood-interventions-research/autism-crc-early-intervention-report/sensory-based-interventions) · [Millar, Light & Schlosser 2006 (AAC and speech)](https://pubmed.ncbi.nlm.nih.gov/16671842/)
- Trademarks and licences: [Time Timer red colour mark, Reg. 5592875](https://trademark.justia.com/872/69/n-87269950.html) · [Zones of Regulation: Sharing the Zones](https://zonesofregulation.com/sharing-the-zones/) · [PECS mark (Pyramid)](https://trademarkdir.com/trademark/pecs-85366856) · [Carol Gray Social Stories™](https://carolgraysocialstories.com/social-stories/) · [Wong-Baker FACES FAQ](https://wongbakerfaces.org/faq/) · [Universal Core vocabulary, CC BY 4.0](https://www.med.unc.edu/ahs/clds/universal-core-vocabulary/)
- Competitors and demand: [Special Learning token board maker](https://www.special-learning.com/tools/token-board/) · [Special Learning social story creator](https://www.special-learning.com/tools/social-story/) · [Cboard](https://www.cboard.io/) · [Nick Helps token boards](https://www.nick.com/nick-helps/totally-awesome-token-boards/) · [Vanderbilt token system tip sheet](https://vkc.vumc.org/assets/files/tipsheets/Token_System_Caregiver.pdf) · [Autism Speaks personalized stories](https://autismspeaks.org/family-services/personalized-stories) · [Classroomscreen timer](https://classroomscreen.com/widgets/timer) · [Twinkl movement-break cards](https://www.twinkl.com/resource/t-s-729-time-for-a-movement-break-visual-support-cards) · [Sanford Keep Cool cards](https://fit.sanfordhealth.org/resources/my-keep-cool-cards-printable-coping-strategy-cards-for-kids) · [TES keyring cards](https://www.tes.com/teaching-resource/free-autism-visual-support-keyring-cards-13482845) · [Autism Queensland lanyard tips](https://aqkis.autismqld.com.au/wp-content/uploads/2024/03/Top-5-Visuals-Lanyard-Tips-Printable-Resource.pdf) · [Autism Queensland steps to toileting](https://aqkis.autismqld.com.au/resources/steps-to-toileting/) · [Milestones toilet-training toolkit](https://www.milestones.org/resources/tool-kits/toilet-training-tool-kit/using-a-visual-schedule) · [Vanderbilt toilet training (ASD)](https://vkc.vumc.org/assets/files/resources/toilettrainasd.pdf) · [Continence Foundation step-by-step](https://www.continence.org.au/about-incontinence/children-and-young-people/toilet-skills/step-by-step-guide-to-toileting/) · [Rethink free ABA data sheets](https://www.rethinkbehavioralhealth.com/resources/free-aba-data-sheets/) · [Vanderbilt ABC pre-toileting sheet](https://vkc.vumc.org/assets/files/emails/TRIAD/EI/13_Fall_2020/ABC_Pre-toileting_DataSheet.pdf) · [Dynseo communication notebooks](https://www.dynseo.com/en/communication-notebook-and-tools-for-school-home-tracking/) · [CRAIF liaison sheet](https://craif.org/wp-content/uploads/2026/05/fiche-de-liaison-Ecole-Periscolaire.docx) · [François Charron: pictogrammes portatifs](https://francoischarron.com/gadgets-techno/gadgets/pictogrammes-portatifs-pour-les-enfants-ayant-des-troubles-dapprentissage/wmuTY47x1C/)
- Passports: [Sheffield Children's editable passport](https://library.sheffieldchildrens.nhs.uk/wp-content/uploads/2022/09/Hospital-Passport-Sheffield-editable.pdf) · [NAS My hospital passport](https://www.derbyshire.gov.uk/site-elements/documents/pdf/social-health/adult-care-and-wellbeing/disability-support/autism/my-hospital-passport-the-national-autistic-society.pdf) · [Leeds NHS autism health passport](https://www.leedsth.nhs.uk/wp-content/uploads/2023/08/nhs-autism-health-passport.pdf) · [Somerset My Autism Health Passport](https://www.somersetft.nhs.uk/somerset-autism-spectrum-service/wp-content/uploads/sites/124/2025/09/My-Autism-Health-Passport.pdf) · [Quebec "Mon portrait" form](https://www.cssdgs.gouv.qc.ca/wp-content/uploads/2025/01/5FR-MonPortrait-Universel-Parents_Formulaire_FormatLégal-Juillet2024.pdf)
- Audience: [IRCC CUAET key figures](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/ukraine-measures/key-figures.html) · [CHEO + Ottawa airport social-story video](https://www.cheo.on.ca/en/news/creating-smoother-travel-for-neurodiverse-children.aspx)
- Not reachable from this sandbox: `api.arasaac.org` (proxy 403) and `https://arasaac.org/developers/api` (permission not answered). The ARASAAC image options in idea 14 are therefore unverified.
