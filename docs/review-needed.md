# Texts that need a human check (8 December 2026)

The builders wrote all four languages themselves. These are the places they were least sure of.
A child life specialist or paediatric nurse should read the medical stories and phrases;
native speakers should read fr, uk and ru.

## Picture stories (`src/pages/stories/page.html`)
- Clinical accuracy:
  - surgery day: fasting, the sleep medicine given by mask or IV, waking up, when a parent can come
  - MRI: whether a parent can be in the room
  - removing a cast
  - vaccine: "sore later"
  - blood test: how the child is positioned
- French:
  - "spécialistes du milieu de vie de l’enfant (child life)", "jaquette", "boîte à lunch", "salle des plâtres"
  - nurse and teacher are feminine by default
- Ukrainian and Russian:
  - "child life" is left untranslated
  - "лаборант" for the X-ray/MRI technologist
  - "подушка-підставка" / "подушка-подставка" for a booster seat
  - "У мене вийшло" / "У меня получилось": chosen to avoid a gendered past tense, check that it reads naturally

## All about me (`src/pages/about-me/phrases.json`)
- uk/ru: "Коли мене утримують" / "Когда меня удерживают" (being held down)
- fr: "quand je suis à bout"
- uk/ru: "Упевнені дотики переношу легше" / "Уверенные прикосновения…" (firm touch)
- uk: "Кажіть, що робити, по одному кроку"
- uk/ru comfort plan title: "як мені допомогти" / "как мне помочь"
- fr: "Les blocs et les casse-tête"
- numbing cream phrase `pr_numb`: needs a clinical check
- interpreter card:
  - fr: "Pouvez-vous appeler un interprète, s’il vous plaît ?"
  - uk: "покличте перекладача"
- "a parent" in fr but "мама чи тато" in uk/ru

## Reward charts (`src/pages/charts/page.html`)
- ru/uk: "Я работаю за:" / "Я працюю за:"
- ru/uk: "Считаем ночки" / "Рахуємо нічки"
- fr: "Dodos avant", "s’asseoir sur la toilette" (Québec)

## Lined paper (`src/pages/paper/page.html`)
- Frequent slanted ruling (2.7 mm, helper line): taken from a patent description, not a standard.
- Sparse and double lines follow GOST 12063-89, which was withdrawn in 2023.
- The margin defaults to the right in ru/uk notebooks.
- Nav names "Тетрадь" / "Зошит".

## Schedules step strips (`src/pages/visual/`)
- French uses Québec words: tuque, mitaines, foulard, chandail, papier de toilette.
- English uses "pee or poop".

## Menu and tracing pages
- Group names: "Aides visuelles", "Візуальні опори", "Визуальные опоры".
- Letter families in the cursive intros, and the French capital-letter groups.
- "Reversed digits are normal up to 6–7".
