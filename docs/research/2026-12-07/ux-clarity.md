# almerico.org: clarity audit for first-time visitors

Scope: the English pages (home, name tracing, visual schedules, syllables, spelling, privacy), looked at
the way a busy parent, a teacher or a speech/occupational therapist would on a first visit. I built the site locally
(`OUT=/tmp/ux-site node build.mjs`) and went through each tool in headless Chromium at 1280×900 and 390×844
(plus a 360 px check of fr/uk), clicking through modes, empty states, editors and PDF download. I did not edit any repo files.
Offline, ARASAAC pictograms show as grey placeholders. That is expected and doesn't count against the site here.

Effort: **S** = text or a default change inside one page's i18n or script (under an hour). **M** = a new small UI element,
or the same change on several pages (half a day to a day). **L** = a feature that touches several pages or the shared frame or build.
Under the page contract, anything in `build.mjs` or `src/shared/*` has to be flagged and can't be done inside a page, so those items are marked **[shared]**.

---

## 0. What already works well (keep it)

- Every tool opens in a working state with a realistic example (Emma/mom, a Morning schedule, a poem, a Grade 2 word list).
  None of them opens empty.
- The previews really are what you get: the downloaded PDF and the browser print output match the on-screen sheet
  (checked for tracing and schedules at Letter size).
- Good inline feedback in places: the Cyrillic warning in tracing, "Pick a new picture for 'wake up'. Cancel" in schedules,
  "Template 'Bedtime' is in place. Undo", the syllable word editor with its own hint, the spelling "no voice on this device" notice,
  and the friendly feedback when a word is misspelled.
- The help sections are specific and honest. The problem is only where they sit (see X3).

---

## 1. Cross-site issues

