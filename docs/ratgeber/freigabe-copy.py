# Erzeugt docs/ratgeber/FREIGABE-2026-09-28-copy.html: jede vorgeschlagene Aenderung an der Owner-Copy
# mit Ort, bisherigem Wortlaut, Vorschlag, Grund und Quelle. Aufruf: python3 docs/ratgeber/freigabe-copy.py
import html, os
H = html.escape
TITLE = "Pflegereform 2026 (PNOG): Tariftreue & Gehalt | PERSOS"
META = ("PNOG-Entwurf: Tariftreue ab 2027 ausgesetzt? Was für dein Gehalt gilt, welche Fristen im Entwurf "
        "stehen und welche 7 Fragen du einem Arbeitgeber stellst.")

A = []  # (nr, ort, bisher, neu, warum, quelle)
def a(ort, bisher, neu, warum, quelle): A.append((len(A) + 1, ort, bisher, neu, warum, quelle))

a("Seitentitel in Google und im Browser-Tab",
  "Pflegereform 2026: Gehalt & Tariftreue (die Marke wurde nicht angehängt)",
  f"{TITLE}  ({len(TITLE)} Zeichen)",
  "„PNOG“ ist einer der Suchbegriffe, bei denen wir realistisch ranken können. Die Marke hängt das Blog-Layout an. Grenze 60 Zeichen (PERSOS_STANDARD.md:265).",
  "SERP-Analyse 28.09.")
a("Beschreibung unter dem Titel in Google",
  "Was beim PNOG geplant ist, was für dein Gehalt gilt und worauf du bei Pflegejobs achten solltest. Mit Quellen und Einordnung für Pflegekräfte. (142 Zeichen)",
  f"{META}  ({len(META)} Zeichen)",
  "Enthält die Suchbegriffe „Tariftreue“, „2027“, „PNOG“, beantwortet die häufigste Sorge und endet mit dem Nutzen. Vorgabe 150–160 Zeichen (SEO_STRATEGY.md:9).",
  "SERP-Analyse 28.09.")
a("Hauptüberschrift ganz oben (H1)",
  "Pflegereform 2026: Was der Streit für deinen Pflegejob bedeutet",
  "Pflegereform 2026 (PNOG): Was die Tariftreue-Aussetzung für dein Gehalt bedeutet",
  "„Streit“ sucht niemand. Gesucht werden „Tariftreue“, „PNOG“ und „Gehalt“. Die bisherige Überschrift bleibt als Titel beim Teilen (Social-Vorschau).",
  "SERP-Analyse 28.09.")
a("Einleitung direkt unter der Hauptüberschrift",
  "Beim Streit um die Pflegereform geht es auch um die Bezahlung in der Langzeitpflege. Hier erfährst du, was der Entwurf vorsieht, welche Regeln heute gelten und welche Fragen du einem Arbeitgeber stellen solltest.",
  "Der Entwurf zum Pflegeneuordnungsgesetz (PNOG) will die Tariftreue-Regeln in der Langzeitpflege ab 2027 befristet aussetzen. Hier erfährst du, was der Entwurf genau vorsieht, welche Regeln heute für dein Gehalt gelten und welche Fragen du einem Arbeitgeber stellen solltest.",
  "Die ersten 100 Wörter müssen die Kernfrage beantworten und die Hauptbegriffe nennen (SEO_STRATEGY.md:60). „Pflegeneuordnungsgesetz“ kam bisher kein einziges Mal vor.",
  "Q04 (Entwurf § 72 Abs. 3g)")
a("Kasten „Das Wichtigste für dich“, Ende des ersten Absatzes",
  "(kein Satz dazu)",
  "Zudem enthält der Entwurf eine Schutzklausel: Zugelassene Pflegeeinrichtungen dürfen die am 1. Januar 2027 gezahlten Gehälter nicht wegen der Aussetzung unterschreiten. [Q04]",
  "Die häufigste Frage der Pflegekräfte ist „Kann mein Gehalt sinken?“. Genau diese Klausel steht im Entwurf und fehlt bei fast allen Wettbewerbern.",
  "Q04: RefE S. 48, § 72 Abs. 3g Satz 5; Begründung S. 193")
