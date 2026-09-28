#!/usr/bin/env python3
"""
Erzeugt src/content/blog/pflegereform-pflegekraefte.md aus der Owner-Copy docs/ratgeber/03_Seiten_Copy.md.

Warum ein Skript: Der Wortlaut der Copy ist gesperrt. Das Skript uebernimmt ihn unveraendert, setzt nur Markup
(Anker, Quellenverweise, Karten, FAQ) und prueft am Ende gegen: JEDER Satz der Copy steht im Artikel, ausser er
ist in AENDERUNGEN ausdruecklich ersetzt. Freigegebene Aenderungen (docs/ratgeber/FREIGABE-2026-09-28-copy.html)
werden nur in AENDERUNGEN eingetragen, nie direkt in die Markdown-Datei.

Aufruf: python3 docs/ratgeber/copy-zu-artikel.py   (Exit 1, wenn ein Copy-Satz fehlt)
"""
import json, os, re, sys

HIER = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HIER, '..', '..'))
COPY = open(os.path.join(HIER, '03_Seiten_Copy.md'), encoding='utf-8').read()
ZIEL = os.path.join(REPO, 'src/content/blog/pflegereform-pflegekraefte.md')

# ── Freigegebene Aenderungen (leer = Wortlaut der Copy) ─────────────────────────────────────────────────
# Schluessel: exakter Satz/Absatz der Copy -> Ersatz. Wird erst nach Owner-Freigabe gefuellt.
AENDERUNGEN: dict[str, str] = {}

# ── Quellenregister (Dossier "Quellen & Pruefgrenzen", Kuerzel unveraendert) ─────────────────────────────
QUELLEN = [
    ('Q01', 'Deutschlandfunk: Linnemann antwortet auf SPD-Kritik', 'https://www.deutschlandfunk.de/linnemann-antwortet-auf-spd-kritik-finanzfragen-im-mittelpunkt-120.html', 'Stand 28.09.2026'),
    ('Q02', 'Deutscher Bundestag: Linnemann erläutert seine Vorhabenplanung', 'https://www.bundestag.de/presse/hib/kurzmeldungen-1217130', 'Stand 23.09.2026'),
    ('Q03', 'BMG: Fragen und Antworten zum Referentenentwurf des PNOG', 'https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/guv-21-lp/pnog', 'Abruf 28.09.2026, Entwurfsstand beachten'),
    ('Q04', 'BMG: Referentenentwurf Pflegeneuordnungsgesetz (PNOG)', 'https://www.bundesgesundheitsministerium.de/fileadmin/Dateien/3_Downloads/Gesetze_und_Verordnungen/GuV/P/RefE-Pflegeneuordnungsgesetz_PNOG.pdf', 'Entwurfsfassung vom 05.06.2026, gedruckte Seite 48 (§ 72 Abs. 3g) und Begründung'),
    ('Q05', 'Gesetze im Internet: § 72 SGB XI', 'https://www.gesetze-im-internet.de/sgb_11/__72.html', 'geltende Fassung, Abruf 28.09.2026'),
    ('Q06', 'Gesetze im Internet: § 611a BGB', 'https://www.gesetze-im-internet.de/bgb/__611a.html', 'geltende Fassung, Abruf 28.09.2026'),
    ('Q07', 'Gesetze im Internet: Tarifvertragsgesetz', 'https://www.gesetze-im-internet.de/tvg/BJNR700550949.html', 'geltende Fassung, Abruf 28.09.2026'),
    ('Q08', 'BMAS: Siebte Pflegearbeitsbedingungenverordnung', 'https://www.bmas.de/DE/Service/Gesetze-und-Gesetzesvorhaben/siebte-verordnung-zwingende-arbeitsbedingungen-pflegebranche.html', 'in Kraft seit 01.07.2026'),
    ('Q09', 'Gesetze im Internet: § 2 der 7. PflegeArbbV', 'https://www.gesetze-im-internet.de/pflegearbbv_7/__2.html', 'Abruf 28.09.2026'),
    ('Q10', 'Gesetze im Internet: 7. PflegeArbbV', 'https://www.gesetze-im-internet.de/pflegearbbv_7/BJNR03A0A0026.html', 'insbesondere § 1, Abruf 28.09.2026'),
    ('Q11', 'Gesetze im Internet: § 3b EStG', 'https://www.gesetze-im-internet.de/estg/__3b.html', 'Abruf 28.09.2026'),
    ('Q12', 'DBfK: Strukturkommission Pflege – Erst prüfen, dann Strukturen verändern', 'https://dbfk.de/de/newsroom/pressemitteilungen/meldungen/2026/20260917-PM-Strukturkommission-Pflege-PNOG.php', 'Pressemitteilung 17.09.2026'),
    ('Q21', 'AOK: Gesetz zur Neuordnung der Pflegeversicherung', 'https://www.aok.de/pp/gesetz/pnog/', 'Chronologie, Stand 09.09.2026'),
]
QIDS = {q[0] for q in QUELLEN}

