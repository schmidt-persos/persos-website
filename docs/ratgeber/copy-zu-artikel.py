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
    # **fett** als <strong>: in HTML-Bausteinen wertet Markdown die Sternchen nicht aus (gesehen 28.09.2026: "**Wichtig:**")
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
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

# ── Icons: eine Quelle, src/components/pflegefachkraft/PfkIcon.astro ─────────────────────────────────────
_ICONQ = open(os.path.join(REPO, 'src/components/pflegefachkraft/PfkIcon.astro'), encoding='utf-8').read()
def icon(name, gross=False):
    m = re.search(r"\{name === '" + re.escape(name) + r"' && \(?(?:<>)?(.*?)(?:</>)?\)?\}\n", _ICONQ, re.S)
    if not m:
        raise SystemExit(f'Icon {name} fehlt in PfkIcon.astro')
    innen = re.sub(r'\s+', ' ', m.group(1)).strip()
    k = ' pe-icon-kachel--gross' if gross else ''
    return (f'<span class="pe-icon-kachel{k}" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">{innen}</svg></span>')

# ── Bilder: Herkunft aus src/data/bildherkunft.ts, KI-Hinweis automatisch ────────────────────────────────
_HERKUNFT = open(os.path.join(REPO, 'src/data/bildherkunft.ts'), encoding='utf-8').read()
def bild(datei, alt, klasse):
    schluessel = os.path.splitext(os.path.basename(datei))[0]
    zeile = re.search(r'"' + re.escape(schluessel) + r'":\s*(.+)', _HERKUNFT)
    if not zeile:
        raise SystemExit(f'Bild {schluessel} hat keinen Eintrag in bildherkunft.ts')
    ki = zeile.group(1).lstrip().startswith('ki(')
    hinweis = '\n<span class="ki-hinweis">KI-generiert</span>' if ki else ''
    return f'<figure class="pe-bild {klasse}">\n\n![{alt}](../../assets/{datei})\n{hinweis}\n</figure>\n'

def abschnitt_auf(sid, zusatz=''):
    return f'<section class="pe-abschnitt{zusatz}" data-abschnitt="{sid}">\n'
ZU = '</section>\n'

# ── Koerper ──────────────────────────────────────────────────────────────────────────────────────────
K = []
add = K.append

# S02 Das Wichtigste: edle Karte in heller Fassung (Status-Satz als normaler Absatz, Owner 28.09.2026)
p02 = absaetze(s02)
add(abschnitt_auf('S02', ' pe-fassung'))
add('<div class="pe-karte pe-karte--wichtig">\n')
add(f'<div class="pe-karte__kopf">{icon("doc-check")}<h2 id="wichtig">Das Wichtigste für dich</h2></div>\n')
add(f'<p class="pe-antwort">{satz(p02[0])}</p>\n')
add(f'<p class="pe-stand">{satz(feld(s02, "Status"))}</p>\n')
add('<nav class="pe-inhalt" aria-label="In diesem Artikel"><p class="pe-inhalt__titel">In diesem Artikel</p><ul>'
    + ''.join(f'<li><a href="#{a}"><span aria-hidden="true">→</span> {t}</a></li>' for t, a in [
        ('Aktueller Streit', 'streit'), ('Tarifregeln', 'tarifregeln'), ('Dein Gehalt', 'gehalt'),
        ('Arbeitsalltag', 'arbeitsalltag'), ('Angebotscheck', 'angebotscheck'), ('PERSOS', 'persos'),
        ('Häufige Fragen', 'fragen'), ('Quellen', 'quellen')]) + '</ul></nav>\n')
add('</div>\n' + ZU)

# S03 + Bildband (Stockfoto, kein KI)
h2 = re.search(r'^## (.+)$', s03, re.M).group(1)
add(abschnitt_auf('S03'))
add(f'<h2 id="streit">{h2}</h2>\n')
for p in absaetze(s03): add(satz(p) + '\n')
add(bild('jobs/pflegekraefte-outdoor.webp', 'Pflegekräfte in Dienstkleidung im Gespräch vor einem Klinikgebäude', 'pe-bild--band'))
add(ZU)