a("Abschnitt „Warum wird gerade über die Pflegereform gestritten?“, neuer zweiter Absatz",
  "(neu)",
  "Den Referentenentwurf hat das Bundesgesundheitsministerium am 5. Juni 2026 vorgelegt, damals unter Ministerin Nina Warken. Seit dem 29. Juli 2026 führt Carsten Linnemann das Ministerium. Die Befassung im Kabinett wurde seit dem Sommer mehrfach verschoben. Laut Entwurf soll das Gesetz überwiegend am 1. Januar 2027 in Kraft treten. [Q04, Q22, Q23]",
  "Wer sucht, will den Stand und die handelnden Personen kennen. Kein Wettbewerber nennt den Ministerwechsel. Das SPD-Zitat aus der Presse ist nicht aufgenommen, weil es in der Quelle nicht nachprüfbar war.",
  "Q04 Artikel 7; Q22 BMG Amtsübergabe 29.07.2026; Q23 altenheim.net 30.07.2026")
a("Abschnitt „Warum wird gerade … gestritten?“, zweiter Absatz, nach „…Begrenzung steigender Kosten heraus.“",
  "(kein Satz dazu)",
  "In der Begründung des Entwurfs nennt es steigende Eigenanteile der Pflegebedürftigen und weniger Verwaltungsaufwand für die Einrichtungen. [Q04]",
  "Die Gegenposition (DBfK) steht schon im Text. Mit der Begründung des Ministeriums sind beide Seiten fair dargestellt.",
  "Q04 Begründung S. 192 f.")
a("Abschnitt „Soll die Tariftreue in der Pflege ausgesetzt werden?“, erster Satz",
  "Der veröffentlichte Entwurf mit Stand vom 5. Juni 2026 sieht …",
  "Der veröffentlichte Entwurf mit Stand vom 5. Juni 2026 (geplanter § 72 Absatz 3g SGB XI) sieht …",
  "Die genaue Fundstelle macht den Artikel zitierfähig, auch für KI-Antworten.",
  "Q04 S. 48")
a("Abschnitt „Soll die Tariftreue …“, neue Zwischenüberschrift nach dem zweiten Absatz",
  "(neu)",
  "Zwischenüberschrift: Was der Entwurf zum Schutz deines Gehalts vorsieht\n\nDer Entwurf enthält zwei weitere Regeln, die für dein Gehalt wichtig sind. Erstens dürfen zugelassene Pflegeeinrichtungen die Gehälter, die sie am 1. Januar 2027 zahlen, nicht wegen der Aussetzung unterschreiten. Laut Begründung soll das verhindern, dass Beschäftigte neue Arbeitsverträge mit schlechteren Lohnbedingungen vorgelegt bekommen. Zweitens soll für künftige Vergütungssteigerungen der Einrichtungen die durchschnittliche Veränderungsrate nach § 71 Absatz 3 SGB V die Obergrenze sein. So sollen sich die Preise in der Langzeitpflege an der allgemeinen Lohnentwicklung ausrichten. Bis zum 31. Dezember 2029 sollen Gesundheits- und Arbeitsministerium dem Bundestag über die Löhne in der Langzeitpflege berichten. Ab dem 1. Januar 2031 sollen die ausgesetzten Regeln laut Begründung wieder greifen. [Q04]",
  "Beantwortet drei gesammelte Suchfragen (Gehalt sinken? Wie lange? Was danach?) mit dem Wortlaut des Entwurfs. Die Schutzklausel gilt laut Entwurf für zugelassene Pflegeeinrichtungen. Über Zeitarbeit sagt der Entwurf an dieser Stelle nichts, deshalb behaupten wir dazu nichts.",
  "Q04 S. 48 (Sätze 4–6), Begründung S. 192 f.")
