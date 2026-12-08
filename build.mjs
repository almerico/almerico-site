// Builds public/ for almerico.org.
//
// Every page lives in src/pages/<id>/ with:
//   meta.json  slugs, titles, descriptions, nav label, fonts (see docs/page-contract.md)
//   page.html  what goes inside <main>: its own <style>, markup and <script>
//   other files are copied to /assets/<id>/
// The build wraps each page in the shared frame (header, language switch, footer)
// once per language, and fills every data-i slot with that language's text, so the
// HTML is already in the right language before any JavaScript runs.
//
// A tool can also declare "variants" in its meta.json: search-friendly pages of the same tool, each with its
// own URL per language, title, description, h1, lede, intro text and default settings (see docs/page-contract.md).
//
// Usage: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const SITE = 'https://almerico.org';
const LANGS = ['en', 'fr', 'uk', 'ru'];
const LANG_LABEL = { ru: 'Рус', uk: 'Укр', en: 'Eng', fr: 'Fra' };
const LANG_NAME = { ru: 'Русский', uk: 'Українська', en: 'English', fr: 'Français' };
// OUT=dir and ONLY=id1,id2 let several people preview their own pages at once without clashing
const OUT = process.env.OUT || 'public';
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;

const read = p => readFileSync(p, 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fail = msg => { console.error('BUILD ERROR: ' + msg); process.exit(1); };
const warn = msg => console.warn('warning: ' + msg);

const frame = JSON.parse(read('src/shared/frame.json'));
for (const l of LANGS) if (!frame[l]) fail(`src/shared/frame.json: missing language "${l}"`);
// menu groups, in the order frame.json lists them; every tool names one in its meta.json "group"
const GROUPS = Object.keys(frame[LANGS[0]].groups || {});
if (!GROUPS.length) fail('src/shared/frame.json: "groups" is missing');
for (const l of LANGS) for (const g of GROUPS) if (!frame[l].groups?.[g]) fail(`src/shared/frame.json: "${l}.groups.${g}" is missing`);

// ---------- load pages ----------
const pages = readdirSync('src/pages').filter(d => existsSync(`src/pages/${d}/meta.json`) && (!ONLY || ONLY.includes(d))).map(id => {
  const dir = `src/pages/${id}`;
  const meta = JSON.parse(read(`${dir}/meta.json`));
  meta.id = id;
  meta.dir = dir;
  meta.body = read(`${dir}/page.html`);
  for (const k of ['slug', 'title', 'description']) {
    for (const l of LANGS) if (meta[k]?.[l] == null) fail(`${id}/meta.json: "${k}.${l}" is missing`);
  }
  if (meta.kind === 'tool') {
    for (const l of LANGS) if (!meta.nav?.[l]) fail(`${id}/meta.json: "nav.${l}" is missing`);
    if (!GROUPS.includes(meta.group)) fail(`${id}/meta.json: "group" must be one of ${GROUPS.join(', ')}`);
  }
  return meta;
}).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
const tools = pages.filter(p => p.kind === 'tool');
const toolsIn = g => tools.filter(t => t.group === g);
const GROUPS_USED = () => GROUPS.filter(g => toolsIn(g).length);   // ONLY=… can leave a group empty

// ---------- variants ----------
// meta.json "variants": [{ id, slug: {lang}, nav, title, description, h1, lede, intro, alt, defaults: {lang: {…}}, i18n }]
// A variant exists in the languages that have a slug; every text field and "defaults" must be there for those.
// An optional sample image, samples/<slug>.png next to page.html, is shown beside the intro and used as og:image.
const VARIANT_TEXT = ['nav', 'title', 'description', 'h1', 'lede', 'intro'];
const plain = html => String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const wordCount = html => String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
function pngSize(f) {
  const b = readFileSync(f);
  if (b.toString('latin1', 1, 4) !== 'PNG') fail(`${f}: sample images must be PNG`);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
const variantPages = [];
for (const p of pages) {
  p.langs = LANGS;
  if (!p.variants) { p.variants = []; continue; }
  if (p.kind !== 'tool' || !Array.isArray(p.variants)) fail(`${p.id}/meta.json: "variants" must be a list, on a tool`);
  const ids = new Set();
  p.variants = p.variants.map(v => {
    if (!/^[a-z0-9-]+$/.test(v.id || '') || ids.has(v.id)) fail(`${p.id}/meta.json: every variant needs a unique "id" (a-z, 0-9, -)`);
    ids.add(v.id);
    const where = `${p.id}/meta.json variant "${v.id}"`, langs = LANGS.filter(l => v.slug?.[l]);
    if (!langs.length) fail(`${where}: "slug" names no language`);
    for (const k of [...VARIANT_TEXT, 'slug', 'defaults', 'alt', 'i18n']) for (const l of Object.keys(v[k] || {}))
      if (!langs.includes(l)) fail(`${where}: "${k}.${l}" is set but there is no "slug.${l}"`);
    const image = {};
    for (const l of langs) {
      if (!/^[a-z0-9-]+$/.test(v.slug[l])) fail(`${where}: "slug.${l}" must be lowercase ASCII letters, digits and hyphens`);
      for (const k of VARIANT_TEXT) if (typeof v[k]?.[l] !== 'string' || !v[k][l].trim()) fail(`${where}: "${k}.${l}" is missing`);
      if (!v.defaults?.[l] || typeof v.defaults[l] !== 'object') fail(`${where}: "defaults.${l}" is missing`);
      if (v.title[l].length > 60) warn(`${where}: title.${l} is ${v.title[l].length} characters (keep it to 60)`);
      if (v.description[l].length > 155) warn(`${where}: description.${l} is ${v.description[l].length} characters (keep it to 155)`);
      const n = wordCount(v.intro[l]);
      if (n < 150 || n > 300) warn(`${where}: intro.${l} has ${n} words (write 150-300)`);
      const f = `${p.dir}/samples/${v.slug[l]}.png`;
      if (existsSync(f)) {
        if (!v.alt?.[l]) fail(`${where}: samples/${v.slug[l]}.png needs "alt.${l}"`);
        if (statSync(f).size > 80 * 1024) warn(`${f} is over 80 KB`);
        image[l] = { src: `/assets/${p.id}/samples/${v.slug[l]}.png`, ...pngSize(f) };
      }
    }
    if (!langs.every(l => p.variantsTitle?.[l])) fail(`${p.id}/meta.json: "variantsTitle" is needed in ${langs.join(', ')}`);
    return { ...v, langs, image };
  });
  for (const v of p.variants) variantPages.push({ ...p, slug: v.slug, title: v.title, description: v.description, langs: v.langs, variant: v, parent: p });
}
const allPages = [...pages, ...variantPages];
// a variant links to its parent tool in languages where it does not exist (language switch, x-default)
const urlOf = (page, lang) => page.variant && !page.langs.includes(lang) ? urlOf(page.parent, lang) : `/${lang}/${page.slug[lang] ? page.slug[lang] + '/' : ''}`;

// URLs must be unique per language
for (const l of LANGS) {
  const seen = new Set();
  for (const p of allPages) {
    if (!p.langs.includes(l)) continue;
    const u = urlOf(p, l); if (seen.has(u)) fail(`duplicate URL ${u}`); seen.add(u);
  }
}

// ---------- i18n filling ----------
function i18nOf(page) {
  if (page.i18n !== undefined) return page.i18n;
  const m = page.body.match(/<script type="application\/json" id="i18n">([\s\S]*?)<\/script>/);
  try { return page.i18n = m ? JSON.parse(m[1]) : null; } catch (e) { fail(`${page.id}: i18n JSON does not parse: ${e.message}`); }
}
function fillPage(page, lang) {
  let html = page.body;
  const m = html.match(/<script type="application\/json" id="i18n">([\s\S]*?)<\/script>/);
  let dict = {};
  if (page.variant && !m) fail(`${page.id}: a page with variants needs an i18n block with "h1" and "lede"`);
  if (m) {
    let all;
    try { all = JSON.parse(m[1]); } catch (e) { fail(`${page.id}: i18n JSON does not parse: ${e.message}`); }
    for (const l of LANGS) if (!all[l]) fail(`${page.id}: i18n has no "${l}" block`);
    // every language must have the same keys
    const keys = Object.keys(all[LANGS[0]]).sort().join(',');
    for (const l of LANGS) if (Object.keys(all[l]).sort().join(',') !== keys) {
      const a = new Set(Object.keys(all[LANGS[0]])), b = new Set(Object.keys(all[l]));
      fail(`${page.id}: i18n "${l}" keys differ from "${LANGS[0]}": missing [${[...a].filter(k => !b.has(k))}], extra [${[...b].filter(k => !a.has(k))}]`);
    }
    dict = all[lang];
    // a variant replaces the h1 and lede (and any key listed in its "i18n") with its own text
    if (page.variant) {
      const v = page.variant, over = { h1: v.h1[lang], lede: v.lede[lang], ...(v.i18n?.[lang] || {}) };
      for (const k in over) if (typeof dict[k] !== 'string') fail(`${page.id}/meta.json variant "${v.id}": i18n key "${k}" is not in page.html`);
      dict = { ...dict, ...over };
    }
    // the page only ships its own language
    html = html.replace(m[0], `<script type="application/json" id="i18n">${JSON.stringify(dict).replace(/</g, '\\u003c')}</script>`);
  }
  const need = (k, where) => { if (typeof dict[k] !== 'string') fail(`${page.id}: data-i${where} key "${k}" missing in i18n.${lang}`); return dict[k]; };
  // data-i="key": text content of a simple element (no nested tags)
  html = html.replace(/(<(\w+)\b[^>]*\sdata-i="([\w.-]+)"[^>]*>)([^<]*)(<\/\2>)/g, (_, open, tag, key, _t, close) => open + esc(need(key, '')) + close);
  // data-i-html="key": trusted inner HTML (may contain tags), the element must close on the same tag
  html = html.replace(/(<(\w+)\b[^>]*\sdata-i-html="([\w.-]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (_, open, tag, key, _t, close) => open + need(key, '-html') + close);
  // data-i-attr="placeholder:key;aria-label:key2"
  html = html.replace(/<(\w+)\b([^>]*)\sdata-i-attr="([^"]+)"([^>]*)>/g, (all, tag, a, spec, b) => {
    let attrs = a + b;
    for (const pair of spec.split(';')) {
      const [attr, key] = pair.split(':').map(s => s.trim());
      const val = esc(need(key, '-attr'));
      const re = new RegExp(`\\s${attr}="[^"]*"`);
      attrs = re.test(attrs) ? attrs.replace(re, ` ${attr}="${val}"`) : attrs + ` ${attr}="${val}"`;
    }
    return `<${tag}${attrs} data-i-attr="${spec}">`;
  });
  return html;
}

// ---------- frame ----------
const cssPath = 'src/shared/site.css';
const cssHash = createHash('sha1').update(read(cssPath)).digest('hex').slice(0, 8);
const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#f5f1e4"/><path d="M7 22c3-9 6-12 8-12s1 6-1 8 5-7 7-7-1 7 1 7 3-2 4-3" fill="none" stroke="#2b6a54" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function head(page, lang) {
  const url = SITE + urlOf(page, lang);
  // hreflang only between the languages this page really exists in; x-default is the English page
  const alts = page.langs.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}${urlOf(page, l)}">`).join('')
    + (page.kind === 'home' ? `<link rel="alternate" hreflang="x-default" href="${SITE}/">`
      : page.langs.includes('en') ? `<link rel="alternate" hreflang="x-default" href="${SITE}${urlOf(page, 'en')}">` : '');
  const fams = ['Golos+Text:wght@400..700', ...(page.fonts || [])];
  const fonts = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
    + `<link href="https://fonts.googleapis.com/css2?${fams.map(f => 'family=' + f).join('&')}&display=swap" rel="stylesheet">`;
  const sample = page.variant?.image[lang];
  const og = sample ? sample.src : existsSync(`static/assets/og/${page.id}-${lang}.png`) ? `/assets/og/${page.id}-${lang}.png` : existsSync(`static/assets/og/${page.id}.png`) ? `/assets/og/${page.id}.png` : existsSync(`static/assets/og/site-${lang}.png`) ? `/assets/og/site-${lang}.png` : '/assets/og/site.png';
  const ld = page.kind === 'tool' ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'WebApplication', name: page.title[lang], description: page.description[lang],
    url, inLanguage: lang, applicationCategory: 'EducationalApplication', operatingSystem: 'Any',
    isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'CAD' },
  }).replace(/</g, '\\u003c')}</script>` : '';
  const crumbLd = page.variant ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Almerico', item: `${SITE}/${lang}/` },
      { '@type': 'ListItem', position: 2, name: page.parent.nav[lang], item: SITE + urlOf(page.parent, lang) },
      { '@type': 'ListItem', position: 3, name: page.variant.nav[lang], item: url }],
  }).replace(/</g, '\\u003c')}</script>` : '';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">`
    // lets the CSS fold the menu on small screens only when the script that opens it can run
    + `<script>document.documentElement.classList.add('js')</script>`
    + `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`
    + `<title>${esc(page.title[lang])}</title><meta name="description" content="${esc(page.description[lang])}">`
    + `<link rel="canonical" href="${url}">${alts}`
    + `<meta property="og:type" content="website"><meta property="og:site_name" content="Almerico">`
    + `<meta property="og:title" content="${esc(page.title[lang])}"><meta property="og:description" content="${esc(page.description[lang])}">`
    + `<meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}${og}"><meta property="og:locale" content="${{ ru: 'ru_RU', uk: 'uk_UA', en: 'en_CA', fr: 'fr_CA' }[lang]}">`
    + (sample ? `<meta property="og:image:width" content="${sample.w}"><meta property="og:image:height" content="${sample.h}"><meta property="og:image:alt" content="${esc(page.variant.alt[lang])}">` : '')
    + `<meta name="twitter:card" content="summary_large_image">`
    + `<meta name="theme-color" content="#2b6a54"><link rel="icon" href="/favicon.svg" type="image/svg+xml">`
    + fonts + `<link rel="stylesheet" href="/assets/site.css?v=${cssHash}">` + ld + crumbLd
    + `</head>`;
}