# ── Hilfen ───────────────────────────────────────────────────────────────────────────────────────────
def abschnitt(nr):
    m = re.search(rf'^## S{nr:02d} · .*?$(.*?)(?=^## S\d\d · |^## Zusätzliche Mikrocopy|\Z)', COPY, re.S | re.M)
    return m.group(1).strip().strip('-').strip()

def feld(text, name):
    m = re.search(rf'^\*\*{re.escape(name)}:\*\*\s*(.+)$', text, re.M)
    return m.group(1).strip() if m else None

def verweise(t):
    """[Q03, Q06] -> <sup>-Links; [Q05–Q07] -> Bereich; R-Kuerzel (interne Repo-Belege) entfallen im sichtbaren Text."""
    def ersetz(m):
        ids = []
        for teil in re.split(r'[;,]\s*', m.group(1)):
            b = re.match(r'Q(\d\d)[–-]Q(\d\d)', teil)
            if b:
                ids += [f'Q{i:02d}' for i in range(int(b.group(1)), int(b.group(2)) + 1)]
            elif teil.startswith('Q'):
                ids.append(teil)
        ids = [i for i in ids if i in QIDS]
        if not ids:
            return ''
        return '<sup class="pe-q">' + ' '.join(f'<a href="#q-{i}">{i}</a>' for i in ids) + '</sup>'
    t = re.sub(r'\s?\[((?:[QR]\d\d(?:[–-][QR]\d\d)?[;,]?\s*)+)\]', ersetz, t)
    return t

def satz(t):
    t = AENDERUNGEN.get(t, t)
    return verweise(t)

def absaetze(text):
    """Fliesstext-Absaetze eines Abschnitts (ohne Ueberschriften, Tabellen, Feld-Zeilen)."""
    out = []
    for block in re.split(r'\n\s*\n', text):
        b = block.strip()
        if not b or b.startswith('#') or b.startswith('|') or re.match(r'^\*\*[^*]+:\*\*', b):
            continue
        out.append(b)
    return out

def tabelle(text, nth=0):
    bl = [b.strip() for b in re.split(r'\n\s*\n', text) if b.strip().startswith('|')]
    return verweise(bl[nth])

def h3_bloecke(text):
    return re.findall(r'^### (.+?)\n\n(.+?)(?=\n\n### |\n\n\*\*|\Z)', text, re.S | re.M)

# ── Meta ─────────────────────────────────────────────────────────────────────────────────────────────
meta = COPY[:COPY.find('## S01')]
s01, s02, s03, s04, s05, s06 = (abschnitt(i) for i in range(1, 7))
s07, s08, s09, s10, s11, s12 = (abschnitt(i) for i in range(7, 13))
H1 = re.search(r'^# (.+)$', s01, re.M).group(1)
LEAD = absaetze(s01)[0]

# ── Koerper ──────────────────────────────────────────────────────────────────────────────────────────
K = []
add = K.append