| ID | Page | What confuses | Concrete fix | Effort |
|---|---|---|---|---|
| X1 | all tools | **The action bar is different on every tool.** Desktop: Tracing and Syllables show `Copy link · Print · Download PDF` with the primary button on the right, while Schedules shows `Download PDF · Print · Copy link` with the primary on the left. Phone: Tracing has [link icon][print icon][Download PDF], Schedules has [Download PDF][print icon][link icon], Syllables has [Link][Download PDF] with no Print, and the Spelling Print tab has [Print][Download PDF] with no link. The link and print buttons are icon-only on phones, and a chain-link icon means nothing to many parents. | Use one pattern everywhere: **[Download PDF] (primary) · [Print] · [Share link]**, always in the same order, always with a visible text label (short forms on phones: "PDF", "Print", "Link"). Ideally make it a shared `.bar` component. | M **[shared]** if done as a component |
| X2 | all tools | **The "print at 100%" advice only appears in the help, far below the tool.** After "Download PDF" the status line stays empty, and nothing at the moment of printing warns about "Fit to page", the most common cause of sheets coming out the wrong size. | After a PDF is saved, show: *"Saved 'Tracing Emma.pdf'. When you print, choose Actual size (100%), not Fit to page."* Put a one-line hint under the bar on first visit too. | S |
| X3 | all tools | **Help is out of sight.** On phones the help starts 2,500 to 6,000 px down (the Schedules page is 7,150 px tall). Jargon in the controls (Seyès, Fitzgerald key, scoops, Look-Say-Cover-Write-Check, word families, open/closed syllables) is explained only in that help or in a FAQ `<details>`. | (a) Add a line under each lede: *"How to use · Printing tips · Questions ↓"* (anchor links). (b) Put a small "?" toggletip next to each jargon term: a one-sentence explanation plus "More in Questions", which opens the matching `<details>`. | S (a), M (b) |
| X4 | Tracing, Syllables (desktop) | **The settings panel has its own scroll inside the page.** `.pp-ctrl` and `#syForm` are `position:sticky; max-height:100vh; overflow:auto`. At 1280×900 the tracing panel holds 1,659 px of content in an 874 px box (Syllables: 1,321 in 866). Once you scroll the page, the panel stops moving and Lines, Letter size, Rows, the checkboxes and **Paper** sit in a second scroll area with only a thin scrollbar, so many people never find Paper. Schedules already uses a better pattern: the page scrolls and the preview is sticky. | Copy the Schedules pattern: the controls scroll with the page and the preview stays sticky. If you keep the inner scroll, add a bottom fade and a "More settings ↓" cue, or fold the advanced settings (rows, extras, paper) into one "More options" section. | M |
| X5 | all tools | **There's no visible order of steps.** The panels are a long list of equal-weight headings, so a newcomer doesn't know what to touch first. | Number the panel headings: Tracing "1 What to write · 2 Handwriting · 3 Lines and size · 4 Paper"; Schedules "1 What to make · 2 Cards · 3 Sheet"; Syllables "1 Text · 2 How to show syllables · 3 Letters"; Spelling tabs are already in order. | S |
| X6 | Tracing, Schedules, Syllables | **Empty content can still be downloaded.** Clearing everything leaves an active Download PDF button that gives a blank schedule, a blank syllable page, or a lined sheet with no letters. Only Syllables shows a message ("Type some text and the sheet appears here."). | Either disable Download with a reason, or say what you'll get. Tracing: *"No words yet: you'll get a blank lined sheet. Type a name to add it."* Schedules: *"Add at least one picture."* | S |
| X7 | all tools | **Saved sheets come back without notice.** A returning visitor (or the second parent on a shared tablet) silently gets the last sheet, and "Reset" sits at the bottom of the panel. | When settings were restored from localStorage, show a small line at the top: *"This is your last sheet. Start over"*. Schedules already has a similar note for sheets opened from a link. | S |
| X8 | Tracing, Syllables, Spelling, Schedules | **"Letter" means three things in English:** "Letter of the day", "Letter size" (how big the handwriting is), and "Paper: Letter" / "1 sheet · Letter". | Write "US Letter" for the paper size, both in the control and in the count ("1 sheet · US Letter"). Rename "Letter size" to "Size of the letters". | S |
| X9 | all tools, home | **You can't see a finished printout before you start.** The live preview helps once you're inside a tool, but the home page and the hero of each tool show nothing real. | (a) Add an "Example sheets" row of 3 or 4 thumbnails on each tool page. Each one is a link with a pre-filled hash, which costs nothing because settings already live in the URL. (b) Add an 8 to 12 second muted looping clip at the top of each help section (poster frame; hidden under `prefers-reduced-motion`): Tracing "type a name → Print letters → PDF"; Schedules "template → tap a picture to change it → PDF"; Syllables "click a word to fix the split"; Spelling "listen → type → see the fix". | M (a), M per clip (b) |

---

## 2. Home page (/en/)

**5-second test.** You can tell it's about printables and that it's free. You can't easily tell that it's *for children's learning
and visual supports*, or which tool fits your need. The H1 ("Printable sheets and cards you make yourself") could belong to a
greeting-card site. The illustration is abstract. Who the site is for ("Who it's for") comes after "How it works", and that section
links to nothing. On a phone the first screen shows only the heading, the button and the illustration: the first tool card starts at about 820 px.