// the tool menu: two labelled groups. On wide screens both show as a row under the brand;
// on small screens a "Tools" button (with the current tool's name) opens and closes them.
const ICON_MENU = `<svg class="nav-ham" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICON_CHEV = `<svg class="nav-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// the current tool in the menu: aria-current="page" on the tool itself, "true" on a variant of it
const curAttr = (t, page) => t.id !== page.id ? '' : page.variant ? ' aria-current="true"' : ' aria-current="page"';
function header(page, lang) {
  const f = frame[lang];
  const cur = tools.find(t => t.id === page.id);
  const groups = GROUPS_USED().map(g => `<div class="nav-group"><p class="nav-gl" id="site-ng-${g}">${esc(f.groups[g])}</p><ul aria-labelledby="site-ng-${g}">`
    + toolsIn(g).map(t => `<li><a href="${urlOf(t, lang)}"${curAttr(t, page)}>${esc(t.nav[lang])}</a></li>`).join('')
    + `</ul></div>`).join('');
  const langs = LANGS.map(l => `<a href="${urlOf(page, l)}" hreflang="${l}" lang="${l}" title="${LANG_NAME[l]}"${l === lang ? ' aria-current="true"' : ''}>${LANG_LABEL[l]}</a>`).join('');
  return `<a class="skip" href="#main">${esc(f.skip)}</a>`
    + `<header class="site-head"><div class="wrap">`
    + `<a class="brand" href="/${lang}/">${logo}<span>Almerico</span></a>`
    + `<nav class="langs" aria-label="${esc(f.langLabel)}">${langs}</nav>`
    + `<nav class="site-nav" aria-label="${esc(f.navLabel)}">`
    + `<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-menu">${ICON_MENU}<span class="nav-tl">${esc(f.navLabel)}</span>`
    + (cur ? `<span class="nav-cur"><span aria-hidden="true">· </span>${esc(cur.nav[lang])}</span>` : '') + `${ICON_CHEV}</button>`
    + `<div class="nav-menu" id="site-menu">${groups}</div></nav>`
    + `</div></header>`;
}