a("Abschnitt „Soll die Tariftreue …“, Gegenüberstellung als Tabelle",
  "(neu, das Dossier sieht eine „kompakte Gegenüberstellung geplant / heute“ vor)",
  "Spalten: Geplant im Entwurf | Heute\nZeile „Regeln zu Entlohnung und Refinanzierung“: befristet nicht angewendet vom 2. Januar 2027 bis 31. Dezember 2030 | gelten (§ 72 SGB XI)\nZeile „Verfahrensregeln“: nicht angewendet bis 31. Dezember 2029 | gelten\nZeile „Gehälter vom 1. Januar 2027“: dürfen wegen der Aussetzung nicht unterschritten werden | –\nZeile „Dein Arbeitsvertrag und Tarifvertrag“: nicht Gegenstand der Regelung | vereinbarte Vergütung ist zu zahlen",
  "Tabellen werden in Suchergebnissen und KI-Antworten bevorzugt ausgewertet. Inhalt ausschließlich aus Sätzen, die schon im Text belegt sind.",
  "Q03, Q04, Q05, Q06, Q07")
a("Abschnitt „Was gilt heute für dein Gehalt?“, Begriffstabelle, Zeile „Tariftreue nach SGB XI“",
  "Entlohnungsanforderungen, die mit der Zulassung von Pflegeeinrichtungen zur Versorgung verbunden sind.",
  "Entlohnungsanforderungen, die mit der Zulassung von Pflegeeinrichtungen zur Versorgung verbunden sind. Sie gelten seit dem 1. September 2022: Einen Versorgungsvertrag erhält nur, wer nach einem bindenden Tarifvertrag zahlt oder mindestens in Höhe eines maßgeblichen Tarifvertrags.",
  "Der Hintergrund („seit wann, was genau“) wird gesucht und fehlt bei den meisten Wettbewerbern.",
  "Q05 (§ 72 Abs. 3a, 3b SGB XI)")
a("Abschnitt „Was gilt heute …“, Zwischenüberschrift und Tabelle zum Pflegemindestlohn",
  "Zwischenüberschrift „Welcher Pflegemindestlohn gilt aktuell?“, Tabelle nur mit den Werten ab 1. Juli 2026",
  "Zwischenüberschrift „Wie hoch ist der Pflegemindestlohn 2026 und 2027?“. Tabelle mit zweiter Spalte „ab 1. Juli 2027“: 16,95 € · 18,26 € · 21,58 €. Neuer Satz danach: Die Verordnung gilt bis zum 30. September 2028. Wichtig für dich: Ansprüche auf das Mindestentgelt verfallen, wenn du sie nicht innerhalb von zwölf Monaten nach Fälligkeit in Textform geltend machst. [Q09, Q10]",
  "„Pflegemindestlohn 2027“ wird gesucht. Die Verfallsfrist ist ein konkreter Nutzwert, den kaum ein Wettbewerber hervorhebt.",
  "Q09 (§ 2), Q10 (§§ 5, 6 der 7. PflegeArbbV)")
a("Abschnitt „Was könnte sich im Pflegealltag verändern?“",
  "…die Ankündigung des Gesundheitsministers, bei den Rentenansprüchen …",
  "…die Ankündigung von Gesundheitsminister Carsten Linnemann, bei den Rentenansprüchen …",
  "Namen sind Entitäten, die Suchmaschinen verknüpfen.",
  "Q02, Q22")
a("Angebotscheck, Frage 5 „Wie werden Mehrarbeit und ein Arbeitszeitkonto geregelt?“, neuer Satz am Ende",
  "(neu)",
  "In Pflegebetrieben, für die der Pflegemindestlohn gilt, dürfen Stunden über die vereinbarte Arbeitszeit nur auf Grundlage einer schriftlichen Vereinbarung und bis zu 225 Stunden auf ein Arbeitszeitkonto. [Q10]",
  "Konkrete, belegte Zahl statt allgemeinem Rat.",
  "Q10 (§ 3 Abs. 2 der 7. PflegeArbbV)")