| ID | What confuses | Concrete fix | Effort |
|---|---|---|---|
| H1 | The H1 doesn't name the audience or the purpose. The lede is a list of tool names. | H1: *"Printable worksheets and picture supports for your child, ready in a minute"*. Lede: *"Name tracing, visual schedules and communication boards, syllable reading sheets and spelling practice. For parents, teachers and therapists. Free, no sign-up, in English, French, Ukrainian and Russian."* | S |
| H2 | The hero art is generic shapes, so you don't see what you'll get. | Replace it with 3 or 4 real thumbnails, made from the tools themselves (`dev/og.py` already makes link-preview images and could be reused): Emma in print letters, a Morning picture schedule, "ba·na·na" with scoops, a numbered spelling test. Each thumbnail links to its tool. | M |
| H3 | **There's no "which tool do I need?"** Cards are organised by tool, while visitors arrive with a goal. | Add a task picker just under the hero: **"I want to…"** with 6 to 8 links into pre-filled examples. *Help my child write their name* → tracing, print letters. *Get through the morning routine* → Schedules / Morning. *Prepare for a doctor visit or blood test* → First/Then "Blood test → snack". *Give a child who doesn't speak a way to say yes / no / help* → Communication board / Core words. *Practise this week's spelling words* → Spelling. *Help my child read longer words* → Syllables. These are only links (the state is in the hash). | S to M |
| H4 | Card titles are the one-word nav labels ("Tracing", "Schedules"). "Schedules" hides that the tool also makes first/then, choice and communication boards, which therapists look for. The Syllables icon spells "MÁMA" with a Russian stress mark, which looks like a typo in English. The Spelling card is one long sentence. | Add a `cardTitle` per language: "Name tracing sheets", "Visual schedules & boards", "Syllable reading sheets", "Spelling practice & tests". Shorten the Spelling card to *"Your child hears each word, types it and sees what to fix. Print the test too."* Give the Syllables icon a neutral or per-language sample ("ba·na·na"). The cards are rendered in `build.mjs`. | S **[shared: build.mjs]** |
| H5 | On phones the tool cards are below the fold. | Under 600 px, put the cards above the illustration or shrink the illustration to about 140 px. "Choose a tool" can go once the cards are visible. | S |
| H6 | The "Who it's for" blocks are dead ends. | Add 2 or 3 links under each persona. Parents: name tracing, morning schedule, doctor visit. Teachers: class list of names, spelling link for the class. Therapists: communication board, first/then, bilingual second line. | S |
| H7 | On desktop, "Choose a tool" only scrolls 500 px to cards that are already almost visible. | Point it at the task picker (H3), or drop it on desktop. | S |

---

## 3. Name tracing (/en/name-tracing/)

First screen (desktop): a clear H1 and lede, the panel ("On the sheet: Your words | Letter of the day", "What to write", ready-made sets)
and a big live sheet. The primary action is visible. **What a newcomer notices first: the sample is in cursive.**

| ID | What confuses | Concrete fix | Effort |
|---|---|---|---|
| T1 | **The default handwriting on the English page is English cursive** (`script:LANG` resolves to `en`, Playwrite CA). Most people searching "name tracing worksheet" have a 3 to 6 year old, and Canadian/US preschools start with print. The page's own help says three-line paper is "for ages 4 to 6 and print letters" and print is "for the youngest". A parent who sees a cursive "Emma" may decide it's the wrong tool and leave. | On `/en/`, default `script` to `print` (Andika, three lines). Cursive stays one tap away and remains the second card. Change the lede to "pick print or cursive" (print first). Regenerate the og image. | S |
| T2 | The handwriting grid shows five styles of the same weight, including French, Russian and Ukrainian cursive, which is noise for most English visitors. | Show "Print letters" and "English cursive" first, then "Other languages ▸" (French, Russian, Ukrainian cursive), collapsed. Bilingual families still find them. | S to M |
| T3 | The **Lines** dropdown on the English page starts with "Slanted guide lines" (Russian/Ukrainian copybook ruling) and includes "French Seyès grid". A newcomer can't picture either. | Order by page language (three lines first on en). Rename to "Slanted lines (Russian/Ukrainian copybooks)" and "French school grid (Seyès)". Better: replace the `<select>` with 4 small drawn swatches of each ruling. | S (labels/order), M (swatches) |
| T4 | **"Task: Trace \| Copy"**: "Copy" sits a few centimetres from the "Copy link" button and reads as "copy to clipboard". | Rename to **"Trace the grey letters" \| "Write from a model"**. The hint already describes the second one. | S |
| T5 | The "Name" chip under Ready-made sets fills in "Emma" and selects it, which looks like nothing happened. | Remove it, or rename it "Just one name" with the hint *"Type your child's name"*. Better: a dedicated single-line "Child's name" field above "More words (one per line)". | S |
| T6 | **Phone:** the preview fills the whole first screen and the name field is a full screen lower, with no cue that you can change it. | On phones, put "What to write" directly above the preview (the one setting everyone changes), or add a chip under the sheet: "✎ Change the name ↓". | S to M |
| T7 | With empty text you get a blank lined sheet with no message, and the hint still says "This is an example; type your own." | Show *"Type a name to see it here, or download this blank lined sheet for free writing."* (see X6). | S |
| T8 | The desktop panel scrolls inside itself (see X4), so Lines / Letter size / Paper are easy to miss. | See X4. | M |
| T9 | "Letter size", "Letter of the day", "Paper: Letter" (see X8). | "Size of the letters", "US Letter". | S |
| T10 | Minor: "Letters to trace: Grey \| Dotted" is clear, but many parents search for "dotted". | Draw a sample glyph in each segment (a solid grey **a** and a dotted **a**). | S |