# S02 Das Wichtigste + Status
p02 = absaetze(s02)
add('<div class="pe-status">\n')
add(f'<h2 id="wichtig">Das Wichtigste für dich</h2>\n')
add(f'<p class="pe-antwort">{satz(p02[0])}</p>\n')
status = feld(s02, 'Status')
add(f'<p class="pe-status__zeile"><strong class="pe-label pe-label--entwurf">Status: Entwurf, noch nicht beschlossen.</strong> {satz(status)}</p>\n')
add('<nav class="pe-inhalt" aria-label="In diesem Artikel"><strong>In diesem Artikel:</strong> '
    + ' · '.join(f'<a href="#{a}">{t}</a>' for t, a in [
        ('Aktueller Streit', 'streit'), ('Tarifregeln', 'tarifregeln'), ('Dein Gehalt', 'gehalt'),
        ('Arbeitsalltag', 'arbeitsalltag'), ('Angebotscheck', 'angebotscheck'), ('PERSOS', 'persos'),
        ('Häufige Fragen', 'fragen'), ('Quellen', 'quellen')]) + '</nav>\n')
add('</div>\n')

# S03
h2 = re.search(r'^## (.+)$', s03, re.M).group(1)
add(f'<h2 id="streit">{h2}</h2>\n')
for p in absaetze(s03): add(satz(p) + '\n')

# S04 (Buehne: Platzhalter; Absaetze bleiben normaler, sichtbarer Text)
h2 = re.search(r'^## (.+)$', s04, re.M).group(1)
add(f'<h2 id="tarifregeln">{h2}</h2>\n')
add('<div class="pe-buehnen-abschnitt">\n<div data-modul="geldweg" hidden></div>\n')
teile = re.split(r'^### (.+)$', s04, flags=re.M)
for p in absaetze(teile[0]): add(satz(p) + '\n')
if len(teile) > 1:
    add(f'### {teile[1]}\n')
    for p in absaetze(teile[2]): add(satz(p) + '\n')
merk = feld(s04, 'Merksatz')
add(f'<p class="pe-merksatz"><strong>Merksatz:</strong> {satz(merk)}</p>\n')
add('</div>\n')

# S05
h2 = re.search(r'^## (.+)$', s05, re.M).group(1)
add(f'<h2 id="gehalt">{h2}</h2>\n')
teile = re.split(r'^### (.+)$', s05, flags=re.M)
# Bloecke in der Reihenfolge der Copy: Absatz, Tabelle, Absatz
for blk in [x.strip() for x in re.split(r'\n\s*\n', teile[0]) if x.strip()]:
    if blk.startswith('## '):
        continue
    if blk.startswith('|'):
        add('<div class="pe-tabelle" role="region" aria-label="Begriffe im Vergleich" tabindex="0">\n\n' + verweise(blk) + '\n\n</div>\n')
    else:
        add(satz(blk) + '\n')
add(f'### {teile[1]}\n')
bl = [b.strip() for b in re.split(r'\n\s*\n', teile[2]) if b.strip()]
for b in bl:
    if b.startswith('|'):
        add('<div class="pe-tabelle" role="region" aria-label="Pflegemindestlohn je Qualifikation" tabindex="0">\n\n' + verweise(b) + '\n\n</div>\n')
    elif b.startswith('**Wichtig:**'):
        add(f'<p class="pe-wichtig">{satz(b)}</p>\n')
    else:
        add(satz(b) + '\n')
add('<div data-modul="stundenlohn" hidden></div>\n')

# S06
h2 = re.search(r'^## (.+)$', s06, re.M).group(1)
add(f'<h2 id="arbeitsalltag">{h2}</h2>\n')
p06 = absaetze(s06)
add(satz(p06[0]) + '\n')
add(f'<div class="pe-hinweis">\n\n{satz(p06[1])}\n\n</div>\n')
for p in p06[2:]: add(satz(p) + '\n')

# S07 Angebotscheck
h2 = re.search(r'^## (.+)$', s07, re.M).group(1)
add(f'<h2 id="angebotscheck">{h2}</h2>\n')
add(satz(absaetze(s07.split('### ')[0])[0]) + '\n')
add('<div class="pe-check" data-check>\n')
for titel, text in h3_bloecke(s07):
    add(f'### {titel}\n')
    add(satz(text.strip()) + '\n')