a("Häufige Fragen, neue Frage",
  "(neu)",
  "Kann mein Gehalt ab 2027 wegen der Reform sinken?\nDer Entwurf verbietet zugelassenen Pflegeeinrichtungen, die am 1. Januar 2027 gezahlten Gehälter wegen der Aussetzung zu unterschreiten. Laut Begründung soll das verhindern, dass Beschäftigte neue Verträge mit schlechteren Lohnbedingungen vorgelegt bekommen. Unabhängig davon gilt: Welche Vergütung dir zusteht, ergibt sich aus deinem Arbeitsvertrag und einem anwendbaren Tarifvertrag. [Q04, Q06, Q07]",
  "Die häufigste Frage in der Recherche.", "Q04, Q06, Q07")
a("Häufige Fragen, neue Frage",
  "(neu)",
  "Wann tritt die Pflegereform in Kraft?\nLaut Referentenentwurf soll das Gesetz überwiegend am 1. Januar 2027 in Kraft treten, ein Teil am 1. Januar 2028. Vorher muss das Gesetzgebungsverfahren abgeschlossen sein. Der Entwurf kann sich dabei noch ändern. [Q04]",
  "Gesammelte Suchfrage.", "Q04 Artikel 7")
a("Häufige Fragen, neue Frage",
  "(neu)",
  "Gilt die Tariftreue ab 2031 wieder?\nNach der Begründung des Entwurfs sollen die ausgesetzten Regeln ab dem 1. Januar 2031 wieder greifen. Bis Ende 2029 sollen Gesundheits- und Arbeitsministerium dem Bundestag über die Löhne in der Langzeitpflege berichten. Auf dieser Grundlage soll über den weiteren Umgang entschieden werden. [Q04]",
  "Gesammelte Suchfrage.", "Q04 Begründung S. 192 f.")
a("Häufige Fragen, neue Frage",
  "(neu)",
  "Wie hoch ist der Pflegemindestlohn 2027?\nAb dem 1. Juli 2027 beträgt er 16,95 Euro für Pflegehilfskräfte, 18,26 Euro für Pflegekräfte mit mindestens einjähriger Ausbildung und 21,58 Euro für Pflegefachkräfte, jeweils brutto je Stunde. [Q09]",
  "Gesammelte Suchfrage.", "Q09")
a("Häufige Fragen, neue Frage",
  "(neu)",
  "Gilt der Pflegemindestlohn auch im Krankenhaus?\nNein. Die Pflegearbeitsbedingungenverordnung gilt für Pflegebetriebe wie ambulante Dienste und Pflegeheime. Krankenhäuser sind ausdrücklich ausgenommen. [Q10]",
  "Gesammelte Suchfrage, wichtig für Pflegefachkräfte in Kliniken.", "Q10 (§ 1 Abs. 1)")
a("Angebotscheck, Frage 6, letzter Satz (Stilregel)",
  "Ein Angebot muss nicht nur finanziell, sondern auch in deinen Alltag passen.",
  "Ein gutes Angebot passt zu deinem Einkommen und zu deinem Alltag.",
  "CONTENT_STRATEGY.md:48 verbietet das Muster „nicht X, sondern Y“.", "–")
a("Häufige Fragen, „Ist ein Pflegejob in der Zeitarbeit …“, letzter Satz (Stilregel)",
  "PERSOS ist hier ein möglicher Gesprächspartner für deinen nächsten Pflegejob, kein Ersatz für die Prüfung individueller Ansprüche.",
  "PERSOS kann dein Gesprächspartner für den nächsten Pflegejob sein. Die Prüfung deiner individuellen Ansprüche ersetzt das nicht.",
  "Gleiche Regel (CONTENT_STRATEGY.md:48, dazu „keine Weichmacher“ CS:101).", "–")