The class-list feature (one sheet per name, with a "Sheet 1 of 3" pager) works and is clear. A teacher still won't find it
until they read the help, so mention it in the hint: *"Teacher? Paste your class list and tick 'Each name on its own sheet'."*

---

## 4. Visual schedules (/en/visual-schedule/)

First screen: an H1 and a lede that mentions Velcro and hospital (good), five large mode tiles with subtitles, the card list, a live
preview and the primary action. Templates are well chosen (Morning, Bedtime, Doctor visit, Blood test, Hospital day, Dentist).
The desktop layout (page scroll, sticky preview) is the best of the four tools.

| ID | What confuses | Concrete fix | Effort |
|---|---|---|---|
| V1 | On phones the tile subtitles ("steps in order", "two big cards", "cut along the lines") disappear, which leaves "Schedule" vs "Cards" vs "Choice" ambiguous. | Under the tiles, show one line describing the selected mode, e.g. *"Cards: loose picture cards to cut out and stick on a Velcro strip."* (the help already has this text). | S |
| V2 | The left panel is called **"Cards"** in every mode ("8 cards" for a schedule), and one mode is also called "Cards". | Give the panel a heading per mode: "Steps" (schedule), "First and Then", "Choices", "Words on the board", "Cards to cut out". Keep the count ("8 steps"). | S |
| V3 | **You can't tell how to change a picture.** It works well once you find it (tap the thumbnail, then a clear banner "Pick a new picture for 'wake up'. Cancel"), but the thumbnail in the list looks like a static image. | Add a small ✎ badge on each thumbnail and the hint *"Tap a picture to change it, type to change the words."* above the list. | S |
| V4 | **Phone:** the picture library is about 1,500 px below the preview. After "Added 'shower'. 9 cards in all." you can't see the result. The library also gives no sign of which pictures are already on the sheet, so duplicates are easy. | Add "See the sheet ↑" to that note (it scrolls to the preview), and/or a small floating thumbnail of the sheet. Put a ✓ on library items already used. | M |
| V5 | **Communication board:** colours are on by default, every card gets a dropdown with "social / describing / things", and the setting is labelled "Colours by word type (Fitzgerald key)". A parent won't know what this is or why to keep it. (The dropdowns correctly disappear when colours are off.) | Put a "?" toggletip next to the checkbox: *"A colour code often used on communication boards: people yellow, actions green… It helps a child find words by type. Optional."* Label the per-card dropdown "Colour group" and show the colour swatch in it. | S |
| V6 | "Schedule layout: List \| Strip": "Strip" is unclear. Orientation is shown as icons only. | "Top to bottom \| Left to right". Add visible "Portrait / Landscape" text under the icons. | S |
| V7 | On the board, the Title field is empty but its hint says "Clear it if you don't want a title." | Change it to *"Leave empty for no title."* | S |
| V8 | Templates replace your cards. Undo exists, so this is safe, but it isn't obvious beforehand. | Rename the label "Start from a template (replaces the cards)", or ask only when the cards were edited. | S |
| V9 | The meta description promises "PECS-style cards" while the FAQ says the site has nothing to do with PECS, so visitors arrive with the wrong expectation. | Use "picture cards for Velcro boards" in the description. | S |

---

## 5. Syllables (/en/syllables/)

