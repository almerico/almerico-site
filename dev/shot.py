#!/usr/bin/env python3
"""Preview built pages of almerico.org in headless Chromium, offline.

Serves ./public at http://site.local/, and answers the few outside requests the
pages make from local copies, because this sandbox cannot reach them:
  fonts.googleapis.com / fonts.gstatic.com -> @fontsource packages (see FONTS below)
  cdnjs jspdf                              -> local jspdf build
  static.arasaac.org pictograms            -> a grey placeholder card with the id
  api.arasaac.org                          -> [] (empty search result)

Usage (run from the repo root, after `node build.mjs`):
  python3 dev/shot.py /ru/propisi/ --out /tmp/x.png [--w 1280] [--h 900] [--full]
                      [--eval "js expression"] [--click "#selector"] [--wait 800]
  Prints the page title, console errors and the --eval result.
Env: SITE_ROOT (default ./public; use the same dir you passed to the build as OUT), FONTS dir containing node_modules/@fontsource (default: the session scratchpad).
"""
import argparse, os, re, sys, json, mimetypes
from urllib.parse import urlparse, parse_qs, unquote
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.environ.get('SITE_ROOT') or os.path.join(os.path.dirname(__file__), '..', 'public'))
FONTS = os.environ.get('FONTS', '/tmp/claude-0/-home-claude/56092ba8-795a-5856-845e-a88a8351edaa/scratchpad/fonts')
FS = os.path.join(FONTS, 'node_modules', '@fontsource')
JSPDF = os.path.join(FONTS, 'node_modules', 'jspdf', 'dist', 'jspdf.umd.min.js')
RANGES = {
    'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
    'latin-ext': 'U+0100-024F,U+0259,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF',
    'cyrillic': 'U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
    'cyrillic-ext': 'U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F',
}

def font_css(url):
    q = parse_qs(urlparse(url).query)
    css = []
    for fam in q.get('family', []):
        name = unquote(fam.split(':')[0]).replace('+', ' ')
        d = os.path.join(FS, name.lower().replace(' ', '-'), 'files')
        if not os.path.isdir(d):
            print(f'[shot] no local font for "{name}" (npm i @fontsource/{name.lower().replace(" ", "-")} in {FONTS})', file=sys.stderr)
            continue
        for fn in sorted(os.listdir(d)):
            m = re.match(r'.+-(latin-ext|latin|cyrillic-ext|cyrillic)-(\d+)-(normal|italic)\.woff2$', fn)
            if m:
                css.append(f"@font-face{{font-family:'{name}';font-style:{m.group(3)};font-weight:{m.group(2)};font-display:swap;"
                           f"src:url(http://fonts.local/{name.lower().replace(' ', '-')}/{fn}) format('woff2');unicode-range:{RANGES[m.group(1)]}}}")
    return '\n'.join(css)

def placeholder(id_):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><rect width="500" height="500" fill="#e9eef2"/>'
            f'<circle cx="250" cy="200" r="90" fill="#9fb3c4"/><rect x="120" y="320" width="260" height="90" rx="20" fill="#9fb3c4"/>'
            f'<text x="250" y="470" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#456">{id_}</text></svg>')

def route(r, _req=None):
    u = r.request.url
    p = urlparse(u)
    if p.netloc == 'site.local':
        path = unquote(p.path)
        f = os.path.join(ROOT, path.lstrip('/'))
        if os.path.isdir(f): f = os.path.join(f, 'index.html')
        if not os.path.isfile(f):
            return r.fulfill(status=404, body='not found ' + path)
        ct = mimetypes.guess_type(f)[0] or 'application/octet-stream'
        if f.endswith('.html'): ct = 'text/html; charset=utf-8'
        return r.fulfill(path=f, content_type=ct)
    if p.netloc == 'fonts.googleapis.com':
        return r.fulfill(body=font_css(u), content_type='text/css')
    if p.netloc == 'fonts.local':
        d, fn = p.path.strip('/').split('/', 1)
        return r.fulfill(path=os.path.join(FS, d, 'files', fn), content_type='font/woff2')
    if 'cdnjs.cloudflare.com' in p.netloc and 'jspdf' in p.path:
        return r.fulfill(path=JSPDF, content_type='application/javascript')
    if p.netloc == 'static.arasaac.org':
        m = re.search(r'/(\d+)_', p.path)
        return r.fulfill(body=placeholder(m.group(1) if m else '?'), content_type='image/svg+xml', headers={'Access-Control-Allow-Origin': '*'})
    if p.netloc == 'api.arasaac.org':
        return r.fulfill(status=404, body='[]', content_type='application/json', headers={'Access-Control-Allow-Origin': '*'})
    return r.abort()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('path')
    ap.add_argument('--out')
    ap.add_argument('--w', type=int, default=1280)
    ap.add_argument('--h', type=int, default=900)
    ap.add_argument('--full', action='store_true')
    ap.add_argument('--eval')
    ap.add_argument('--click', action='append', default=[])
    ap.add_argument('--wait', type=int, default=800)
    ap.add_argument('--print-pdf', help='also save a print-media PDF here')
    a = ap.parse_args()
    exe = '/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=exe) if exe else pw.chromium.launch()
        ctx = b.new_context(viewport={'width': a.w, 'height': a.h}, timezone_id='America/Toronto', accept_downloads=True, device_scale_factor=1)
        ctx.route('**/*', route)
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
        pg.on('console', lambda m: m.type == 'error' and errs.append('console: ' + m.text))
        pg.goto('http://site.local' + a.path, wait_until='load')
        pg.wait_for_timeout(a.wait)
        for sel in a.click:
            pg.click(sel); pg.wait_for_timeout(a.wait)
        print('title:', pg.title())
        print('scrollWidth:', pg.evaluate('document.documentElement.scrollWidth'), 'viewport:', a.w)
        if a.eval:
            print('eval:', json.dumps(pg.evaluate(a.eval), ensure_ascii=False)[:4000])
        if a.out:
            pg.screenshot(path=a.out, full_page=a.full)
            print('screenshot:', a.out)
        if a.print_pdf:
            pg.emulate_media(media='print'); pg.pdf(path=a.print_pdf, prefer_css_page_size=True); print('pdf:', a.print_pdf)
        print('errors:', errs if errs else 'none')
        b.close()

if __name__ == '__main__':
    main()
