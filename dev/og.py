#!/usr/bin/env python3
"""Render the 1200x630 link-preview images (static/assets/og/site-<lang>.png).
Run from the repo root: python3 dev/og.py"""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import shot
from playwright.sync_api import sync_playwright
home = open('src/pages/home/page.html', encoding='utf8').read()
art = re.search(r'<svg class="art".*?</svg>', home, re.S).group(0)
art = re.sub(r'\sdata-i-attr="[^"]*"', '', art).replace('class="art"', 'class="art" width="560" height="400"')
T = {
 'ru': ('Листы и карточки для печати, которые вы делаете сами', 'Прописи · Визуальные расписания · По слогам · Диктант'),
 'uk': ('Аркуші й картки для друку, які ви робите самі', 'Прописи · Візуальні розклади · По складах · Диктант'),
 'en': ('Printable sheets and cards you make yourself', 'Name tracing · Visual schedules · Syllables · Spelling'),
 'fr': ('Des fiches et des cartes à imprimer, faites par vous', 'Écriture · Horaires visuels · Syllabes · Dictée'),
}
logo = '<svg viewBox="0 0 32 32" width="56" height="56"><rect width="32" height="32" rx="7" fill="#f5f1e4"/><path d="M7 22c3-9 6-12 8-12s1 6-1 8 5-7 7-7-1 7 1 7 3-2 4-3" fill="none" stroke="#2b6a54" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
os.makedirs('static/assets/og', exist_ok=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for lang, (h, sub) in T.items():
        html = f'''<!doctype html><html lang="{lang}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400..700" rel="stylesheet">
<style>body{{margin:0;width:1200px;height:630px;background:#2b6a54;color:#f5f1e4;font-family:"Golos Text";display:grid;grid-template-columns:560px 1fr;align-items:center;gap:20px;padding:0 56px 0 72px;box-sizing:border-box;overflow:hidden}}
.b{{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:650;margin-bottom:34px}}
h1{{font-size:56px;line-height:1.06;letter-spacing:-.02em;margin:0 0 26px;font-weight:650}}
p{{margin:0;font-size:24px;color:#c3d8cc}} .art{{display:block}}</style></head>
<body><div><div class="b">{logo}<span>almerico.org</span></div><h1>{h}</h1><p>{sub}</p></div>{art}</body></html>'''
        open('/tmp/og.html', 'w', encoding='utf8').write(html)
        ctx = b.new_context(viewport={'width': 1200, 'height': 630})
        def route(r, _q=None):
            if r.request.url == 'http://site.local/og.html':
                return r.fulfill(body=html, content_type='text/html; charset=utf-8')
            return shot.route(r)
        ctx.route('**/*', route)
        pg = ctx.new_page(); pg.goto('http://site.local/og.html'); pg.wait_for_timeout(600)
        pg.screenshot(path=f'static/assets/og/site-{lang}.png'); ctx.close()
        print('wrote', f'static/assets/og/site-{lang}.png')
    b.close()
