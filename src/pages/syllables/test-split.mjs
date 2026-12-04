// Checks the syllable splitter in page.html against known words.
// Run from the repo root:  node src/pages/syllables/test-split.mjs
// Expected splits follow the conventions documented in the splitter's comments
// (school reading convention for ru/uk, CP "syllabes écrites" for fr, phonics-style for en).
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('./page.html', import.meta.url), 'utf8');
const m = html.match(/\/\*SYL-BEGIN\*\/([\s\S]*?)\/\*SYL-END\*\//);
if (!m) { console.error('SYL block not found in page.html'); process.exit(1); }
const SYL = new Function(m[1] + '\nreturn SYL;')();

const show = (w, cuts, mute = []) => {
  const ms = new Set(mute);
  let out = '';
  for (let i = 0; i < w.length; i++) { if (cuts.includes(i)) out += '-'; out += ms.has(i) ? w[i].toUpperCase() : w[i]; }
  return out;
};

const T = {
  ru: [
    'ма-ма', 'па-па', 'ко-шка', 'чай-ка', 'паль-то', 'пар-та', 'лам-па', 'ко-ро-ва', 'мо-ло-ко', 'со-ба-ка',
    'ма-ши-на', 'ё-жик', 'я-бло-ко', 'у-тка', 'пись-мо', 'конь-ки', 'семь-я', 'подъ-езд', 'ван-на', 'кас-са',
    'ком-на-та', 'ра-йон', 'май-ка', 'се-стра', 'стра-на', 'кон-фе-та', 'о-сень', 'а-ист', 'ма-як', 'по-эт',
    'де-во-чка', 'бел-ка', 'сол-нце', 'бе-рё-за', 'у-чи-тель', 'ка-ран-даш', 'зве-зда', 'кот', 'дом', 'жи-раф',
    'маль-чик', 'день-ги', 'рус-ский', 'жуж-жит', 'зем-ля-ни-ка', 'ёл-ка', 'боль-шой', 'за-яц', 'бу-льон', 'во-робь-и',
    'о-безь-я-на', 'вью-га', 'ар-ми-я', 'и-гру-шка', 'ку-кла', 'Оль-га', 'мор-ковь', 'в',
  ],
  uk: [
    'ма-ма', 'та-то', 'кі-шка', 'ді-дусь', 'ба-бу-ся', 'у-кра-ї-на', 'ї-жак', 'я-блу-ко', 'сі-м’я', 'м’я-со',
    'п’ять', 'по-дві-р’я', 'здо-ро-в’я', 'бджо-ла', 'дзво-ник', 'ґу-дзик', 'ку-ку-ру-дза', 'хо-джу', 'під-зем-ний', 'від-жи-ти',
    'над-зви-чай-ний', 'пі-джак', 'чай-ка', 'паль-то', 'донь-ка', 'сон-це', 'лав-ка', 'вов-на', 'ка-зка', 'со-піл-ка',
    'ко-льо-ро-вий', 'сьо-го-дні', 'жит-тя', 'знан-ня', 'мо-я', 'сво-є', 'стіл', 'ла-стів-ка', 'мрі-я', 'ве-сел-ка',
    'кві-тка', 'о-лі-вець', 'зо-шит', 'чи-та-ти', 'шко-ла', 'джміль', 'зав-жди', 'міль-йон', 'ка-ли-на', 'че-ре-па-ха',
    'со-не-чко', 'з’ї-сти',
  ],
  fr: [
    'a-mi', 'por-te', 'ta-ble', 'li-vre', 'ro-cher', 'mon-ta-gne', 'mai-son', 'cha-peau', 'oi-seau', 'é-co-le',
    'la-pin', 'cho-co-lat', 'pa-pi-llon', 'fi-lle', 'fa-mi-lle', 'a-bei-lle', 'so-leil', 'tra-vail', 'che-val', 'é-lé-phant',
    'gi-ra-fe', 'cra-yon', 'vo-ya-ge', 'pan-ta-lon', 'en-fant', 'en-tre', 'om-bre', 'ar-bre', 'lu-ne', 'chat',
    'nuit', 'pluie', 'joue', 'fée', 'chien', 'bon-ne', 'pom-me', 'let-tre', 'mer-cre-di', 'es-car-got',
    'ins-tant', 'l’é-co-le', 'au-jour-d’hui', 'no-ël', 'ma-ïs', 'gui-ta-re', 'qua-tre', 'pois-son', 'ba-teau', 'ca-hier',
    'a-vion', 'pia-no', 'vio-lon', 'lu-miè-re', 'cri-er', 'ou-bli-er', 'vil-le', 'fau-teuil', 'é-cu-reuil', 'ac-cueil',
    'é-cou-tent', 'chan-tent', 'pe-ti-tes', 'bri-llent', 'é-toi-le', 'jar-din', 'sou-ris', 'mieux', 'oui', 'qu’il',
    'ex-pli-quer', 'é-tu-diant',
  ],
  en: [
    'cat', 'rab-bit', 'ti-ger', 'pa-per', 'hap-py', 'ba-by', 'gar-den', 'sis-ter', 'ap-ple', 'ta-ble',
    'lit-tle', 'jump-ing', 'play-ing', 'run-ning', 'but-ter-fly', 'ba-na-na', 'mon-key', 'pen-cil', 'win-dow', 'yel-low',
    'wa-ter', 'flow-er', 'rain-bow', 'cake', 'home', 'na-tion', 'hel-lo', 'mu-sic', 'ro-bot', 'pic-nic',
    'bas-ket', 'can-dle', 'pump-kin', 'kit-ten', 'di-no-saur', 'com-pu-ter', 'want-ed', 'jumped', 'box-es', 'makes',
    'la-dy-bug', 'um-brel-la', 'sev-en', 'pock-et', 'chil-dren', 'hun-dred', 'out-side', 'li-on', 'ze-bra', 'care-ful-ly',
    'tur-tle', 'pic-ture', 'mon-ster', 'pur-ple', 'a-way', 'pow-er', 'oc-to-ber', 'pick-le', 'ta-bles', 'cen-tre',
    'school', 'friend', 'beau-ti-ful', 'pup-py', 'let’s', 'pa-ges', 'wish-es', 'need-ed', 'play-er', 'sand-wich',
  ],
};

// French silent letters: upper case = shown in grey. [word, expected, ctx]
const FR_MUTE = [
  ['porte', 'portE'], ['petites', 'petitES'], ['chantent', 'chantENT'], ['souvent', 'souvenT'], ['parent', 'parenT'],
  ['chat', 'chaT'], ['les', 'leS'], ['le', 'le'], ['bus', 'bus'], ['est', 'eST'], ['et', 'eT'], ['grand', 'granD'],
  ['temps', 'temPS'], ['homme', 'HommE'], ['chien', 'chien'], ['vient', 'vienT'], ['jouent', 'jouENT', { plural: true }],
  ['dent', 'denT'], ['vingt', 'vinGT'], ['six', 'six'], ['deux', 'deuX'], ['nez', 'nez'], ['manger', 'manger'],
  ['aiment', 'aimENT'], ['moment', 'momenT'], ['jolie', 'joliE'], ['une', 'unE'], ['que', 'que'], ['elles', 'ellES'],
  ['bruit', 'bruiT'], ['haut', 'HauT'], ['thé', 'thé'], ['l’école', 'l’écolE'], ['disent', 'disENT'], ['ours', 'ours'],
];

// tokenizer and stress parsing
const PARSE = [
  ['ru', "ма'ма", 'мама', [1]], ['ru', 'ма́ма', 'мама', [1]], ['ru', 'молоко́', 'молоко', [5]],
  ['uk', "сім'я", 'сім’я', []], ['uk', "сім'я'", 'сім’я', [4]], ['uk', 'мо́я', 'моя', [1]],
  ['fr', "l'école", 'l’école', []], ['en', "let's", 'let’s', []],
];
const TOK = [
  ['ru', '— Ма́ма, смотри́!', ['—||', '|Ма́ма|,', '|смотри́|!']],
  ['ru', "«Ко'шка»", ["«|Ко'шка|»"]],
  ['fr', '« Bonne nuit ! »', ['«||', '|Bonne|', '|nuit|', '!||', '»||']],
  ['fr', 'disent\u00a0: «\u00a0Bonne', ['|disent|\u00a0:', '«\u00a0|Bonne|']],
];

let fail = 0, total = 0;
const check = (name, got, want) => {
  total++;
  if (got !== want) { fail++; console.log(`  FAIL ${name}: got ${got}, want ${want}`); }
};
for (const [lang, words] of Object.entries(T)) {
  let f0 = fail;
  for (const exp of words) {
    const w = exp.replace(/-/g, '').toLowerCase();
    const { cuts } = SYL.split(w, lang);
    check(`${lang} ${w}`, show(w, cuts), exp.toLowerCase());
  }
  console.log(`${lang}: ${words.length - (fail - f0)}/${words.length} words split as expected`);
}
{
  let f0 = fail;
  for (const [w, exp, ctx] of FR_MUTE) check(`fr mute ${w}`, show(w, [], SYL.split(w, 'fr', ctx).mute), exp);
  console.log(`fr silent letters: ${FR_MUTE.length - (fail - f0)}/${FR_MUTE.length}`);
}
{
  let f0 = fail;
  for (const [lang, src, letters, stress] of PARSE) {
    const p = SYL.parse(src, lang);
    check(`parse ${lang} ${src}`, p.letters + ' ' + JSON.stringify(p.stress), letters + ' ' + JSON.stringify(stress));
  }
  for (const [lang, line, want] of TOK) {
    const got = SYL.tokens(line, lang).map(t => [t.pre, t.core, t.post].join('|'));
    check(`tokens ${line}`, JSON.stringify(got), JSON.stringify(want));
  }
  console.log(`tokenizer and stress: ${PARSE.length + TOK.length - (fail - f0)}/${PARSE.length + TOK.length}`);
}
console.log(fail ? `\n${fail} of ${total} checks failed` : `\nall ${total} checks passed`);
process.exit(fail ? 1 : 0);