B = [  # Fragen an Ben: (nr, stelle, satz, beleg, ohne_bestaetigung)
 ("B1", "„Arbeiten bei PERSOS“, erster Absatz, und der Schluss mit Lara",
  "„…deine Einsatzwünsche, deine Arbeitszeiten und die Vergütung persönlich besprechen“ sowie „Sprich mit Lara über … und die Vergütung“",
  "Im Repo steht, dass Wünsche und Arbeitszeiten besprochen werden (recruitingData.ts:102, 108). Dass die Vergütung im Gespräch bzw. mit Lara besprochen wird, steht nirgends.",
  "„…deine Einsatzwünsche und deine Arbeitszeiten persönlich besprechen“ / „Sprich mit Lara über deine Qualifikation und deine Einsatzwünsche.“"),
 ("B2", "„Vergütung mit außertariflichen Bestandteilen“",
  "„Weitere Leistungen richten sich unter anderem nach Qualifikation, Berufserfahrung, Einsatzbereich und persönlicher Situation.“",
  "PayDisclaimerProvider.tsx:21 trennt zwei Aussagen: Zusatzleistungen „je nach Einsatz und persönlicher Situation“; die Höhe der Gesamtvergütung „insbesondere nach Qualifikation, Einsatzbereich und einschlägiger Berufserfahrung“.",
  "Zwei Sätze, wörtlich nach der eigenen Website: „Die Höhe der Gesamtvergütung richtet sich insbesondere nach Qualifikation, Einsatzbereich und Berufserfahrung. Zusatzleistungen hängen vom Einsatz und von deiner persönlichen Situation ab.“"),
 ("B3", "„Vergütung mit außertariflichen Bestandteilen“",
  "„Unser Vergütungsmodell umfasst einen Grundlohn und außertarifliche Vergütungsbestandteile.“",
  "Wortnah belegt (PayDisclaimerProvider.tsx:21). Das Dossier verlangt trotzdem die Freigabe durch die Geschäftsführung. Offen: Gilt das für alle Berufsgruppen? (PERSOS_STANDARD.md:319 verbietet „außertariflich“ bei Hilfskräften.)",
  "Satz bleibt, der Artikel richtet sich ohnehin an Pflegefachkräfte; Freigabe durch Ben trotzdem nötig."),
 ("B4", "Schluss „Dein Kontakt bei PERSOS“",
  "Lara als Recruiting-Beraterin, mit ihrem Foto",
  "Rolle belegt (LaraSection.tsx:44–45). Zum Foto steht nur „eigenes Foto“ (bildherkunft.ts), keine Freigabe für einen redaktionellen Artikel.",
  "Ohne Freigabe: Schluss ohne Namen und Foto, nur „Dein Kontakt bei PERSOS“ mit Formular."),
]

