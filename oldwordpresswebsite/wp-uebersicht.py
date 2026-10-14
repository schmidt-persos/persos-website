"""Baut UEBERSICHT.html (Galerie, hell/dunkel, Handy) und PDF-QUELLE.html (je Seite Titel + Bild) aus verzeichnis.json."""
import json, sys, html, os
ordner = sys.argv[1]
eintraege = json.load(open(os.path.join(ordner, 'verzeichnis.json')))

def gruppe(e):
    p = e['adresse'].split('persos-personal.de', 1)[1]
    if p in ('/', ''): return '1 Startseite'
    if p.startswith('/jobs/'): return '2 Stellen'
    if p in ('/2017/10/08/', '/author/benjamin-haas/', '/category/uncategorized/', '/hello-world/', '/sitemap.html'): return '5 WordPress-Reste'
    if p in ('/impressum/', '/datenschutzerklaerung/', '/haftungsausschluss/'): return '4 Rechtliches'
    return '3 Weitere Seiten'

def datum(t): return f"{t[6:8]}.{t[4:6]}.{t[:4]}"
eintraege.sort(key=lambda e: (gruppe(e), e['adresse']))
esc = lambda s: html.escape(s or '')

karten, gruppen_alt = [], None
for e in eintraege:
    g = gruppe(e)
    if g != gruppen_alt:
        karten.append(f'<h2>{esc(g[2:])}</h2>'); gruppen_alt = g
    pfad = e['adresse'].split('persos-personal.de', 1)[1]
    karten.append(f'''<a class="karte" href="bilder/{e['name']}.jpg"><img loading="lazy" src="bilder/{e['name']}.jpg" alt="Alte Seite {esc(pfad)}">
<span class="t">{esc(e['titel'] or pfad)}</span><span class="m">{esc(pfad)} · Archiv {datum(e['aufnahme'])}</span></a>''')

seite = f'''<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Alte WordPress-Seite</title><style>
:root{{--bg:#f8fafc;--karte:#fff;--text:#0f172a;--leise:#475569;--rand:#e2e8f0}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#0b1220;--karte:#111a2e;--text:#e2e8f0;--leise:#94a3b8;--rand:#1e293b}}}}
:root[data-theme="dark"]{{--bg:#0b1220;--karte:#111a2e;--text:#e2e8f0;--leise:#94a3b8;--rand:#1e293b}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--text);font:16px/1.5 -apple-system,"Segoe UI",Helvetica,sans-serif}}
main{{max-width:1200px;margin:0 auto;padding:28px 16px 64px}}h1{{font-size:26px;margin:0 0 6px}}.unter{{color:var(--leise);margin:0 0 8px}}
h2{{grid-column:1/-1;font-size:18px;margin:22px 0 2px}}.raster{{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}}
.karte{{display:flex;flex-direction:column;background:var(--karte);border:1px solid var(--rand);border-radius:12px;overflow:hidden;text-decoration:none;color:inherit}}
.karte img{{width:100%;height:240px;object-fit:cover;object-position:top;border-bottom:1px solid var(--rand);background:#fff}}
.t{{font-weight:600;font-size:14px;padding:10px 12px 2px}}.m{{color:var(--leise);font-size:12px;padding:0 12px 12px;overflow-wrap:anywhere}}
</style></head><body><main><h1>Alte Persos-Seite (WordPress)</h1>
<p class="unter">{len(eintraege)} Seiten aus dem Internet-Archiv, je die letzte Aufnahme vor dem Umzug (bis 22.04.2026). Gesichert am 14.10.2026. Klick auf ein Bild zeigt die ganze Seite.</p>
<p class="unter">Hinweis: Bei Aufnahmen von 2021 hat das Archiv das Seitendesign nicht gespeichert. Dort ist der Inhalt vollständig, aber ohne Gestaltung.</p>
<div class="raster">{''.join(karten)}</div></main></body></html>'''
open(os.path.join(ordner, 'UEBERSICHT.html'), 'w').write(seite)

pdf = ['<!doctype html><html lang="de"><head><meta charset="utf-8"><style>body{margin:0;font:12px Helvetica,sans-serif}'
       '.s{page-break-before:always;padding:8px 0}.s:first-child{page-break-before:auto}h3{margin:0 0 6px;font-size:13px}img{width:100%;display:block}</style></head><body>']
for e in eintraege:
    pfad = e['adresse'].split('persos-personal.de', 1)[1]
    pdf.append(f'<div class="s"><h3>{esc(e["titel"] or pfad)} — {esc(pfad)} · Archiv {datum(e["aufnahme"])}</h3><img src="bilder/{e["name"]}.jpg"></div>')
pdf.append('</body></html>')
open(os.path.join(ordner, 'PDF-QUELLE.html'), 'w').write(''.join(pdf))
print('ok', len(eintraege))