// "How to use · Printing tips · Questions" under a tool's lede, pointing at ids in its help section
const HELP_IDS = ['help-how', 'help-print', 'help-faq'];
function helpLinks(page, lang, body) {
  const f = frame[lang];
  for (const id of HELP_IDS) if (!body.includes(`id="${id}"`)) fail(`${page.id}: <!--HELP-LINKS--> needs id="${id}" in the ${lang} help`);
  const sep = '<span aria-hidden="true">·</span>';
  return `<nav class="jump" aria-label="${esc(f.jumpLabel)}"><a href="#help-how">${esc(f.jumpHow)}</a>${sep}`
    + `<a href="#help-print">${esc(f.jumpPrint)}</a>${sep}<a href="#help-faq">${esc(f.jumpFaq)} <span aria-hidden="true">↓</span></a></nav>`;
}

// variant pages: breadcrumb in the hero, intro (with the sample sheet) in the help, links to the tool's other pages
function crumbs(page, lang) {
  return `<nav class="crumbs" aria-label="${esc(frame[lang].crumbLabel)}"><ol><li><a href="${urlOf(page.parent, lang)}">${esc(page.parent.nav[lang])}</a></li>`
    + `<li><span aria-current="page">${esc(page.variant.nav[lang])}</span></li></ol></nav>`;
}
function variantIntro(page, lang) {
  const v = page.variant, img = v.image[lang];
  return `<div class="v-intro${img ? ' has-img' : ''}"><div class="v-text">${v.intro[lang]}</div>`
    + (img ? `<figure class="v-sample"><img src="${img.src}" width="${img.w}" height="${img.h}" alt="${esc(v.alt[lang])}" loading="lazy" decoding="async"></figure>` : '')
    + `</div>`;
}
function variantLinks(page, lang) {
  const tool = page.parent || page, vs = tool.variants.filter(v => v.langs.includes(lang));
  if (!vs.length) return '';
  const items = [[urlOf(tool, lang), plain(i18nOf(tool)?.[lang]?.h1 || tool.nav[lang]), !page.variant],
    ...vs.map(v => [`/${lang}/${v.slug[lang]}/`, plain(v.h1[lang]), page.variant === v])];
  return `<nav class="v-links" aria-labelledby="v-links-h"><h2 id="v-links-h">${esc(tool.variantsTitle[lang])}</h2><ul>`
    + items.map(([href, text, cur]) => `<li><a href="${href}"${cur ? ' aria-current="page"' : ''}>${esc(text)}</a></li>`).join('') + `</ul></nav>`;
}