C = [  # neue Texte fuer Buehne und Werkzeuge
 ("Bühne „Weg des Geldes“, Stationen", "Pflegekassen · Versorgungsvertrag und Vergütung → Ventil „Entwurf“ mit den zwei Fristen → Pflegeeinrichtung · Langzeitpflege → Dein Arbeitgeber · die Einrichtung oder ein Personaldienstleister → Schloss „Dein Vertrag · Arbeitsvertrag · Tarifvertrag“ → Du · deine Vergütung",
  "Ersetzt die falsche Beschriftung „Pflegeeinrichtung · dein Arbeitgeber“ (für Zeitarbeit ist PERSOS der Arbeitgeber) und die unbelegte Station „Versicherte zahlen Beiträge“."),
 ("Stundenlohn-Check, Überschrift und Felder", "Wo stehst du? · Deine Qualifikation · Brutto im Monat · Stunden pro Woche · oder Stundenlohn direkt", "Rechnung: Brutto ÷ (Wochenstunden × 13 ÷ 3). Nichts wird gespeichert oder gesendet."),
 ("Stundenlohn-Check, Ergebnis darüber", "Dein Stundenlohn liegt {x} € über dem Pflegemindestlohn für {Qualifikation}. Der Mindestlohn ist eine Untergrenze. Ob ein Angebot zu dir passt, zeigt der Angebotscheck weiter unten.", ""),
 ("Stundenlohn-Check, Ergebnis darunter", "Dein Stundenlohn liegt {x} € unter dem Pflegemindestlohn für {Qualifikation}. Der Pflegemindestlohn gilt nur in Pflegebetrieben, nicht in Krankenhäusern. Lass deine Abrechnung prüfen, etwa bei deiner Gewerkschaft oder einer Beratungsstelle. Denk an die Frist: Ansprüche verfallen nach zwölf Monaten, wenn du sie nicht in Textform geltend machst.", "Hinweis auf die Frist aus § 5 der Verordnung (Q10)."),
 ("Gesprächszettel", "Titel „Dein Gesprächszettel“ · Knöpfe „Geklärt“ / „Frage ich nach“ · Zähler „3 von 7 offen“ · „Fragen für dein Gespräch ausdrucken“ (aus deiner Copy) · „Teilen“ · alle geklärt: „Du kennst die wichtigsten Punkte für dein Gespräch.“", ""),
 ("Gesprächszettel im PERSOS-Teil", "Darüber sprechen wir gern mit dir.", "Steht neben den offenen Fragen, die zu den vier Karten passen. Wird bei B1 entsprechend angepasst."),
 ("Handschrift im Bento „Ein einfacher erster Schritt“", "Ohne Lebenslauf. Ohne Anschreiben.", "Neu in Runde 3 (28.09.). Inhalt steht in deiner Copy („weder Lebenslauf noch Anschreiben“), die Kurzform ist neu."),
 ("Handschrift im Abschluss „Dein Kontakt bei PERSOS“", "Pflege bewegt. Wir auch.", "Neu in Runde 3. Dieselbe Zeile steht schon auf der Pflegefachkraft-Seite (Skyline-Banner)."),
 ("Teiltext (WhatsApp/Link)", "Pflegereform: Was gilt für dein Gehalt? 7 Fragen für dein nächstes Jobgespräch.", ""),
 ("Interne Links (Ankertexte)", "„Pflege-Zeitarbeit in Berlin“ → /berlin/pflege-zeitarbeit/ · „Jobs in der Altenpflege“ → /recruiting/altenpfleger/ · auf /pflegekraefte ein Link „Was die Pflegereform für Pflegekräfte bedeutet“ (Wortlaut aus dem Dossier)", "Vorgaben PERSOS_STANDARD.md:302 und SEO_WAR_ROOM.md:88."),
]

def zelle(t): return H(t).replace("\n", "<br>")
rows = "".join(f"""<article class="k" id="a{n}"><header><span class="nr">Änderung {n}</span><h3>{H(o)}</h3></header>
<div class="vn"><div><b>Bisher</b><p>{zelle(b)}</p></div><div class="neu"><b>Vorschlag</b><p>{zelle(v)}</p></div></div>
<p class="warum"><b>Warum:</b> {H(w)}</p><p class="q"><b>Beleg:</b> {H(q)}</p></article>""" for n,o,b,v,w,q in A)
ben = "".join(f"""<article class="k"><header><span class="nr">{i}</span><h3>{H(s)}</h3></header><p><b>Satz:</b> {H(t)}</p>
<p class="warum"><b>Befund:</b> {H(bel)}</p><p class="q"><b>Ohne Bestätigung schreiben wir:</b> {H(f)}</p></article>""" for i,s,t,bel,f in B)
neu = "".join(f"""<article class="k"><header><h3>{H(o)}</h3></header><p class="neu1">{H(t)}</p>{f'<p class="q">{H(x)}</p>' if x else ''}</article>""" for o,t,x in C)
antwort = "Freigabe Ratgeber Pflegereform:\n" + "\n".join(f"Änderung {n}: ja / nein / anders: …" for n,*_ in A) + \
  "\n\nFragen an Ben:\n" + "\n".join(f"{i}: bestätigt / Fallback" for i,*_ in B) + \
  "\n\nNeue Texte (Bühne, Check, Zettel, Links): ja / nein / anders: …"