add('</div>\n<div data-modul="zettel" hidden></div>\n')
massstab = feld(s07, 'Dein Vergleichsmaßstab')
add(f'<p class="pe-massstab"><strong>Dein Vergleichsmaßstab:</strong> {satz(massstab)}</p>\n')
add(f'<p class="pe-weich"><a href="/pflegekraefte/" data-cta="checklist">{feld(s07, "Dezenter Link")} →</a></p>\n')

# S08 PERSOS-Angebot (klar gekennzeichnet)
add('<div class="pe-angebot">\n')
add(f'<p class="pe-eyebrow">{feld(s08, "Eyebrow")}</p>\n')
h2 = re.search(r'^## (.+)$', s08, re.M).group(1)
add(f'<h2 id="persos">{h2}</h2>\n')
add(satz(absaetze(s08.split('### ')[0])[0]) + '\n')
add('<div class="pe-karten">\n')
for titel, text in h3_bloecke(s08):
    add(f'<div class="pe-karte">\n\n### {titel}\n\n{satz(text.strip())}\n\n</div>\n')
add('</div>\n<div data-modul="zettel-angebot" hidden></div>\n')
hv = feld(s08, 'Hinweis zur Vergütung')
add(f'<p class="pe-verguetung" aria-label="Erläuterung der Vergütungsbestandteile"><strong>Hinweis zur Vergütung:</strong> {satz(hv)}</p>\n')
add(f'<p class="pe-cta"><a class="pe-knopf" href="#bewerbung" data-cta="persos">{feld(s08, "CTA")}</a></p>\n')
add('</div>\n')

# S09 FAQ als native Disclosure, Frage als H3 in <summary>
h2 = re.search(r'^## (.+)$', s09, re.M).group(1)
add(f'<h2 id="fragen">{h2}</h2>\n')
for i, (frage, antwort) in enumerate(h3_bloecke(s09)):
    offen = ' open' if i == 0 else ''
    add(f'<details class="pe-faq"{offen}>\n<summary><h3>{frage}</h3></summary>\n\n{satz(antwort.strip())}\n\n</details>\n')

# S10 Quellen
h2 = re.search(r'^## (.+)$', s10, re.M).group(1)
add(f'<h2 id="quellen">{h2}</h2>\n')
add(satz(absaetze(s10)[0]) + '\n')
wq = re.search(r'\*\*Wichtige Quellen:\*\*\n\n((?:- .+\n?)+)', s10).group(1)
add('**Wichtige Quellen:**\n\n' + '\n'.join(satz(l) for l in wq.strip().splitlines()) + '\n')
add('<ol class="pe-register" aria-label="Alle Quellen">\n' + '\n'.join(
    f'<li id="q-{q}"><span class="pe-register__id">{q}</span> <a href="{u}" rel="noopener" target="_blank">{t}</a><span class="pe-register__stand">{n}</span></li>'
    for q, t, u, n in QUELLEN) + '\n</ol>\n')
for name in ('Recherchehinweis', 'Herausgeber', 'Transparenzhinweis'):
    add(f'<p class="pe-klein"><strong>{name}:</strong> {satz(feld(s10, name))}</p>\n')
add(f'<p class="pe-klein"><a href="/kontakt/">{feld(s10, "Link")}</a></p>\n')

# S11 Naechste Seiten
h2 = re.search(r'^## (.+)$', s11, re.M).group(1)
add(f'<h2 id="weiter">{h2}</h2>\n')
add('<div class="pe-weiter">\n')
for (titel, text), ziel, link in zip(h3_bloecke(s11), ['/pflegekraefte/', '/ueber-uns/'],
                                     re.findall(r'^\*\*Link:\*\* (.+)$', s11, re.M)):
    text = re.split(r'\n\n\*\*', text)[0].strip()
    add(f'<div class="pe-weiter__karte">\n\n### {titel}\n\n{satz(text)}\n\n<a href="{ziel}">{link} →</a>\n\n</div>\n')
add('</div>\n')