First screen: H1 "Syllable worksheets" and a lede with "scoops or colours". Three modes. The panel starts with "Text language and
splitting rules". The live sheet has a very good inline tip ("Click or tap a word on the sheet to fix its syllables"), and the
word editor is clear.

| ID | What confuses | Concrete fix | Effort |
|---|---|---|---|
| Y1 | **Why and for whom is unclear in English.** Reading by syllables is a mainstream method in ru/uk/fr, but many English parents don't know it, and "scoops" is phonics-teacher jargon. | Lede: *"For beginning readers: paste a poem or word list and get a large-print sheet with each syllable marked (scoops, colours or hyphens), the way many phonics programs do it."* Add a small inline image: ba·na·na with scoops. | S |
| Y2 | The first field is the **language/splitting-rules select**, which doesn't matter to most English visitors and pushes the text box down. | Move it under the text box as *"Split using: English rules ▾"*. | S |
| Y3 | In English, **"Syllable table"** produces a CVC word grid (bat bet bit bot but…). The name suggests the ru/uk "ма мо му" table, and the **blank cells** (cat … cot cut, because "ce/ci" are skipped) look like a bug. | For en, call the mode "Blending grid". Add an on-screen note (not printed): *"Empty cells: combinations English doesn't use. Untick 'Skip…' to fill them."* Optional row/column headers (vowels across, consonants down). | S (copy), M (headers) |
| Y4 | "Size, pt": "pt" is jargon. | "Size of the letters", with the segments drawn as growing "Aa". | S |
| Y5 | The desktop panel scrolls inside itself (X4). The phone bar has no Print (X1). | See X1, X4. | M |

---

## 6. Spelling (/en/spelling/)

First screen: H1 "Spelling practice with audio" and a clear lede. Three tabs (List, Practise, Print). The List tab has a language
switch, the word list, examples and checking options. On the right, the parsed list has play buttons and a clear **Start practising**
button (sticky on phones). Practice mode itself is excellent: large controls, kind feedback, a reveal for the adult.

| ID | What confuses | Concrete fix | Effort |
|---|---|---|---|
| D1 | **Grammar bug** in the no-voice notice: *"add **a English** voice"* (`vBody` is "add a {adj} voice" and `vAdj.en` is "English"). | Move the article into `vAdj`: "an English", "a French", "a Russian", "a Ukrainian". | S |
| D2 | **The `word \| sentence` pipe syntax** is unfamiliar, and on phones the "\|" key is buried two levels deep in the symbol keyboard. | Also accept a tab (paste from a spreadsheet) and " — ". Better: an "+ Add a sentence" button on each row of the right-hand list that opens a small field. | S (tab), M (per-row editor) |
| D3 | On the English page the language switch and the example lists start with **Français**. | Put the page language first, then the others. | S |
| D4 | Each word has two icon-only buttons (speaker vs speech bubble), and you have to guess that the bubble means "sentence". "Slower" is a toggle with no visible on/off state. | Add small text under the icons ("word" / "sentence"). Make "Slower" an `aria-pressed` toggle that shows "Slower ✓". | S |
| D5 | The **"Print" tab contains a "Print" button**, so the same word is used for a place and an action. | Rename the tab "Worksheets" (or "Print sheets"). | S |
| D6 | **The student link isn't a student view.** It opens Practise but keeps the adult hero ("Your child hears…"), the List tab is one tap away and shows every word, and the words can be read in plain text in the URL (and in WhatsApp/Classroom link previews). | When `v=p` is present, use a compact student mode: header *"Spelling practice: 10 words"*, no lede, List and Print tabs behind a small "For adults" link. Optionally encode the list (the way Schedules uses base64 `#v1=`) so the words aren't readable in the link. | M |
| D7 | All three sheets are ticked by default, so the PDF has 3 pages. A parent who wanted only the test may be surprised. | Fine as it is, since the count says "3 pages". Optionally add "Only the test" as a quick option. | S |
| D8 | The LSCWC sheet is spelled out ("Look, Say, Cover, Write, Check") with a hint, which is good. A first-timer still doesn't know the routine. | Expand the hint: *"Fold to hide the word, write it from memory, unfold and check."* (already printed on the sheet, so it only needs repeating on screen). | S |