function footer(page, lang) {
  const f = frame[lang];
  const privacy = pages.find(p => p.id === 'privacy');
  const credits = page.credits?.[lang] ? `<p class="credits">${page.credits[lang]}</p>` : '';
  // every tool, grouped as in the header menu
  const all = `<nav class="foot-nav" aria-label="${esc(f.footNav)}">` + GROUPS_USED().map(g => `<div class="foot-group"><p class="foot-gl" id="site-fg-${g}">${esc(f.groups[g])}</p><ul aria-labelledby="site-fg-${g}">`
    + toolsIn(g).map(t => {
      const vs = t.variants.filter(v => v.langs.includes(lang));
      return `<li><a href="${urlOf(t, lang)}"${curAttr(t, page)}>${esc(t.nav[lang])}</a>`
        + (vs.length ? `<ul class="foot-sub">` + vs.map(v => `<li><a href="/${lang}/${v.slug[lang]}/"${page.variant === v ? ' aria-current="page"' : ''}>${esc(v.nav[lang])}</a></li>`).join('') + `</ul>` : '')
        + `</li>`;
    }).join('')
    + `</ul></div>`).join('') + `</nav>`;
  return `<footer class="site-foot"><div class="wrap">`
    + all
    + `<p class="foot-meta"><span><b>almerico.org</b> · ${esc(f.tagline)}</span>`
    + (privacy ? `<a href="${urlOf(privacy, lang)}">${esc(privacy.nav?.[lang] || privacy.title[lang])}</a>` : '')
    + `<a href="https://github.com/almerico/almerico-site">${esc(f.source)}</a></p>`
    + credits
    + `</div></footer>`
    + `<script>try{localStorage.setItem('almerico-lang','${lang}')}catch(e){}`
    // the "Tools" menu button on small screens; Escape closes the menu and returns to the button
    + `(function(){var t=document.querySelector('.nav-toggle');if(!t)return;var n=t.closest('nav');`
    + `t.addEventListener('click',function(){t.setAttribute('aria-expanded',String(t.getAttribute('aria-expanded')!=='true'))});`
    + `document.addEventListener('keydown',function(e){if(e.key==='Escape'&&t.getAttribute('aria-expanded')==='true'&&n.contains(document.activeElement)){t.setAttribute('aria-expanded','false');t.focus()}})})();`
    // "?" buttons next to terms: <button class="tip" aria-expanded="false" aria-controls="id"> shows or hides #id
    + `document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button.tip[aria-controls]');if(!b)return;e.preventDefault();`
    + `var p=document.getElementById(b.getAttribute('aria-controls'));if(!p)return;var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(o));p.hidden=!o})</script>`;
}