# S12 Persoenlicher Abschluss (Formular setzt das Layout direkt darunter)
add('<div class="pe-abschluss">\n')
add(f'<p class="pe-eyebrow">{feld(s12, "Eyebrow")}</p>\n')
h2 = re.search(r'^## (.+)$', s12, re.M).group(1)
add(f'<h2 id="kontakt">{h2}</h2>\n')
add(satz(absaetze(s12)[0]) + '\n')
add(f'<p class="pe-kontaktkarte">{feld(s12, "Kontaktkarte")}</p>\n')
add(f'<p class="pe-mikro">{satz(feld(s12, "Mikrotext"))}</p>\n')
add('</div>\n')

body = '\n'.join(K)

# ── Frontmatter ──────────────────────────────────────────────────────────────────────────────────────
woerter = len(re.findall(r'\w+', re.sub(r'<[^>]+>', ' ', body)))
fm = {
    'title': H1,
    'seoTitle': feld(meta, 'SEO-Titel ohne automatisch ergänzte Marke'),
    'description': feld(meta, 'Meta-Description'),
    'ogTitle': feld(meta, 'OG-Titel'),
    'ogDescription': feld(meta, 'OG-Beschreibung'),
    'pubDate': '2026-09-28',
    'updatedDate': '2026-09-28',
    'heroImage': '../../assets/trust/persos-trust-team-desktop.webp',
    'heroAlt': 'Zwei Pflegekräfte in blauer Dienstkleidung besprechen etwas an einem Tablet im Stationsflur',
    'category': feld(meta, 'Kategorie'),
    'readingTime': f'{max(1, round(woerter / 200))} Min.',
    'keywords': ['Pflegereform 2026', 'PNOG Tariftreue', 'Tariftreue Pflege 2027', 'Pflegereform Gehalt Pflegekräfte', 'Pflegemindestlohn 2026'],
    'presentation': 'editorial',
    'intro': LEAD,
    'relatedSlugs': [],
    'sources': [{'id': q, 'title': t, 'url': u, 'note': n} for q, t, u, n in QUELLEN],
}
for k in ('title', 'seoTitle', 'description', 'ogTitle', 'ogDescription', 'intro'):
    fm[k] = AENDERUNGEN.get(fm[k], fm[k])
kopf = '---\n' + '\n'.join(f'{k}: {json.dumps(v, ensure_ascii=False)}' for k, v in fm.items()) + '\n---\n\n'
open(ZIEL, 'w', encoding='utf-8').write(kopf + body)

# ── Gegenprobe: jeder Copy-Satz steht im Artikel ────────────────────────────────────────────────────
def norm(t):
    t = re.sub(r'<[^>]+>', ' ', t)
    t = re.sub(r'\[[^\]]*\]', ' ', t)
    t = re.sub(r'\*\*|`', '', t)
    return re.sub(r'\s+', ' ', t).strip()

artikel = norm(kopf + body)
fehlt = []
for nr in range(1, 13):
    for p in absaetze(abschnitt(nr)):
        if p in AENDERUNGEN:
            continue
        for s in re.split(r'(?<=[.?!])\s+', norm(p)):
            if len(s) > 12 and s not in artikel:
                fehlt.append(f'S{nr:02d}: {s[:90]}')
# Doppelungen: kein Absatz darf zweimal im Artikel stehen
absatz_liste = [norm(x) for x in re.split(r'\n\s*\n', body) if len(norm(x)) > 40 and not x.lstrip().startswith(('<', '|', '#'))]
doppelt = sorted({x[:80] for x in absatz_liste if absatz_liste.count(x) > 1})
fehlt += [f'DOPPELT: {x}' for x in doppelt]
print(f'{ZIEL}\n  {woerter} Wörter im Artikeltext, {len(QUELLEN)} Quellen, {len(AENDERUNGEN)} freigegebene Änderungen')
if fehlt:
    print(f'  ROT: {len(fehlt)} Befunde (fehlende oder doppelte Copy-Sätze):'); [print('   -', f) for f in fehlt]; sys.exit(1)
print('  GRÜN: jeder Satz der Copy steht im Artikel.')