---

## 7. Privacy (/en/privacy/)

Clear and short, with an honest list of outside services. Nothing confusing. One small addition: the tracing copy-link
confirmation could say *"The link contains the name you typed."*, because the child's name goes into the URL and the warning about that is only on this page (S).

---

## 8. Language-specific issues that matter

- **French tracing defaults to the Seyès grid** (`SCRIPTS.fr.rule='seyes'`), while the page's own help says
  *"Quebec and most French immersion classes use three-line paper instead"*, and the site's audience is mainly in Canada. When the time zone is
  `America/*`, default fr to three lines, the same way paper already defaults to Letter. (S)
- At 360 px the language switch wraps under the logo on all languages. It's fine, just a little tall.
- uk/ru look fine. The long fr/uk mode labels in Schedules wrap cleanly at 360 px.

---

## 9. Top 10 clarity fixes, ranked by impact and effort

1. **T1. Default to print letters on the English tracing page** (cursive one tap away). S, high impact: it fixes the very first impression of the most-searched tool.
2. **X2. "Print at Actual size (100%)" message right after Download/Print**, plus a one-line hint under the action bar. S, prevents wrong-size printouts on every tool.
3. **H1 + H3. Home: an H1 that names the audience, plus an "I want to…" task picker** linking to pre-filled examples (links only). S to M.
4. **Wording pack:** "Copy" task → "Write from a model"; Lines order and names (Seyès, slanted); "US Letter"; "Size of the letters"; "Strip" → "Left to right"; board title hint; "Name" chip; spelling "Print" tab → "Worksheets"; "an English voice" bug. S, all text.
5. **X3. A "How to use · Printing tips · Questions ↓" link under every lede, plus "?" toggletips** for Seyès, Fitzgerald key, scoops, LSCWC and open/closed syllables. S to M.
6. **Schedules: per-mode panel headings** ("Steps", "Choices", "Words on the board"…), a **✎ on thumbnails** with "Tap a picture to change it", and **mode descriptions kept on phones**. S.
7. **X5. Numbered steps in the panels** (1 What to write → 2 Handwriting → 3 Lines → 4 Paper), plus putting the name field above the preview on phones (T6). S to M.
8. **X1. One action bar on every tool:** same order, primary first, visible text labels on phones (no icon-only link/print). M, ideally a shared component.
9. **X4. Remove the inner-scrolling settings panels** on Tracing and Syllables (use the Schedules pattern: page scroll plus sticky preview). M.
10. **H2/X9. Real example thumbnails** on the home page and on each tool page, linking to pre-filled sheets, then short looping clips in the help. M.

Next in line: D6 (a real student mode for shared spelling links, M), V4 ("See the sheet ↑" and ✓ for used pictures on phones, M),
Y1/Y3 (explain syllables for English parents, rename the English "Syllable table" to "Blending grid", S),
the French three-line default in Canada (S), and H4 (descriptive home card titles, needs a `build.mjs` change).

---

## Appendix: screenshots (local, /tmp/ux-shots/)

Home: `home-d-full.png`, `home-m-full.png` · Tracing: `nt-d.png`, `nt-m.png`, `nt-letter.png`, `nt-empty.png`, `nt-cyr.png`,
`nt-m-class.png` · Schedules: `vs-d.png`, `vs-m.png`, `vs-mode-{f,c,b,k}.png`, `vs-change.png`, `vs-m-added.png`,
`vs-board-settings.png`, `vs-empty.png` · Syllables: `syl-d.png`, `syl-m.png`, `syl-table.png`, `syl-table-settings.png`,
`syl-pyr.png`, `syl-edit.png`, `syl-empty.png` · Spelling: `sp-d.png`, `sp-m.png`, `sp-practice.png`, `sp-practice-fb.png`,
`sp-print.png`, `sp-m-print.png`, `sp-m-student.png`, `sp-empty.png` · Print/PDF comparison: `print-compare.png`.