// ---------- write ----------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/assets`, { recursive: true });
if (existsSync('static')) cpSync('static', OUT, { recursive: true });
cpSync(cssPath, `${OUT}/assets/site.css`);

// site data every page can read: tool list with URLs and labels (used by the home page)
const siteData = {};
for (const l of LANGS) siteData[l] = tools.map(t => ({ id: t.id, group: t.group, url: urlOf(t, l), nav: t.nav[l], title: t.title[l], description: t.description[l], card: t.card?.[l] || t.description[l] }));
// home page tool cards, one headed list per menu group (icon: src/pages/<tool>/icon.svg if present)
const toolCards = lang => `<div class="tc-groups">` + GROUPS_USED().map(g => `<section class="tc-group" aria-labelledby="tcg-${g}"><h3 class="tc-gh" id="tcg-${g}">${esc(frame[lang].groups[g])}</h3><ul class="tool-cards">`
  + toolsIn(g).map(t => {
    const icon = existsSync(`${t.dir}/icon.svg`) ? `<img src="/assets/${t.id}/icon.svg" alt="" width="64" height="64">` : '';
    return `<li><a href="${urlOf(t, lang)}">${icon}`
      + `<span class="tc-title">${esc(t.nav[lang])}</span><span class="tc-text">${esc(t.card?.[lang] || t.description[lang])}</span></a></li>`;
  }).join('') + `</ul></section>`).join('') + `</div>`;

