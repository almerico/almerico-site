// Builds public/ from src/: one static page per language, with that language's
// text already in the HTML (so search engines see it before any JavaScript runs).
// Usage: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';

const SITE = 'https://almerico.org';
const src = readFileSync('src/propisi.html', 'utf8');

// The page source starts with a <title> and a description meant for the preview;
// each built page gets its own, so drop those two lines.
const lines = src.split('\n');
if (!lines[0].startsWith('<title>') || !lines[2].startsWith('<meta name="description"')) {
  throw new Error('src/propisi.html: expected <title> on line 1 and description on line 3');
}
const body = [lines[1], ...lines.slice(3)].join('\n');

// Pull the translation table T out of the page script and evaluate it.
const a = body.indexOf('const T={'), b = body.indexOf('\nconst SIZES');
if (a < 0 || b < 0) throw new Error('translation table T not found');
const T = new Function('return ' + body.slice(a + 'const T='.length, b).trim().replace(/;$/, ''))();

const PAGES = {
  ru: { path: 'propisi', desc: 'Бесплатный генератор прописей: впишите имя ребёнка или слова, выберите русскую или украинскую пропись, английский курсив и распечатайте лист на A4 или Letter.' },
  uk: { path: 'propysy', desc: 'Безкоштовний генератор прописів: впишіть ім’я дитини або слова, оберіть українські чи російські прописи, англійський курсив і надрукуйте аркуш на A4 або Letter.' },
  en: { path: 'name-tracing', desc: 'Free name tracing worksheet maker: type your child’s name, pick English cursive, print letters, French, Ukrainian or Russian cursive, and print on Letter or A4.' },
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fav = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%232b6a54'/%3E%3Cpath d='M7 22c3-9 6-12 8-12s1 6-1 8 5-7 7-7-1 7 1 7 3-2 4-3' fill='none' stroke='%23fbf6e6' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E";
const alts = Object.entries(PAGES).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE}/${p.path}/">`).join('')
  + `<link rel="alternate" hreflang="x-default" href="${SITE}/">`;

rmSync('public', { recursive: true, force: true });
mkdirSync('public', { recursive: true });
cpSync('static', 'public', { recursive: true });

for (const [lang, page] of Object.entries(PAGES)) {
  const t = T[lang];
  let html = body;
  let n = 0;
  // Replace the text of every element marked data-i="key" with this language's string.
  html = html.replace(/(<(\w+)\b[^>]*\sdata-i="(\w+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, _text, close) => {
    if (typeof t[key] !== 'string') return m;
    n++;
    return open + esc(t[key]) + close;
  });
  html = html.replace(/(<h1 id="h1">)[\s\S]*?(<\/h1>)/, `$1${t.h1}$2`);
  if (n < 20) throw new Error(`${lang}: only ${n} text slots replaced, expected 20+`);

  const url = `${SITE}/${page.path}/`;
  const head = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">`
    + `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`
    + `<title>${esc(t.title)}</title><meta name="description" content="${esc(page.desc)}">`
    + `<meta name="almerico-lang" content="${lang}"><link rel="icon" href="${fav}">`
    + `<link rel="canonical" href="${url}">${alts}`
    + `<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(page.desc)}">`
    + `<meta property="og:url" content="${url}"><meta property="og:type" content="website">`
    + `<style>html,body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>`;

  mkdirSync(`public/${page.path}`, { recursive: true });
  writeFileSync(`public/${page.path}/index.html`, head + html + '</body></html>');
  console.log(`built /${page.path}/ (${lang}, ${n} text slots)`);
}