# S04 Tariffrage (Buehne: Platzhalter; Absaetze bleiben sichtbarer Text) + Merksatz als Navy-Kachel
h2 = re.search(r'^## (.+)$', s04, re.M).group(1)
add(abschnitt_auf('S04'))
add(f'<h2 id="tarifregeln">{h2}</h2>\n')
add('<div class="pe-buehnen-abschnitt">\n<div data-modul="geldweg" hidden></div>\n')
teile = re.split(r'^### (.+)$', s04, flags=re.M)
for p in absaetze(teile[0]): add(satz(p) + '\n')
if len(teile) > 1:
    add(f'### {teile[1]}\n')
    for p in absaetze(teile[2]): add(satz(p) + '\n')
add('</div>\n')
add(f'<aside class="pe-merksatz" aria-label="Merksatz"><p class="pe-eyebrow pe-eyebrow--hell">Merksatz</p><p>{satz(feld(s04, "Merksatz"))}</p></aside>\n')
add(ZU)

# S05 Gehalt: Tabellen als Karten, Zeilen mit Icon
TAB_ICON = {'Pflegemindestlohn': 'seal', 'Tariflohn': 'doc-check', 'Tariftreue nach SGB XI': 'clipboard', 'Deine vereinbarte Vergütung': 'coins'}
def begriffe_tabelle(md):
    zeilen = [z for z in md.splitlines() if z.startswith('|')][2:]
    rows = []
    for z in zeilen:
        a, b = [x.strip() for x in z.strip('|').split('|')]
        name = a.strip('*')
        rows.append(f'<tr><th scope="row"><span class="pe-zeile">{icon(TAB_ICON.get(name, "check"))}{name}</span></th><td>{verweise(b)}</td></tr>')
    return ('<div class="pe-tabelle" role="region" aria-label="Begriffe im Vergleich" tabindex="0"><table>'
            '<thead><tr><th scope="col">Begriff</th><th scope="col">Was dahintersteht</th></tr></thead><tbody>' + ''.join(rows) + '</tbody></table></div>\n')
def lohn_tabelle(md):
    zeilen = [z for z in md.splitlines() if z.startswith('|')]
    kopf = [x.strip() for x in zeilen[0].strip('|').split('|')]
    rows = ''.join('<tr><th scope="row">{}</th><td class="pe-betrag">{}</td></tr>'.format(*[x.strip() for x in z.strip('|').split('|')]) for z in zeilen[2:])
    return ('<div class="pe-tabelle pe-tabelle--lohn" role="region" aria-label="Pflegemindestlohn je Qualifikation" tabindex="0"><table>'
            f'<thead><tr><th scope="col">{kopf[0]}</th><th scope="col" class="pe-betrag">{kopf[1]}</th></tr></thead><tbody>{rows}</tbody></table></div>\n')

h2 = re.search(r'^## (.+)$', s05, re.M).group(1)
add(abschnitt_auf('S05'))
add(f'<h2 id="gehalt">{h2}</h2>\n')
teile = re.split(r'^### (.+)$', s05, flags=re.M)
for blk in [x.strip() for x in re.split(r'\n\s*\n', teile[0]) if x.strip()]:
    if blk.startswith('## '):
        continue
    add(begriffe_tabelle(blk) if blk.startswith('|') else satz(blk) + '\n')
add(f'### {teile[1]}\n')
for b in [x.strip() for x in re.split(r'\n\s*\n', teile[2]) if x.strip()]:
    if b.startswith('|'):
        add(lohn_tabelle(b))
    elif b.startswith('**Wichtig:**'):
        add(f'<p class="pe-notiz">{icon("check")}<span>{satz(b)}</span></p>\n')
    else:
        add(satz(b) + '\n')
add('<div data-modul="stundenlohn" hidden></div>\n')
add(ZU)

# S06 Pflegealltag: Text + Foto Nachtdienst (KI, Hinweis), Aktualitaet als warme Karte
h2 = re.search(r'^## (.+)$', s06, re.M).group(1)
p06 = absaetze(s06)
add(abschnitt_auf('S06'))
add(f'<h2 id="arbeitsalltag">{h2}</h2>\n')
add('<div class="pe-mit-bild">\n<div class="pe-mit-bild__text">\n')
add(satz(p06[0]) + '\n')
add(f'<div class="pe-warm">{icon("calendar")}<div>\n\n{satz(p06[1])}\n\n</div></div>\n')
add('</div>\n')
add(bild('trust/persos-benefit-night-shift.webp', 'Pflegekraft am Stationstresen im Nachtdienst, im Hintergrund die Stadt bei Nacht', 'pe-bild--hoch'))
add('</div>\n')
for p in p06[2:]: add(satz(p) + '\n')
add(ZU)