page = f"""<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Freigabe Ratgeber-Text</title><style>
:root{{--bg:#f6f8fb;--fl:#fff;--fg:#0f172a;--mut:#475569;--rand:#dbe3ee;--neu:#eef6ff;--akz:#1e5fb4;--or:#9a3412}}
@media (prefers-color-scheme:dark){{:root{{--bg:#0b1220;--fl:#111a2e;--fg:#e2e8f0;--mut:#9fb0c7;--rand:#22304a;--neu:#12284a;--akz:#7fb2ff;--or:#fdba74}}}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--fg);font:16px/1.55 system-ui,-apple-system,sans-serif}}
main{{max-width:980px;margin:0 auto;padding:28px 16px 80px}}h1{{font-size:26px;margin:0 0 6px}}h2{{font-size:20px;margin:40px 0 12px}}
.lead{{color:var(--mut);max-width:72ch}}.k{{background:var(--fl);border:1px solid var(--rand);border-radius:14px;padding:16px 18px;margin:12px 0}}
.k header{{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}}.k h3{{font-size:16px;margin:0}}.nr{{font-size:12px;font-weight:700;color:var(--akz);text-transform:uppercase;letter-spacing:.06em}}
.vn{{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px;align-items:start}}.vn>div{{border:1px solid var(--rand);border-radius:10px;padding:10px 12px}}
.vn b{{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--mut)}}.vn p{{margin:6px 0 0}}.neu{{background:var(--neu)}}.neu1{{background:var(--neu);border-radius:10px;padding:10px 12px}}
.warum,.q{{margin:10px 0 0;font-size:14.5px;color:var(--mut)}}pre{{white-space:pre-wrap;background:var(--fl);border:1px solid var(--rand);border-radius:12px;padding:14px;font-size:14px}}
.hinweis{{border-left:4px solid var(--or);padding:8px 12px;background:var(--fl);border-radius:8px}}
@media (max-width:700px){{.vn{{grid-template-columns:1fr}}}}</style></head><body><main>
<h1>Ratgeber „Pflegereform 2026“: Textvorschläge zur Freigabe</h1>
<p class="lead">Stand 28.09.2026. Dein Text aus <code>03_Seiten_Copy.md</code> bleibt die Grundlage. Hier steht jede Stelle, die ich für Google, KI-Antworten und eure Stilregeln ändern oder ergänzen möchte, mit Beleg. Nichts davon ist gebaut, bevor du es freigibst. Jede neue Rechtsaussage habe ich am Originaltext geprüft (Referentenentwurf, Verordnung, Gesetz).</p>
<p class="hinweis">Nicht aufgenommen, weil nicht belegbar: Aussagen zur Wirkung auf Zeitarbeitskräfte, ein SPD-Zitat aus der Presse, Gehaltsspannen für Berlin, der allgemeine Mindestlohn.</p>
<h2>Teil 1: Änderungen am Text ({len(A)})</h2>{rows}
<h2>Teil 2: Aussagen über PERSOS, die Ben bestätigen muss</h2>
<p class="lead">Die Copy sagt diese Sätze über PERSOS. Ich habe jede Aussage im Code der Website gesucht. Belegt sind alle anderen PERSOS-Sätze. Diese vier gehen darüber hinaus.</p>{ben}
<h2>Teil 3: Neue Texte für Bühne, Werkzeuge und Links</h2>{neu}
<h2>Antwort zum Kopieren</h2><pre>{H(antwort)}</pre>
</main></body></html>"""
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "FREIGABE-2026-09-28-copy.html")
open(out, "w", encoding="utf-8").write(page)
print(out, len(A), "Aenderungen; Title", len(TITLE), "Meta", len(META))
