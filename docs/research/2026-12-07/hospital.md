# almerico.org: tools for sick children and their families (ideas report)

Viewpoint: Certified Child Life Specialist + paediatric nurse + parent of a chronically ill child.
Scope: new printable/interactive tools for procedures, hospital stays, long-term conditions and school absence.
No repo files were edited. Date: 2026-12-07.

---

## 1. What the site already has (so ideas don't duplicate it)

From `src/pages/visual/page.html` and `pictos.json`:

- **Modes:** schedule (`s`), first/then (`f`), choice (`c`), communication board (`b`), cut-out cards (`k`).
- **Medical templates already there:**
  - schedules: `doctor`, `blood`, `hospital`, `dentist`
  - first/then: `f4` "Blood test → snack"
  - board: `hosp`, a 6×4 grid with yes, no, stop, help, wait, finished, mom, dad, nurse, doctor, drink, wc, pain, head, tummy, throat, sick, vomit, scared, tired, hot, cold, sleep, medicine
  - board: `feel`
  - cards: `medical`
- **Pictograms in the health category (26):** hospital, hospital bed, gown, waiting room, medicine, syrup, shot, vaccine, blood test, IV drip, blood pressure, thermometer, stethoscope, X-ray, operation, bandage, mask, wheelchair, ambulance, glasses, hearing aid, it hurts, I feel sick, throw up, cough, fever. There are 12 body parts and 14 feelings. Missing: MRI/CT scanner, ultrasound, cast, crutches, allergy test, EEG, interpreter, numbing, bubbles, breathing.
- **Bilingual printing:** a "second line in another language" (`lang2`) works for library pictograms, because they carry labels in all 4 languages. Labels the user types are not translated.
- **Engine:** pages are built as a list of drawing operations (`r`, `l`, `t`, `i`, `path`). There is a text `wrap()` helper. The PDF is drawn to a canvas and added as an image, so Cyrillic needs no font embedding. Photos stay on the device, and photos are not put in the link.
- **Constraints from `docs/page-contract.md`:**
  - no backend, no cookies or analytics
  - settings are kept in the URL plus `localStorage`
  - jsPDF is the only external script
  - every page in 4 languages with the same keys
  - "No medical or clinical advice"
  - pages can't share JS, and other pages' folders must not be edited

So a **bilingual child communication board for hospital already mostly exists**. What is missing is the **parent ↔ staff** side, a **body map**, and **sentences** instead of single words.

---

## 2. What the field looks like (research)