# S07 Angebotscheck: sieben Frage-Karten, kleine Nummer im Kreis (keine Riesenziffer)
h2 = re.search(r'^## (.+)$', s07, re.M).group(1)
add(abschnitt_auf('S07'))
add(f'<h2 id="angebotscheck">{h2}</h2>\n')
add(satz(absaetze(s07.split('### ')[0])[0]) + '\n')
add('<div class="pe-fragen" data-check>\n')
for titel, text in h3_bloecke(s07):
    nr, frage = re.match(r'(\d+)\.\s*(.+)', titel).groups()
    add(f'<div class="pe-frage">\n<h3><span class="pe-nr" aria-hidden="true">{nr}</span><span class="sr-only">{nr}. </span>{frage}</h3>\n\n{satz(text.strip())}\n\n</div>\n')
add('</div>\n<div data-modul="zettel" hidden></div>\n')
add(f'<p class="pe-notiz">{icon("check")}<span><strong>Dein Vergleichsmaßstab:</strong> {satz(feld(s07, "Dein Vergleichsmaßstab"))}</span></p>\n')
add(f'<p class="pe-weich"><a class="pe-pfeil" href="/pflegekraefte/" data-cta="checklist">{feld(s07, "Dezenter Link")}<span class="pe-pfeil__kreis" aria-hidden="true">→</span></a></p>\n')
add(ZU)

