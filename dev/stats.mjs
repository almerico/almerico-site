// Weekly visit and search statistics for almerico.org.
// Runs in GitHub Actions (.github/workflows/stats.yml) with a short-lived Google access token.
// Sources: Firebase Hosting request logs in Cloud Logging, and the Search Console API.
// Output: aggregate numbers only. IP addresses and user agents are used for counting and never written out.
//
// Env: ACCESS_TOKEN (required), OUT_DIR (default ./stats-out), DAYS (default 7), PROJECT, GSC_SITE.

import { createHash, randomBytes } from 'node:crypto';
import { readFileSync, readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const TOKEN = process.env.ACCESS_TOKEN;
const PROJECT = process.env.PROJECT || 'almerico';
const GSC_SITE = process.env.GSC_SITE || 'sc-domain:almerico.org';
const DAYS = Number(process.env.DAYS || 7);
const OUT_DIR = process.env.OUT_DIR || 'stats-out';
const TZ = 'America/Toronto';
const SITE_HOSTS = new Set(['almerico.org', 'www.almerico.org', 'almerico.web.app', 'almerico.firebaseapp.com']);
if (!TOKEN) { console.error('ACCESS_TOKEN is not set'); process.exit(1); }

const now = new Date();
const since = new Date(now.getTime() - DAYS * 864e5);
const salt = randomBytes(16); // fresh per run: visitor keys can't be linked across weeks

// ---------- page map from the site's own metadata ----------
const pageMap = new Map(); // "/en/token-board/" -> { tool, lang }
for (const id of readdirSync('src/pages')) {
  const f = join('src/pages', id, 'meta.json');
  if (!existsSync(f)) continue;
  const m = JSON.parse(readFileSync(f, 'utf8'));
  for (const [lang, slug] of Object.entries(m.slug || {})) {
    pageMap.set(`/${lang}/${slug ? slug + '/' : ''}`, { tool: id, lang });
  }
  for (const v of m.variants || []) {
    for (const [lang, slug] of Object.entries(v.slug || {})) {
      pageMap.set(`/${lang}/${slug}/`, { tool: `${id}:${v.id}`, lang });
    }
  }
}

// ---------- Cloud Logging ----------
async function api(url, body) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`${r.status} ${url}: ${text.slice(0, 400)}`);
  return JSON.parse(text || '{}');
}

async function readLogs() {
  const entries = [];
  let pageToken;
  for (let i = 0; i < 300; i++) {
    const res = await api('https://logging.googleapis.com/v2/entries:list', {
      resourceNames: [`projects/${PROJECT}`],
      filter: `logName:"firebasehosting" AND timestamp>="${since.toISOString()}"`,
      orderBy: 'timestamp asc',
      pageSize: 1000,
      pageToken,
    });
    for (const e of res.entries || []) entries.push(e);
    pageToken = res.nextPageToken;
    if (!pageToken) break;
    await new Promise((ok) => setTimeout(ok, 1100)); // stay under the read quota
  }
  return entries;
}

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|whatsapp|telegram|discord|skype|google-|googleother|feedfetcher|headless|lighthouse|pagespeed|python|curl|wget|httpclient|okhttp|axios|node-fetch|go-http|java\/|libwww|scrapy|monitor|uptime|check|scan|ahrefs|semrush|mj12|dotbot|petal|bytespider|gptbot|claude|anthropic|perplexity|ccbot|amazonbot|applebot|yandex|baidu|duckduckbot|bingpreview|meta-externalagent/i;

function isPage(path) {
  if (path.startsWith('/assets/')) return false;
  const last = path.split('/').pop();
  return path.endsWith('/') || last.endsWith('.html') || !last.includes('.');
}

function dayKey(d) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