for (const page of allPages) {
  // extra files next to page.html go to /assets/<id>/ (once per tool, not again for each variant)
  if (!page.variant) for (const f of readdirSync(page.dir)) {
    if (f === 'meta.json' || f === 'page.html' || /^test[-_.]/.test(f)) continue;
    mkdirSync(`${OUT}/assets/${page.id}`, { recursive: true });
    cpSync(`${page.dir}/${f}`, `${OUT}/assets/${page.id}/${f}`, { recursive: true });
  }
  for (const lang of page.langs) {
    let body = fillPage(page, lang);
    if (body.includes('<!--HELP-LINKS-->')) body = body.replace('<!--HELP-LINKS-->', helpLinks(page, lang, body));
    if (page.variants.length) {
      for (const k of ['<!--VARIANT-INTRO-->', '<!--VARIANT-LINKS-->']) if (!body.includes(k)) fail(`${page.id}: a tool with variants needs ${k} in page.html`);
      body = body.replace('<!--VARIANT-INTRO-->', page.variant ? variantIntro(page, lang) : '')
        .replace('<!--VARIANT-LINKS-->', variantLinks(page, lang));
    }
    if (page.variant) {
      const heroOpen = '<section class="hero"><div class="wrap">';
      if (!body.includes(heroOpen)) fail(`${page.id}: variants need the standard ${heroOpen}`);
      body = body.replace(heroOpen, heroOpen + crumbs(page, lang));
      // the page script reads its default settings from here; a hash in the URL still wins
      body = `<script type="application/json" id="page-variant">${JSON.stringify({ id: page.variant.id, defaults: page.variant.defaults[lang] }).replace(/</g, '\\u003c')}</script>` + body;
    }
    body = body.replace('<!--TOOLS-->', `<script type="application/json" id="site-tools">${JSON.stringify(siteData[lang]).replace(/</g, '\\u003c')}</script>`);
    body = body.replace('<!--TOOL-CARDS-->', toolCards(lang));
    const html = head(page, lang)
      + `<body class="page-${page.kind} tool-${page.id}${page.variant ? ' variant-' + page.variant.id : ''}">`
      + header(page, lang)
      + `<main id="main">${body}</main>`
      + footer(page, lang)
      + `</body></html>`;
    const dir = `${OUT}${urlOf(page, lang)}`;
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}index.html`, html);
  }
  console.log(`built ${(page.variant ? page.id + '/' + page.variant.id : page.id).padEnd(26)} ${page.langs.map(l => urlOf(page, l)).join('  ')}`);
}

// root: pick a language
const rootLinks = LANGS.map(l => `<a href="/${l}/" hreflang="${l}" lang="${l}">${LANG_NAME[l]}</a>`).join('');
writeFileSync(`${OUT}/index.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">`
  + `<title>Almerico</title><meta name="description" content="Free printable tools for parents, teachers and therapists: handwriting sheets, visual schedules and more, in English, French, Ukrainian and Russian.">`
  + `<link rel="canonical" href="${SITE}/">` + LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}/${l}/">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE}/">`
  + `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`
  + `<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#2b6a54;color:#f5f1e4;font:18px/1.6 system-ui,sans-serif;text-align:center}a{color:#f5f1e4;margin:0 12px;font-weight:600}</style>`
  + `<script>(function(){var L=${JSON.stringify(LANGS)},p=null;try{p=localStorage.getItem("almerico-lang")}catch(e){}`
  + `var n=(navigator.languages||[navigator.language||""]).map(function(x){return String(x).slice(0,2).toLowerCase()});`
  + `var l=L.indexOf(p)>=0?p:(n.filter(function(x){return L.indexOf(x)>=0})[0]||"en");location.replace("/"+l+"/")})()</script>`
  + `</head><body><main><p><b>Almerico</b></p><p>${rootLinks}</p></main></body></html>`);

// 404
writeFileSync(`${OUT}/404.html`, `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · Almerico</title><meta name="robots" content="noindex">`
  + `<link rel="stylesheet" href="/assets/site.css?v=${cssHash}"></head><body><main class="wrap narrow" style="padding-block:15vh">`
  + `<h1 style="font-size:40px;margin:0 0 8px">404</h1><p>Page not found · Page introuvable · Сторінку не знайдено · Страница не найдена</p><p>${rootLinks.replace(/<a /g, '<a style="margin-right:16px" ')}</p></main></body></html>`);

// sitemap with language alternates
const today = new Date().toISOString().slice(0, 10);
const urls = allPages.flatMap(p => p.langs.map(l => `<url><loc>${SITE}${urlOf(p, l)}</loc><lastmod>${today}</lastmod>`
  + p.langs.map(a => `<xhtml:link rel="alternate" hreflang="${a}" href="${SITE}${urlOf(p, a)}"/>`).join('')
  + (p.kind === 'home' ? `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`
    : p.langs.includes('en') ? `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${urlOf(p, 'en')}"/>` : '')
  + `</url>`));
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} URLs`);