# S08 PERSOS: edles Bento in heller Fassung, klar als Arbeitgeberangebot gekennzeichnet
BENTO = [('calendar', 'pe-bento__gross'), ('coins', 'pe-bento__oben'), ('headset', 'pe-bento__mitte'), ('doc-check', 'pe-bento__navy')]
karten = h3_bloecke(s08)
reihenfolge = [1, 0, 2, 3]   # Copy: Verguetung, Wuensche, Kontakt, Erster Schritt -> Wuensche gross zuerst
add(abschnitt_auf('S08', ' pe-fassung pe-fassung--bento'))
add(f'<p class="pe-eyebrow">{feld(s08, "Eyebrow")}</p>\n')
h2 = re.search(r'^## (.+)$', s08, re.M).group(1)
add(f'<h2 id="persos">{h2}</h2>\n')
add(f'<p class="pe-intro">{satz(absaetze(s08.split("### ")[0])[0])}</p>\n')
add('<div class="pe-bento">\n')
for pos, idx in enumerate(reihenfolge):
    titel, text = karten[idx]
    ic, klasse = BENTO[pos]
    extra = ''
    if klasse == 'pe-bento__gross':
        extra = ('<div class="pe-plan" aria-hidden="true"><div class="pe-plan__tage">'
                 + ''.join(f'<span{" class=\"ist-aktiv\"" if t == "Fr" else ""}>{t}</span>' for t in ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'])
                 + '</div><ul>'
                 + ''.join(f'<li><span class="pe-plan__name">{n}<small>{z}</small></span><span class="pe-schalter{" ist-an" if an else ""}"><span></span></span></li>'
                           for n, z, an in [('Frühdienst', '06:00 – 14:00', True), ('Spätdienst', '14:00 – 22:00', True), ('Nachtdienst', '22:00 – 06:00', False)])
                 + '</ul></div><p class="pe-plan__hinweis">Beispiel, keine Dienstbuchung.</p>\n')
    if klasse == 'pe-bento__navy':
        extra = '<p class="pe-handschrift" aria-hidden="true">Ohne Lebenslauf.<br>Ohne Anschreiben.</p>\n'
    add(f'<div class="pe-bento__kachel {klasse}">\n<div class="pe-karte__kopf">{icon(ic)}<h3>{titel}</h3></div>\n\n{satz(text.strip())}\n\n{extra}</div>\n')
add('</div>\n<div data-modul="zettel-angebot" hidden></div>\n')
add(f'<p class="pe-kleingedruckt" aria-label="Erläuterung der Vergütungsbestandteile"><strong>Hinweis zur Vergütung:</strong> {satz(feld(s08, "Hinweis zur Vergütung"))}</p>\n')
add(f'<p class="pe-cta"><a class="pe-knopf" href="#bewerbung" data-cta="persos">{feld(s08, "CTA")}<span class="pe-knopf__kreis" aria-hidden="true">→</span></a></p>\n')
add(ZU)

# S09 FAQ
h2 = re.search(r'^## (.+)$', s09, re.M).group(1)
add(abschnitt_auf('S09'))
add(f'<h2 id="fragen">{h2}</h2>\n<div class="pe-faqs">\n')
for i, (frage, antwort) in enumerate(h3_bloecke(s09)):
    offen = ' open' if i == 0 else ''
    add(f'<details class="pe-faq"{offen}>\n<summary><h3>{frage}</h3></summary>\n\n{satz(antwort.strip())}\n\n</details>\n')
add('</div>\n' + ZU)

# S10 Quellen: kompakt, Gesamtliste aufklappbar (Owner 28.09.2026)
h2 = re.search(r'^## (.+)$', s10, re.M).group(1)
add(abschnitt_auf('S10', ' pe-quellen'))
add(f'<h2 id="quellen">{h2}</h2>\n')
add(satz(absaetze(s10)[0]) + '\n')
wq = re.search(r'\*\*Wichtige Quellen:\*\*\n\n((?:- .+\n?)+)', s10).group(1)
add('<p class="pe-quellen__titel">Wichtige Quellen</p>\n<ul class="pe-quellen__wichtig">'
    + ''.join(f'<li>{icon("doc-check")}<span>{satz(l[2:])}</span></li>' for l in wq.strip().splitlines()) + '</ul>\n')
add('<details class="pe-register" id="alle-quellen">\n<summary>Alle ' + str(len(QUELLEN)) + ' Quellen anzeigen</summary>\n<ol>\n' + '\n'.join(
    f'<li id="q-{q}"><span class="pe-register__id">{q}</span><a href="{u}" rel="noopener" target="_blank">{t}</a><span class="pe-register__stand">{n}</span></li>'
    for q, t, u, n in QUELLEN) + '\n</ol>\n</details>\n')
add('<div class="pe-fuss">\n' + ''.join(
    f'<p><strong>{name}:</strong> {satz(feld(s10, name))}</p>\n' for name in ('Recherchehinweis', 'Herausgeber', 'Transparenzhinweis'))
    + f'<p><a href="/kontakt/">{feld(s10, "Link")} →</a></p>\n</div>\n')
add(ZU)

body = '\n'.join(K)

# ── S11 + S12 fuer das Layout (Bildkarten, Finale mit Formular), Text weiter aus der Copy ──────────────
weiter = []
for (titel, text), ziel, link in zip(h3_bloecke(s11), ['/pflegekraefte/', '/ueber-uns/'], re.findall(r'^\*\*Link:\*\* (.+)$', s11, re.M)):
    weiter.append({'titel': titel, 'text': re.split(r'\n\n\*\*', text)[0].strip(), 'ziel': ziel, 'link': link})
mikro = feld(s12, 'Mikrotext')
RAHMEN = {
    'weiter': {'h2': re.search(r'^## (.+)$', s11, re.M).group(1), 'karten': weiter},
    'abschluss': {
        'eyebrow': feld(s12, 'Eyebrow'),
        'h2': re.search(r'^## (.+)$', s12, re.M).group(1),
        'text': re.sub(r'\s?\[[^\]]*\]', '', absaetze(s12)[0]),
        'kontaktkarte': feld(s12, 'Kontaktkarte'),
        'mikro': re.sub(r'\s?\[[^\]]*\]', '', mikro),
        'cta': feld(s12, 'CTA'),
    },
}
json.dump(RAHMEN, open(os.path.join(REPO, 'src/data/ratgeber-pflegereform-rahmen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)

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
    t = re.sub(r'</?(strong|em)>', '', t)   # Inline-Auszeichnung ohne Leerzeichen entfernen ("2030</strong>." bleibt "2030.")
    t = re.sub(r'<[^>]+>', ' ', t)
    t = re.sub(r'\[[^\]]*\]', ' ', t)
    t = re.sub(r'\*\*|`', '', t)
    t = re.sub(r'(^|\n)\s*- ', r'\1', t)   # Aufzaehlungszeichen der Copy
    return re.sub(r'\s+', ' ', t).strip()

def werte(x):
    return ' '.join(werte(v) for v in x.values()) if isinstance(x, dict) else ' '.join(werte(v) for v in x) if isinstance(x, list) else str(x)
# Rahmen-Texte als reine Werte pruefen (json.dumps enthielte [ ] und die Kuerzel-Regel wuerde ganze Listen loeschen)
artikel = norm(kopf + body + ' ' + werte(RAHMEN))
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