function summarizeLogs(entries) {
  // Pass 1: page hits per visitor key (IP + browser, salted, this run only).
  const hits = [];
  let botRequests = 0;
  for (const e of entries) {
    const h = e.httpRequest || {};
    const ua = h.userAgent || '';
    if (!ua || BOT.test(ua)) { botRequests++; continue; }
    const method = h.requestMethod || 'GET';
    const status = Number(h.status || 0);
    if (method !== 'GET' || !(status === 200 || status === 304)) continue;
    let url;
    try { url = new URL(h.requestUrl || '/', 'https://almerico.org'); } catch { continue; }
    const path = url.pathname;
    if (!isPage(path)) continue;
    let refHost = '';
    if (h.referer) {
      try {
        const host = new URL(h.referer).hostname.replace(/^www\./, '');
        if (!SITE_HOSTS.has(host) && !SITE_HOSTS.has('www.' + host)) refHost = host;
      } catch { /* ignore malformed referrers */ }
    }
    hits.push({
      key: createHash('sha256').update(salt).update(h.remoteIp || '').update('\n').update(ua).digest('hex'),
      day: dayKey(new Date(e.timestamp || e.receiveTimestamp || now)),
      path,
      info: pageMap.get(path) || (path === '/' ? { tool: 'root', lang: '' } : { tool: 'other', lang: path.split('/')[1] || '' }),
      mobile: /Mobi|Android|iPhone|iPad|iPod/i.test(ua),
      refHost,
    });
  }
  // A person who opens the site lands on "/" and is sent on to a language page.
  // Keys that only ever fetch "/" are almost always scanners and link checkers.
  const humans = new Set(hits.filter((x) => x.path !== '/').map((x) => x.key));
  const rootOnly = new Set(hits.filter((x) => !humans.has(x.key)).map((x) => x.key));

  const out = {
    requests: entries.length, botRequests, rootOnlyVisitors: rootOnly.size,
    pageviews: 0, visitors: humans.size, days: {}, pages: {}, tools: {}, langs: {}, referrers: {}, devices: {},
  };
  const sets = { day: {}, tool: {}, lang: {}, ref: {}, device: { mobile: new Set(), desktop: new Set() } };
  const add = (map, k, v) => { (map[k] ||= new Set()).add(v); };
  for (const x of hits) {
    if (!humans.has(x.key)) continue;
    if (x.refHost) add(sets.ref, x.refHost, x.key);
    if (x.path === '/') continue; // the redirect itself is not a page view
    out.pageviews++;
    (out.days[x.day] ||= { pageviews: 0, visitors: 0 }).pageviews++;
    add(sets.day, x.day, x.key);
    out.pages[x.path] = (out.pages[x.path] || 0) + 1;
    add(sets.tool, x.info.tool, x.key);
    if (x.info.lang) add(sets.lang, x.info.lang, x.key);
    sets.device[x.mobile ? 'mobile' : 'desktop'].add(x.key);
  }
  for (const [d, st] of Object.entries(sets.day)) out.days[d].visitors = st.size;
  const sizes = (m) => Object.fromEntries(Object.entries(m).map(([k, st]) => [k, st.size]).sort((a, b) => b[1] - a[1]));
  out.tools = sizes(sets.tool);
  out.langs = sizes(sets.lang);
  out.referrers = sizes(sets.ref);
  out.devices = { mobile: sets.device.mobile.size, desktop: sets.device.desktop.size };
  out.pages = Object.fromEntries(Object.entries(out.pages).sort((a, b) => b[1] - a[1]).slice(0, 25));
  out.days = Object.fromEntries(Object.entries(out.days).sort());
  return out;
}

// ---------- Search Console ----------
const ymd = (d) => d.toISOString().slice(0, 10);
async function searchConsole() {
  const end = new Date(now.getTime() - 864e5);
  const start = new Date(end.getTime() - (DAYS - 1) * 864e5);
  const url = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/searchAnalytics/query`;
  const q = (extra) => api(url, { startDate: ymd(start), endDate: ymd(end), dataState: 'all', ...extra });
  const [total, queries, pages, countries] = await Promise.all([
    q({}),
    q({ dimensions: ['query'], rowLimit: 25 }),
    q({ dimensions: ['page'], rowLimit: 25 }),
    q({ dimensions: ['country'], rowLimit: 15 }),
  ]);
  const t = (total.rows || [])[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const rows = (r) => (r.rows || []).map((x) => ({ key: x.keys[0], clicks: x.clicks, impressions: x.impressions, position: Math.round(x.position * 10) / 10 }));
  return {
    from: ymd(start), to: ymd(end),
    clicks: t.clicks, impressions: t.impressions, position: Math.round((t.position || 0) * 10) / 10,
    queries: rows(queries), pages: rows(pages), countries: rows(countries),
  };
}

// ---------- run ----------
const result = { generated: now.toISOString(), window: { from: since.toISOString(), to: now.toISOString(), days: DAYS } };
try { result.visits = summarizeLogs(await readLogs()); } catch (e) { result.visitsError = String(e.message || e); }
try { result.search = await searchConsole(); } catch (e) { result.searchError = String(e.message || e); }

const v = result.visits, s = result.search;
const top = (o, n = 8) => Object.entries(o || {}).slice(0, n).map(([k, x]) => `${k} ${x}`).join(', ') || '—';
const md = [
  `# almerico.org — ${dayKey(since)} … ${dayKey(now)}`,
  '',
  v ? `Visitors: **${v.visitors}**, page views: ${v.pageviews}. Skipped: ${v.botRequests} bot requests and ${v.rootOnlyVisitors} visitors who only fetched the bare address (scanners).` : `Visits: error — ${result.visitsError}`,
  v ? `By day: ${Object.entries(v.days).map(([d, x]) => `${d.slice(5)} ${x.visitors}`).join(', ') || '—'}` : '',
  v ? `Tools (visitors): ${top(v.tools, 12)}` : '',
  v ? `Languages: ${top(v.langs)} · Devices: mobile ${v.devices.mobile}, desktop ${v.devices.desktop}` : '',
  v ? `Came from: ${top(v.referrers, 10)}` : '',
  '',
  s ? `Google search ${s.from} … ${s.to}: ${s.clicks} clicks, ${s.impressions} impressions, average position ${s.position}.` : `Search: error — ${result.searchError}`,
  s && s.queries.length ? `Queries: ${s.queries.slice(0, 10).map((q) => `“${q.key}” ${q.impressions}/${q.clicks}`).join(', ')}` : '',
  s && s.countries.length ? `Countries (impressions): ${s.countries.slice(0, 8).map((c) => `${c.key} ${c.impressions}`).join(', ')}` : '',
  '',
  'Visitors are counted by IP address + browser within this week only and include the site owner’s own visits.',
].filter((x) => x !== '').join('\n');

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, `${dayKey(now)}.json`), JSON.stringify(result, null, 2) + '\n');
writeFileSync(join(OUT_DIR, 'latest.json'), JSON.stringify(result, null, 2) + '\n');
writeFileSync(join(OUT_DIR, 'latest.md'), md + '\n');
console.log(md);
if (process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY, md + '\n');
if (result.visitsError && result.searchError) process.exit(1);