- **What CHEO child life does.**
  - **Services:** preparing children for tests and surgery with medical play, distraction during tests, coping skills, sibling support, coordinating school during long stays, and a needle-fear workshop.
  - **Coping tools it suggests:** bubbles for breathing, imagery, music, fidgets.
  - **Preparation tips:** tell preschoolers 2–3 days ahead, be honest, and avoid bribes and threats.
  - No printable handouts are listed. ([CHEO Child Life](https://cheo.on.ca/en/clinics-services-programs/child-life.aspx))
- **Interpretation at CHEO.** Families ask their care team, who arrange an interpreter (CISOC, Voyce on iPads). The page does not say whether it is free and lists no "I speak…" card. CHEO holds French Language Services designation. ([CHEO language services](https://www.cheo.on.ca/en/resources-and-support/language-and-interpretation-services.aspx))
- **Canadian Paediatric Society, 2023.** Professional interpretation is essential, ad hoc interpreters cause errors, and "children and youth should not be used as interpreters". ([CPS position](https://cps.ca/en/documents/position/access-to-appropriate-interpretation-is-essential-for-the-health-of-children))
- **Audience size.** 298,128 people arrived in Canada under CUAET (Mar 2022 to Apr 2024). ([IRCC key figures](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/ukraine-measures/key-figures.html))
- **Procedure picture stories are made by many hospitals, as fixed PDFs about their own units.**
  - English: [Mount Sinai MRI social story](https://icahn.mssm.edu/files/ISMMS/Assets/Research/Seaver/Getting-an-MRI-Social-Story-HD-Wide.pdf), [Nicklaus social narratives](https://www.nicklauschildrens.org/programs/adaptive-care-program/social-narratives/mri), [Connecticut Children's MRI picture story](https://connecticutchildrens.org/sites/default/files/2023-10/mri-picture-story.pdf), [MGH "Your MRI story"](https://transcend.mgh.harvard.edu/kids_mri.html)
  - French: [Montreal Children's "Prise de sang"](https://montrealchildrenshospital.ca/wp-content/uploads/2025/09/Prise-de-sang-2.pdf), [Sparadrap posters](https://sparadrap.org/sites/default/files/inline-files/poster-enfant-examen-IRM.pdf)
  - Spanish hospitals build them with **ARASAAC**, e.g. a cast story by Autismo Cádiz for [Hospital Macarena](https://www.hospitalmacarena.es/wp-content/uploads/2021/10/Inmovilizaciones.pdf). So our pictogram source is already used this way.
  - **Ukrainian/Russian searches for hospital social stories returned nothing comparable.** The results were general tips articles and lab instructions.
- **Ukrainian communication boards exist but are adult, UK/Ireland-oriented and fixed.**
  - [Chelsea & Westminster Ukrainian medical charts](https://chelwest.nhs.uk/professionals/mcc/ukrainian-medical-communication-charts-2024.pdf), [HSE Emergency Multilingual Aid](https://www.hse.ie/eng/services/publications/socialinclusion/ema-ukranian.pdf), [BridgingApps](https://bridgingapps.org/free-ukrainian-communication-boards/), [Tobii Dynavox](https://www.tobiidynavox.com/pages/ukraine-refugee-communication-resources)
  - The [Widgit Refugee Support Pack](https://www.widgit.com/products/health/refugee-support/) is free and includes a Health Passport and a Health Board in Ukrainian, Russian and French. It is PDF/ZIP only, it is not stated to be editable, and Widgit symbols are copyrighted.
  - None of these pairs uk/ru with Canadian French, and none is editable.
- **Pain scales are licensed. Do not ship one.**
  - Wong-Baker: "The scale may not be modified" and "We do not give permission for colors to be added", and a licence may be needed. ([FAQ](https://wongbakerfaces.org/faq/))
  - FPS-R (IASP): free for unaltered clinical or educational use, but "reproduction … in a journal, book, or web page" needs permission from Mapi Research Trust. Translations need a licence. ([IASP](https://www.iasp-pain.org/resources/faces-pain-scale-revised/))
- **CARD (Comfort-Ask-Relax-Distract)** is the Canadian needle-procedure framework (AboutKidsHealth/SickKids).
  - It has posters and checklists in 10 languages, but not uk/ru. "© The Hospital for Sick Children. All rights reserved." ([CARD](https://aboutkidshealth.ca/card))
  - Child-life "comfort cards" show the format: position, watch or look away, counting, distraction, numbing options. ([UC Davis Personal Comfort Card](https://health.ucdavis.edu/media-resources/children/documents/child-life/PersonalComfortCard.pdf))
- **Hospital passports** are standard in the UK: [Sheffield Children's editable](https://library.sheffieldchildrens.nhs.uk/wp-content/uploads/2022/09/Hospital-Passport-Sheffield-editable.pdf), [RUH Bath](https://www.ruh.nhs.uk/patients/services/childrens_therapies/documents/Passport_to_Hospital_Template_Children.pdf), [Together for Short Lives](https://www.togetherforshortlives.org.uk/resource/editable-hospital-passport-template/), [National Autistic Society](https://www.autism.org.uk/advice-and-guidance/physical-health/my-health-passport).
  - In Canada, the search result for SickKids' teen **MyHealth Passport** reads "The MyHealth Passport website is no longer available" ([link](https://www.sickkids.ca/myhealthpassport/Default.aspx)).
  - CHEO teaches teens a [3-Sentence Summary](https://www.cheo.on.ca/en/resources-and-support/resources/Transition-to-Adult-Care/3-Sentence-Summary.pdf): who I am, my treatment plan, my question.
- **School.**
  - AboutKidsHealth tells parents what a school letter should contain, but gives no template, and the page dates from 2012. ([Letters for your child's school](https://www.aboutkidshealth.ca/letters-for-your-childs-school))
  - Ontario PPM 161 requires a **Plan of Care** for asthma, anaphylaxis, diabetes and epilepsy. ([ontario.ca](https://www.ontario.ca/document/education-ontario-policy-and-program-direction/policyprogram-memorandum-161))
  - Condition charities offer Word letters, e.g. [Crohn's and Colitis Canada](https://crohnsandcolitis.ca/Crohns_and_Colitis/documents/Support/2005-Letter-to-School.docx) and the [KidsHealth NZ letter](https://kidshealth.org.nz/letter-inform-school-about-your-childs-cancer-diagnosis).
- **Bravery and bead programs.**
  - [Beads of Courage®](https://beadsofcourage.org/the-beads-of-courage-program/) is a registered name and runs through member hospitals.
  - IWK has its own [Bravery Bead Program](https://iwkhealth.ca/clinics-programs-services/bravery-bead-program) with a 38-event legend.
  - A CHEO endocrinology nurse gives out [BRAVE bracelets](https://www.cheo.on.ca/en/news/cheo-nurse-carries-daughter-s-legacy-to-give-kids-courage.aspx).
  - Bravery certificates are wanted: [Bluey "make your own bravery certificate"](https://www.bluey.tv/make/make-your-own-bravery-certificate), [Starlight](https://www.starlight.org.uk/how-we-help/resources/certificate), [CHI Needle Hub certificate](https://media.childrenshealthireland.ie/documents/V2_Needle_Hub_Certificate.pdf), and paid editable ones on Etsy.
- **Medicine charts for kids are sold on Etsy and Gumroad.** That means people pay for them. Free ones are generic or tied to one condition, e.g. [Children's Mercy asthma controller calendar](https://prod.childrensmercy.org/siteassets/media/departments-and-clinics/allergy-and-immunology/asthma-education/asthmacontrollercalendar.pdf).
- **Siblings.** Hospitals write handouts for *parents*, e.g. [AboutKidsHealth](https://www.aboutkidshealth.ca/siblings-in-the-hospital-helping-your-children-cope), [CHOA school-age](https://www.choa.org/-/media/Files/Childrens/teaching-sheets/sibling-coping-schoolage.pdf), [Boston Children's](https://www.childrenshospital.org/sites/default/files/2026-03/family-education-sheet-sibling-support.pdf). Activities for the sibling are rarer.
- **Play and waiting.** Examples: [WakeMed colouring and printouts](https://www.wakemed.org/find-a-location/childrens-hospital/child-life-services/coloring-pages-and-printouts), [Starlight play resources](https://www.starlight.org.uk/how-we-help/family-hub/print-off-resources), [hospital bingo generator (English)](https://bingo.timvandevall.com/hospital-bingo).

**Note on demand:** I had no keyword-volume tool. The demand signals below are qualitative:
- how many hospitals produce the item
- whether people pay for it (Etsy)
- big-brand versions (Bluey)
- gaps in uk/ru search results

Check volumes in Search Console or Keyword Planner before building.

---

## 3. Cross-cutting principles for every tool below

1. **Fill in your own language, print in the staff's language.** Fixed phrases and labels are written natively in all 4 languages. The user picks a "print in" language (en/fr) plus an optional second line (uk/ru).
   - This is the single most useful feature for refugee families.
   - It needs an `SW`-style constant holding all languages, because at runtime the `i18n` block holds only the current language.
   - Typed free text is printed as typed. Say so.
2. **Health data privacy.** The contract says "settings are kept in the URL". For personal health content (passport, school letter, medicine chart) that is risky: messengers store links and show previews.
   - Proposal: put only the *template and options* in the link.
   - Keep names, diagnoses and allergies in `localStorage` only, with a visible "Delete from this device" button and an optional "Save to file / Open file".
   - **This is a deviation from the contract and needs the owner's decision.**
3. **No medical advice.**
   - Don't fill in fasting times, doses or procedure specifics. Use editable placeholders like "[time your hospital gives you]".
   - Add a footer line: "General description. Your hospital may do things differently."
4. **Child-life language.**
   - Be honest and describe sensations ("a pinch", "cold", "loud knocking").
   - Never promise "it won't hurt".
   - Avoid "put to sleep", "cut" and "bee sting". Use "special sleep medicine" and "a small opening".
   - Praise coping, not stillness or "not crying".
   - No bribes or threats (CHEO).
5. **Licensing.**
   - ARASAAC is CC BY-NC-SA: keep the credit line on every printed page (already done), non-commercial only, share-alike for derivatives.
   - No named pain scale, no Widgit symbols, no CARD logo or materials, no "Beads of Courage", no cartoon characters.
   - Photos of the family's own hospital are for personal printing only. Remind families to follow the hospital's photo policy (other patients' privacy).
6. **A communication aid is not an interpreter.** Every bilingual sheet says: "This helps with simple needs. It does not replace a professional interpreter. You can ask the care team for one." (CPS 2023.) Don't claim interpretation is free or a legal right.

---

## 4. Ideas

Effort: **S** ≈ 1 day (templates or content in an existing tool), **M** ≈ 2–4 days (new mode or simple page), **L** ≈ 5+ days (new form page with bilingual output).

### 1. Procedure step stories (new "Story" mode in the visual tool)

- **What:** a picture story in 4–10 steps. Each step has a picture (ARASAAC or the family's own photo) and 1–2 first-person sentences. Example: "I lie on a bed that slides into the MRI. It makes loud knocking sounds. I can wear headphones and hold still like a statue."
  - Optional last page: "Things I can do" (coping choices) and "My questions" lines.
  - Layouts: half-page booklet (fold), 4 steps per page, or 1 big step per page.
  - Templates: MRI awake, MRI with sleep medicine, X-ray, CT, ultrasound, blood test, IV, surgery day, cast on, cast off (saw noise), allergy skin test, vaccine at school, EEG, stitches, nose swab, visiting a sibling in hospital.
- **Who and when:** ages 3–12, autistic children, newcomers. A parent reads it together with the child 1–3 days ahead. Nurses and child life staff can print one for a patient.
- **Why:** this is the most common preparation tool in child life. Existing ones are fixed PDFs about one hospital, mostly in English. None lets you swap in photos of *your* MRI room. Nothing comparable turned up in uk/ru.
- **Fit:**
  - Add mode `t`/`story` to `MODES`, `modeDefault`, `cleanMode` and the renderer.
  - Reuse pictograms, ARASAAC search, photos, `wrap()`, the drawing operations and the canvas PDF.
  - Each item needs a longer sentence field (labels are capped at 80 characters now; allow about 200). Template sentences are stored as keys so `lang2` can print them in two languages.
  - Mode bar: it is a 5-column grid with phone `nth-child` spans, so it needs a layout tweak.
  - New pictograms to hand-pick on arasaac.org: MRI, CT, ultrasound, cast, crutches, allergy test, EEG, numbing cream, bubbles. The ARASAAC API wasn't reachable from my sandbox, so IDs were not verified.
- **Effort:** M for the mode, S per template. The main cost is writing native sentences in 4 languages. Ask a CCLS or nurse to review them.
- **Safety and licensing:**
  - Use neutral wording, plus placeholders for things that vary by hospital: "[Can my parent stay with me? Ask]", "[I stop eating at: ___]".
  - Footer: "your hospital may do things differently".
  - Write our own text; don't copy any hospital's story.
- **Keywords:**
  - en: MRI social story, social story blood test, surgery social story printable, preparing child for MRI, cast removal kids what to expect
  - fr: histoire sociale IRM, histoire sociale prise de sang, préparer son enfant à une chirurgie, scénario social hôpital
  - uk: соціальна історія лікарня
  - ru: социальная история больница, как подготовить ребенка к МРТ
- **Demand:** high clinical consensus (many hospitals publish these). The visual tool already ranks for "social story"-type searches. Gap in uk/ru.

### 2. "Talk with the care team": bilingual parent ↔ staff phrase sheet and "I speak…" card

- **What:**
  - (a) A two-column sheet: picture | phrase in the family's language | phrase in English or French. Groups:
    - "My child…": is in pain, has a fever, vomited, hasn't peed since ___, hasn't eaten since ___, is scared, is allergic to ___
    - "We need…": an interpreter in Ukrainian or Russian, please speak slowly, please write it down, can I stay with my child?, where can I sleep or eat?, when will the doctor come?
    - Answers: yes, no, I don't understand
  - (b) A wallet card or badge: "I speak Ukrainian. Please call an interpreter." in both languages.
  - (c) A link to the existing child `hosp` board.
- **Who and when:** Ukrainian- and Russian-speaking parents in the ER, at admission, at night, and while waiting for an interpreter. Also French-only families on English units.
- **Why:** 298k CUAET arrivals. Existing Ukrainian boards are adult-focused, fixed and UK/Ireland-based. None pairs uk/ru with Canadian French or lets you fill in your child's allergy.
- **Fit:**
  - The schedule mode's vertical list (picture + label + `lang2` line) is already almost a phrase sheet.
  - Add phrase entries (4 languages each) and a "phrases" template, and hide the time and done boxes.
  - Allow longer labels with wrapping.
  - The card is a small layout in cards mode.
- **Effort:** S–M.
- **Safety:**
  - Always print the "does not replace an interpreter" line.
  - Keep it to simple needs; no dosing questions.
  - Native-speaker review of every phrase.
- **Keywords:**
  - en: medical communication board Ukrainian, hospital phrases Ukrainian English, communication board hospital printable
  - fr: tableau de communication hôpital, pictogrammes hôpital ukrainien français
  - uk: фрази для лікаря англійською, розмовник лікарня
  - ru: фразы в больнице на английском, разговорник у врача
- **Demand:** in 2022 NHS trusts, HSE, Widgit, Tobii Dynavox and BridgingApps all produced Ukrainian boards, so the need is recognised. No Canadian editable version exists.

### 3. "Show me where": body map with "how much" (no faces scale)

- **What:** a large front and back body outline drawn by us in SVG (gender-neutral, child-like). The child points or colours on it.
  - Beside it: "a little / some / a lot" as 1–3 growing bars.
  - Feeling words with pictograms: hurts, itchy, dizzy, sick, numb.
  - "It hurts when I…" pictograms (move, eat, pee).
  - Bilingual labels. Laminate it and use a dry-erase marker.
- **Who:** non-speaking or AAC children, children too sick or tired to talk, and families without a shared language with staff.
- **Why:** the site has "it hurts" and body-part pictograms but no map. Named pain scales can't be reproduced freely (see section 2), so a free tool should offer a *communication* aid, not a *measurement*.
- **Fit:** a new sheet drawn with `path` operations, either as a board template with the body in the centre or as a small mode. M. Ship it together with idea 2.
- **Safety and licensing:**
  - Print "For pointing and talking. Not a pain score. Ask your nurse which pain scale this hospital uses."
  - Do not design look-alike faces.
- **Keywords:**
  - en: where does it hurt chart, body map pain child printable, pain chart non verbal child
  - fr: où as-tu mal pictogramme, bonhomme douleur à imprimer
  - uk: де болить картка
  - ru: где болит карточка
- **Demand:** moderate, strong among AAC families (inferred).

### 4. "About me" hospital passport (one-pager, door poster, wallet card)

- **What:** a family-written profile.
  - **Who I am:** name and what to call me, photo, my people
  - **Language and communication:** my language and my parents' language; interpreter needed (language); how I communicate (words, signs, pictures, device; what my "yes" looks like)
  - **Comfort and stress:** what calms me, what upsets me (noise, touch, waiting, the smell of tape), how I show pain
  - **Everyday care:** what I like to talk about, food and drink, toilet, sleep
  - **Family-reported facts:** "Allergies (as told by family)" and "Main condition (as told by family)". No medicine list: point to the hospital's record.
  - **Outputs:** Letter/A4 page, room-door poster ("Hi, I'm Sasha, I love trains"), and a wallet card.
- **Who and when:** autistic and disabled children, medically complex children, newcomers. Use it at admission, in the ER, at new clinics, and for respite or camp.
- **Why:** standard practice in the UK, with dozens of trust versions. Widgit's refugee version is fixed. The Canadian teen tool appears to be gone. No 4-language editable version prints in the staff's language.
- **Fit:**
  - New page (e.g. `about-me`), a form that produces canvas pages; copy the drawing-operations and PDF code from the visual tool.
  - Pictograms: a small subset file in its own folder (pages can't share JS; reading `/assets/visual/pictos.json` works but couples the pages).
  - This page can also host ideas 5 and 12 as further document types.
- **Effort:** M–L.
- **Safety and privacy:**
  - Use the privacy model from section 3.2.
  - "Not a medical record. The hospital's records and your care team come first."
  - Don't ask for the health-card number.
- **Keywords:**
  - en: hospital passport template, all about me hospital, autism hospital passport, patient passport child printable
  - fr: passeport santé enfant, passeport hospitalier autisme, fiche à propos de moi hôpital
  - uk: паспорт пацієнта аутизм
  - ru: паспорт пациента аутизм
- **Demand:** high in the UK. The Canadian gap is confirmed.

### 5. "My comfort plan" for pokes and procedures

- **What:** a half-page card the child chooses with pictures and a parent confirms.
  - **Position:** on my parent's lap, sitting up, or lying down.
  - **Watching:** watch, look away, or decide then.
  - **Knowing when:** count 1-2-3, don't count, or tell me just before.
  - **Talking:** one voice talking, quiet room.
  - **Distraction:** bubbles, tablet, music, I spy, squeeze ball, breathing, my favourite place.
  - **Comfort item, break signal**, and "Things I'd like to ask about: numbing options".
  - **What helps after:** snack, sticker, hug.
- **Who:** needle-fearful children; children with repeated pokes (oncology, endocrine, IBD, diabetes); school vaccination days.
- **Why:**
  - Comfort cards are a core child-life tool (UC Davis example).
  - CARD is Canadian and evidence-based, but its materials are fixed, not in uk/ru, and include no personalised plan.
  - CHEO runs a needle-fear workshop, and a printable plan supports it.
- **Fit:** a document type on the passport page (shared bilingual and privacy code), or a "choice checklist" variant of the visual tool's choice mode. M.
- **Safety and licensing:**
  - Write our own wording; link to AboutKidsHealth CARD; don't use the CARD name or graphics.
  - No brand names (e.g. Buzzy®).
  - Print: "These are my wishes; my care team will tell me what is possible for this procedure."
  - Numbing appears as a question, never as a named drug.
- **Keywords:**
  - en: comfort plan needles, poke plan child, needle fear kids printable, comfort positions for kids
  - fr: plan de confort piqûre enfant, peur des aiguilles enfant, position de confort soins
  - uk: страх уколів у дитини
  - ru: страх уколов у ребенка
- **Demand:** strong professional pull (child life, CARD). Parent searches are around "needle fear".

### 6. Treatment and medicine sticker chart

- **What:**
  - **Rows:** items the family names and pictures ("purple inhaler", "chest physio", "nebulizer", "eye drops", "stretches", "drink water").
  - **Columns:** 7, 14 or 28 days (day names via `Intl`), with optional morning/noon/evening/bedtime icons.
  - **Cells:** sticker or colour-in squares, plus an optional "who helped" initials row and a celebration box at the end.
- **Who:** chronic conditions (asthma, CF, epilepsy routines, after surgery, physio programs), ages 3–10, and families sharing care between two homes or grandparents.
- **Why:** people pay for these on Etsy and Gumroad. Free ones are generic or tied to one condition, and none have pictograms or 4 languages. Daily use means repeat visits.
- **Fit:** a new grid layout, either as a 6th mode in the visual tool (pictograms and photos per row come for free) or as part of a new "Charts" page with ideas 7 and 8. The Charts page also suits non-medical uses (routines, potty), which widens the audience. M.
- **Safety:**
  - No dose field.
  - Print: "This chart records what you do. It does not tell you what or how much to give; follow the instructions you were given."
  - Help text: celebrate doing it, not "if you take it you get…" (no bribes).
- **Keywords:**
  - en: medication chart for kids printable, medicine sticker chart, kids medicine tracker, physio reward chart
  - fr: tableau médicaments enfant, calendrier prise de médicaments enfant, tableau de récompense
  - uk: таблиця прийому ліків дитина
  - ru: календарь приема лекарств ребенку
- **Demand:** paid versions exist, so demand is proven.

### 7. Countdown chart (surgery, admission, discharge, end of treatment)

- **What:** numbered boxes from N to 0, with day names or dates computed via `Intl`. The last box is a picture (hospital, home, party).
  - Variants: tick-off grid, paper-chain strips to cut and glue, or a "sleeps until" chart.
  - Optional count-up "days in hospital" with small milestones.
- **Who:** preschool and school-age children before planned admissions, children in long stays, and siblings counting until someone comes home.
- **Why:** it makes time visible and predictable. Existing printables are generic (holidays), and only an app ([Vizy](https://vizyplan.com/features/visual-countdown/counting-down-to-a-hospital-appointment)) targets hospital appointments.
- **Fit:** a horizontal-schedule template or part of the Charts page. S.
- **Safety:**
  - Help text: for young children, start close to the date (CHEO: 2–3 days for preschoolers).
  - "Dates can change; reprint anytime".
- **Keywords:**
  - en: countdown chart printable kids, surgery countdown for kids, sleeps until chart, paper chain countdown
  - fr: calendrier compte à rebours enfant, dodos avant
  - uk: календар зворотного відліку
  - ru: календарь обратного отсчета для ребенка
- **Demand:** medium; strong for generic countdowns.

### 8. "I did it" certificate and "My journey" path (an at-home alternative to bead programs)

- **What:**
  - **Certificate:** name, date, picture or photo, and a *specific coping* line chosen from a list: "You used your breathing", "You told us how you felt", "You held your arm still", "You were scared and you still did it", "You tried something new". Signature lines for me, my nurse and my family.
  - **Batch mode:** blank certificates for clinics.
  - **Journey path:** a winding path of shapes the child colours per event, with a legend the family builds (star = poke, heart = clinic visit, moon = night in hospital).
- **Who:** after shots, blood tests and procedures; school vaccine days; nurses printing a stack.
- **Why:** big-brand and charity versions show demand (Bluey, Starlight, CHI, Etsy). Bead programs exist (Beads of Courage®, IWK Bravery Beads, CHEO BRAVE bracelets) but not for every child or condition.
- **Fit:** Charts page, or a 1-page layout in the visual tool. Certificate S, journey path M.
- **Safety and licensing:**
  - No characters and no "Beads of Courage" name; don't copy any program's bead legend.
  - Child-life rule: praise effort and coping, never "for not crying" or "for being good".
  - Offer titles other than "brave" ("I did it!", "Coping star").
- **Keywords:**
  - en: bravery certificate printable, certificate of bravery for kids, brave award shots
  - fr: certificat de bravoure, diplôme de courage enfant
  - uk: грамота за сміливість
  - ru: грамота за смелость, диплом храбреца
- **Demand:** high.

### 9. School letter and return-to-school kit

- **What:**
  - **(a) Letter builder to the teacher or principal.** Parent picks sentence blocks and fills blanks:
    - condition (as typed)
    - expected absences or hospital days
    - how to send work (email, Classroom, paper)
    - things "we'd like to talk about": rest breaks, water bottle, washroom pass, elevator, seat near the door, lighter homework
    - "please tell us if there is a contagious illness in the class"
    - how to talk to classmates
    - contact details
    - The letter prints in English or French even when the form is used in Ukrainian or Russian.
  - **(b) "What I want my class to know".** Written in the child's voice, with pictures: "You can ask me about… / I'd rather not talk about…".
  - **(c) Class get-well card or banner** with spaces for drawings and names.
- **Who:** children with cancer, IBD, epilepsy, diabetes, after surgery or long absences; newcomer parents writing to an English or French school.
- **Why:** AboutKidsHealth lists what to include but has no template. Charities have English Word letters. None is multilingual with translated output.
- **Fit:** new page (sentence blocks in 4 languages, letter layout). L.
- **Safety:**
  - Print: "Not a medical note or accommodation plan."
  - For asthma, anaphylaxis, diabetes and epilepsy, point to the Ontario **Plan of Care** (PPM 161) and the school board's forms. Don't replace them.
  - Suggest checking with the care team what to share.
  - The child, especially a teen, decides what classmates hear. No medical claims such as "you can't catch it".
- **Keywords:**
  - en: letter to teacher about child's illness, returning to school after hospital, school re-entry letter, chronic illness school letter template
  - fr: lettre à l'enseignant maladie de mon enfant, retour à l'école après une hospitalisation
  - uk: лист вчителю про хворобу дитини
  - ru: письмо учителю о болезни ребенка
- **Demand:** steady. Oncology and IBD organisations all produce letters.

### 10. Sibling support pack

- **What:**
  - (a) A fill-in mini-book, "My brother/sister is in hospital": who is in hospital, where I stay, who looks after me, how I feel (feelings pictograms), what I can do (draw, send a message, visit).
  - (b) Postcards between the sibling and the patient.
  - (c) A "Visiting the hospital" story (Story mode: wash hands, quiet voices, tubes and wires you might see).
  - (d) A "Until you come home" countdown (idea 7).
- **Who:** siblings aged 3–12, parents split between hospital and home, grandparents.
- **Why:** CHEO child life supports siblings. Handouts are written for parents; activities for the sibling are rarer, and none exist in uk/ru.
- **Fit:** Story templates plus one booklet layout. S–M.
- **Safety:**
  - Neutral wording; nothing about prognosis; no religious content.
  - For serious illness or bereavement, point to the care team.
- **Keywords:**
  - en: sibling of sick child activities, my brother is in the hospital book printable
  - fr: fratrie enfant hospitalisé, frère malade activités enfant
  - uk: як пояснити дитині що брат у лікарні
  - ru: как объяснить ребенку что брат в больнице
- **Demand:** low–medium search volume, high value.

### 11. Hospital stay checklists and play: packing list, "I spy in the hospital", "My room" labels

- **What:**
  - **Picture packing checklist for the child:** pyjamas, slippers, comfort toy, own blanket, headphones, tablet and charger, books, family photos.
  - **Parent packing list:** health card, list of medicines, phone charger, snacks, clothes. Hospital-specific items use "[check your hospital's list]".
  - **"I spy" bingo cards:** stethoscope, wheelchair, elevator, nurse, thermometer, X-ray. Shuffled per card so several children can play.
  - **"My hospital room" labels:** call button, bed controls, IV pole.
- **Who:** planned admissions, ER and clinic waits.
- **Why:** quick wins with existing pictograms. Child life uses play to make the hospital familiar. Bingo exists only in English.
- **Fit:** templates in schedule mode (tick boxes exist) and board mode; a small "shuffle per page" option for bingo. S.
- **Safety:** no latex balloons and no outside food in the lists, because rules vary by hospital. Add "Check your hospital's list".
- **Keywords:**
  - en: hospital packing list for kids, what to bring to hospital child, hospital bingo printable, waiting room scavenger hunt
  - fr: valise hôpital enfant liste, bingo hôpital enfant
  - uk: що взяти в лікарню дитині
  - ru: что взять в больницу ребенку список
- **Demand:** high for packing lists (inferred).

### 12. Appointment one-pager and teen "My health in 3 sentences" card

- **What:**
  - **Parent sheet, before the visit:** main worry, since when, what changed, what we tried, 3 questions, "Interpreter needed: ___".
  - **Parent sheet, after the visit:** what they said, next steps, next appointment, who to call. Blank lines, labels in the staff's language.
  - **Teen card (wallet size or a phone lock-screen PNG):** name, condition and medicines (typed), allergies, care-team phone, and "my 3 sentences" prompts.
- **Who:** parents juggling several clinics; newcomers; teens aged 12–18 learning to speak for themselves before moving to adult care.
- **Why:** the SickKids MyHealth Passport gap; CHEO teaches the 3-sentence habit. A lock-screen image needs no app.
- **Fit:** a document type on the passport page; PNG export from the canvas that already exists. M. A full "care notebook" binder can come later (L).
- **Safety:**
  - Write our own prompts and link to CHEO's.
  - Data stays on the device.
  - "Not a medical alert ID".
- **Keywords:**
  - en: questions to ask the doctor printable, doctor appointment notes template child, health passport wallet card teen, transition to adult care checklist
  - fr: questions à poser au médecin, carnet de rendez-vous médical enfant, transition soins adultes adolescent
- **Demand:** medium.

---

## 5. Top 5

1. **Procedure step stories (idea 1).**
   - It is the most-used child-life preparation tool, and it is useful for almost every hospital visit.
   - It reuses about 80% of the visual tool (pictograms, photos, `lang2`, PDF).
   - Editable photos plus four languages is something no hospital PDF offers, and there was nothing comparable in uk/ru.
   - Once the mode exists, each new procedure is just content.
2. **Bilingual parent ↔ staff phrase sheet and "I speak…" card, with the body map as a fast follow (ideas 2 and 3).**
   - It serves the site's distinctive audience (Ukrainian and Russian families in an English/French system) at S–M effort, mostly by adding content to the existing list layout and `lang2`.
   - It fills a real gap: no Canadian, editable, child-specific version exists.
   - It is safe as long as it states it doesn't replace an interpreter.
3. **"About me" hospital passport (idea 4).**
   - Standard practice for autistic and medically complex children, and Canada has no 4-language editable version.
   - "Fill in Ukrainian, print in English or French" is exactly what refugee parents need.
   - It creates the form page that ideas 5 and 12 reuse.
4. **"My comfort plan" for pokes (idea 5).**
   - It addresses the thing children fear most (needles). It lines up with Canada's CARD approach without copying it, and with CHEO's needle-fear work.
   - It is small, and it is very shareable among nurses and child life specialists.
   - Build it on the same page as the passport.
5. **Charts page: treatment sticker chart, countdown and "I did it" certificate (ideas 6, 7, 8).**
   - Daily, repeat use for chronically ill children, with proven willingness to pay for this kind of chart.
   - High-volume certificate and countdown searches.
   - Low clinical risk, and the page also works for non-medical routines, which helps search traffic.

**Close runner-up:** the school letter kit (idea 9). It has high value for chronic illness and long absences, but it is L effort and must defer carefully to Ontario's Plan of Care.

**Suggested order:**
1. Visual-tool templates and phrases (ideas 2 and 11; procedure schedules for MRI, surgery day, cast, X-ray, allergy test, school vaccine) — S
2. Story mode (idea 1), then the body map (idea 3)
3. Passport page (ideas 4, 5, 12)
4. Charts page (ideas 6, 7, 8)
5. School kit (idea 9) and sibling pack (idea 10)

---

## 6. Things outside a single page folder (owner decisions)

- **Privacy exception to "settings in URL"** for personal health content (section 3.2).
- **Header navigation** lists every tool (`build.mjs` builds the nav from all `kind:"tool"` pages). Going from 4 to 6 tools is fine; beyond that the menu needs grouping (a `build.mjs` or shared change).
- **Visual tool size:** `page.html` is already about 131 KB with 5 modes. Adding Story and Chart modes pushes it further. Consider moving charts to their own page.
- **Pictogram sharing between pages:** either keep a duplicated subset file per page or depend on `/assets/visual/pictos.json`. Decide on one policy.
- **Review:** procedure sentences and phrase sheets need review by a CCLS or paediatric nurse and by native uk/ru/fr speakers before publishing. Also verify the new ARASAAC IDs on arasaac.org (the API was unreachable from my sandbox).
