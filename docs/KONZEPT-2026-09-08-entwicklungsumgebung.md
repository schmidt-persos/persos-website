# Konzept: Entwicklungsumgebung für mehrere Mitwirkende

> **Zustand: VORGESCHLAGEN — nicht freigegeben, nicht begonnen.**
> Kein einziger Baustein aus diesem Dokument ist umgesetzt. Am Code der Website wurde für
> dieses Dokument nichts geändert. Wer hier später hereinliest: Der Stand ist ein Vorschlag,
> über den der Inhaber der Website entscheidet — kein Arbeitsauftrag, kein Teilfortschritt.

**Stand: 8. September 2026** · Verfasser: Shawn · Adressat der Kurzfassung: Inhaber
**Kurzfassung für den Inhaber:** [PERSOS-Entwicklungsumgebung-2026-09-08.pdf](PERSOS-Entwicklungsumgebung-2026-09-08.pdf)

---

## Warum dieses Dokument existiert

An dieser Website arbeitet heute faktisch eine Person. Das soll sich ändern können — nicht
weil morgen ein Team anfängt, sondern weil ein Projekt, das nur eine Person tragen kann, ein
Klumpenrisiko ist. Die Frage lautet also nicht „wie stellen wir fünf Leute ein", sondern:

> Was muss wahr sein, damit ein zweiter Mensch an dieser Website arbeiten kann, **ohne dass
> er etwas kaputt macht** — und ohne dass er drei Tage braucht, bis er überhaupt loslegen kann?

Dieses Dokument beantwortet das in drei Teilen: was heute gemessen der Fall ist (Teil A),
welche elf Bausteine fehlen (Teil B), was das kostet (Teil C). Teil D nennt, was der
Vorschlag ausdrücklich **nicht** löst. Teil E listet, was nur der Inhaber entscheiden kann.

### Methodische Vorbemerkung

Jede Zahl in diesem Dokument hat eine Quelle — eine Datei mit Zeilennummer, einen Befehl mit
seiner Ausgabe, oder eine verlinkte Preisseite. Was ich nicht prüfen konnte, ist ausdrücklich
als **ungeprüft** markiert statt geschätzt. Es gibt genau einen solchen Punkt (den
Vercel-Tarif, siehe A-3), und er ist wichtig.

Eine Zahl in diesem Dokument ist bereits einmal korrigiert worden, und die Korrektur ist
lehrreich genug, um sie stehen zu lassen: Ein erster Zähldurchlauf mit `grep` meldete, dass
59 der 65 gebauten Seiten den Google-Tag-Container tragen. Richtig sind **63**. `grep` hält
sechs der Dateien für Binärdaten — im eingebetteten Logo steht eine Byte-Folge, die es als
solche deutet — und überspringt sie **stillschweigend, ohne Fehler**. Das ist genau die
Klasse von Messfehler, gegen die dieses Projekt seine Prüfer gebaut hat, und deshalb steht
sie in Baustein 1 als harte Vorgabe: *das Gate liest Dateien als Text, es grept nicht.*

---

# Teil A — Die Lage, gemessen

## A-0. Was bereits gut ist (und worauf der Vorschlag aufbaut)

Das muss zuerst stehen, weil es die Bauart des Vorschlags bestimmt. Dieses Repo ist in
mehreren Punkten besser aufgestellt als die meisten Firmenprojekte:

| Vorhanden | Beleg |
|---|---|
| **Zehn eigene Prüfer** mit einem Sammelbefehl `npm run vorflug` | `scripts/vorflug.mjs` |
| **Drei-Zustands-Logik** statt grün/rot: *gemessen* (0) · *konnte nicht laufen* (1) · *gefallen* (2). Ein Prüfer, der nicht laufen konnte, gilt als ungeprüft, nicht als grün | `scripts/vorflug.mjs`, Kopfkommentar |
| **Abbruch bei rotem Build** — sonst messen alle folgenden Prüfer den alten Ausgabestand und werden grün | ebd. |
| **CI-Wächter** mit vier Jobs, nächtlichem Lauf gegen die Live-Seite | `.github/workflows/waechter.yml` |
| **Keine Zugangsdaten im Code** — nicht im Arbeitsstand, nicht in der Historie über alle Zweige, nicht im Auslieferungspaket, nicht im Browser-Bündel | forensisch geprüft: 0 Treffer bei formatgenauer Suche über `git rev-list --all` |
| **Sicherheits-Header und CSP** auf `default-src 'none'` mit ausdrücklichen Freigaben | `vercel.json` |
| **Handoff-Kette** mit Boot-Manifest, Blockern und Anti-Carryover | `docs/HANDOFF-2026-09-0*.md` |
| **Gemessene Belege statt Behauptungen** — versioniert, datiert, mit Zweckangabe; Nebenwirkungen offen deklariert | `research/healthcheck/data/*.json` |

**Der Vorschlag reißt davon nichts ein.** Jeder Baustein fügt sich in diese Bauart ein:
gleiche Exit-Code-Konvention, gleicher Kommentarstil, keine neuen Abhängigkeiten, wo eine
vorhandene reicht.

## A-1. Der teuerste Befund: Jeder Build ist derselbe

**Es gibt keine Unterscheidung zwischen Produktion, Vorschau und lokaler Arbeit.**

Der Google-Tag-Container `GTM-M9DJNV4` wird unbedingt geladen — `src/layouts/BaseLayout.astro`
Zeile 177-181 und `src/layouts/QuizLayout.astro` Zeile 67-71. Der Container enthält einen
Auslöser auf der Adresse `/bewerbung_gesendet`, der eine echte Google-Ads-Conversion meldet
(Konto `AW-10840367167`, Label `8_3MCKbPjJEDEL_Ai7Eo`, dokumentiert in `docs/GTM_CONFIG.md`).

Neun Stellen im Code senden unbedingt an das Produktions-CRM (HubSpot-Portal `26928242`) —
unter anderem `src/components/quiz/QuizPflegekraft.tsx:507`,
`src/components/quiz/QuizEinrichtung.tsx:353`,
`src/components/karriere/KarriereBewerbung.tsx:88`, `src/components/pages/KontaktPage.tsx:155`
und `:273`.

Eine Umgebungsabfrage existiert im gesamten Quelltext genau einmal — `import.meta.env.DEV`
in `src/lib/analytics.ts:104` — und sie steuert eine einzige `console.log`-Zeile.

**Am gebauten Auslieferungspaket nachgezählt** (mit Node gelesen, nicht mit `grep`):

| Messung | Wert |
|---|---|
| HTML-Seiten insgesamt | 65 |
| davon mit `GTM-M9DJNV4` | **63** (die zwei Ausnahmen sind erklärt: `links/index.html` nutzt eigenes Markup ohne Layout, `vorschau-danke.html` wird nach dem Bau geschrieben) |
| JS-Dateien insgesamt | 114 |
| davon mit dem Tag-Loader | **1** (gehoistet in `dist/_astro/hoisted.BouGWZIU.js`) |
| Bündel mit den vier CRM-Formularkennungen | **8** |

Diese Zahlen sind in **jedem** Build gleich — ob er auf die Produktionsdomain geht, auf eine
Vorschau-Adresse oder auf `localhost`.

### Was daraus folgt

Wer die Seite lokal startet oder eine Vorschau-Adresse öffnet, „Alle akzeptieren" klickt und
ein Formular absendet, erzeugt:

1. einen **echten Kontakt** im CRM des Kunden, und
2. eine **echte Conversion** im Werbekonto des Kunden.

Das ist keine Hypothese. `research/healthcheck/data/echt-lauf.json` dokumentiert 42 auf
diesem Weg entstandene Kontakte, und `docs/OFFEN.md` führt „Testkontakte löschen" als offene
Aufgabe des Inhabers — zusammen mit drei weiteren aus `pflichtfeld-beweis.json` und vier
älteren. **45 Kontakte, die jemand von Hand aussortieren muss.**

Bei einer disziplinierten Person fällt das auf und wird aufgeräumt. Der springende Punkt ist,
was passiert, wenn man den nächsten Schritt tut: Für mehrere Mitwirkende braucht es
**Vorschau-Adressen pro Änderung** — jede Änderung bekommt eine eigene, testbare Adresse,
bevor sie live geht. Genau das ist der Mechanismus, der verhindert, dass jemand etwas kaputt
macht. Und genau dieser Mechanismus würde heute den Datenbestand vergiften, nach dem der
Kunde sein Werbebudget steuert.

**Deshalb ist der Umgebungs-Schalter Baustein 1 und die Voraussetzung für alles Weitere.**

## A-2. Der Hauptzweig lässt sich technisch nicht schützen

```
$ gh api repos/athleticbmx-bot/persos-1/branches/main/protection
{"message":"Upgrade to GitHub Pro or make this repository public to enable this feature.",
 "status":"403"}
```

Dasselbe für Regelsätze (`/rulesets`): **HTTP 403.**

Das Projekt liegt in einem privaten Repository unter einem **persönlichen** Konto
(`athleticbmx-bot`, `owner_type: User`) im kostenlosen Tarif. In dieser Kombination bietet
GitHub keinen Zweigschutz an. Konkret bedeutet das:

- Jeder mit Schreibrecht kann direkt auf `main` schreiben — ohne Prüfung, ohne Freigabe.
- Vercel liefert bei jedem Schreibvorgang auf `main` automatisch aus. Der Weg vom Tippfehler
  zur Live-Seite hat **keinen einzigen Halt**.
- Der Wächter läuft zwar, aber er kann nichts aufhalten. Er meldet danach.
- Es gibt keine Möglichkeit zu erzwingen, dass eine Änderung vor dem Zusammenführen von
  jemandem angesehen wurde.

Weiter fehlt: `CODEOWNERS` (wer muss welchen Bereich freigeben), eine Vorlage für Änderungs-
anträge, und in `.github/workflows/waechter.yml` ein `permissions:`-Block — der Wächter läuft
damit mit den Standardrechten des Repositories, obwohl er nur liest.

## A-3. Der Zugang hängt an einer Person und einem Bot-Konto

| Frage | Antwort heute |
|---|---|
| Wer hat Zugriff auf das Repository? | **Genau ein Konto**: `athleticbmx-bot`. Der Inhaber der Website hat keinen Zugang zu seinem eigenen Quellcode. |
| Wem gehört das Vercel-Projekt? | **Unklar.** `docs/PROJECT_OVERVIEW.md` nennt das Team `shawns-projects-2a27f71e`, `docs/DEPLOYMENT.md` einen Firmenaccount „Persos Personal Services GmbH". Zwei Projektdokumente widersprechen sich. |
| Auf welchem Tarif läuft Vercel? | **Ungeprüft.** Ich konnte es von hier nicht feststellen — siehe unten. |

**Der Nebenbefund, der es in sich hat:** Das auf diesem Rechner angemeldete Vercel-Werkzeug
gehört einem völlig anderen Konto:

```
$ vercel whoami       →  danielfoellmer7990-9001
$ vercel teams ls     →  homies12 (Homies)
$ vercel project ls   →  altlandsberg
```

Das ist ein anderes Kundenprojekt. Im Persos-Repo gibt es keine Projektverknüpfung
(`.vercel/` fehlt). Ein Auslieferungsbefehl von diesem Rechner würde deshalb **nicht** die
Persos-Website aktualisieren, sondern **still ein neues Projekt im fremden Team anlegen**,
benannt nach dem Ordnernamen — und dabei „Erfolg" melden. Genau dieser Fehler ist am
4. September 2026 in einem anderen Projekt bereits eingetreten und ist dokumentiert.

**Praktische Folge:** Fällt Shawn aus, kommt niemand an diese Website. Nicht an den Code,
nicht an die Auslieferung, nicht an die Fehlermeldungen des Wächters — die gehen nämlich
ebenfalls nur an das Bot-Konto (`.github/workflows/waechter.yml`, Kopfkommentar, und seit
dem 6. September als offener Punkt in `docs/OFFEN.md`).

## A-4. Kein Einstieg für einen Zweiten

| Datei | Vorhanden? |
|---|---|
| `README.md` | **nein** |
| `CONTRIBUTING.md` | **nein** |
| `SECURITY.md` | **nein** |
| `LICENSE` | **nein** |
| `.env.example` | **nein** |
| Zusammenhängende Setup-Anleitung | **nein** |

Der tatsächliche Einstieg ist `docs/OFFEN.md` plus der jeweils neueste Handoff — beide sehr
gut, aber von keinem festen Ort aus verlinkt. Man muss wissen, dass man `docs/` öffnen und
nach Datum sortieren muss.

Wer frisch klont, erfährt nirgends aus einer Datei, dass für einen der Prüfer ein
HubSpot-Zugangsschlüssel nötig ist. Er erfährt es, wenn das Gate abbricht.

**Verstreute und teils widersprüchliche Angaben**, die einen Neuen in die Irre führen:

- **Node 18 oder 22?** `docs/PROJECT_OVERVIEW.md` sagt „18+", die CI fährt durchgängig 22,
  ein Handoff verlangt „≥22". Lokal läuft derzeit **25.9.0**.
- **`npm run dev` wird in keinem einzigen Dokument erwähnt.**
- `docs/DEPLOYMENT.md` beschreibt einen Tracking-Test über `astro preview` — das funktioniert
  so nicht mehr, korrigiert im Handoff vom 6. September.
- `docs/DEPLOYMENT.md` empfiehlt `git add -A`. Das steht im direkten Widerspruch zur
  geltenden Regel, nie pauschal zu stagen.
- `PERSOS_STANDARD.md` §7.4 sagt: „Website Forms → Supabase → … **Kein HubSpot**". Real sind
  es neun HubSpot-Sendestellen, Supabase kommt im ganzen Projekt nicht vor. Das Dokument
  stammt von April 2026 und ist seither unverändert.
- Zwei Beispieldateien im **Netlify**-Format liegen in einem Projekt, das auf Vercel läuft —
  und die eigene Fehlerdokumentation hält fest, dass Vercel dieses Format ignoriert.

## A-5. Umgebungsdrift

| | Wert |
|---|---|
| Node lokal | **25.9.0** |
| Node in der CI | **22** (vier Stellen in `waechter.yml`) |
| Node bei Vercel | **ungeprüft** (Dashboard-Einstellung) |
| `.nvmrc` / `.node-version` / `engines` / `packageManager` | **alle vier fehlen** |

Drei verschiedene Laufzeiten, und nichts im Projekt legt eine fest. Ein Fehler, der nur auf
einer davon auftritt, ist schwer zu reproduzieren und noch schwerer zu erklären.

## A-6. Der Prüfstand läuft nur auf diesem einen Rechner

- Der Chrome-Pfad ist in drei Skripten fest als macOS-Pfad verdrahtet und dort **nicht**
  überschreibbar: `verify-production.mjs`, `verify-tracking.mjs`, `sicht-landkarte.mjs`.
- **Acht feste Netzwerk-Ports** (4499, 4501, 4399, 9336, 9451, 9461, 9471, 9472). Zwei
  Menschen — oder zwei parallele Arbeitskopien einer Person — blockieren sich gegenseitig.
- `scripts/build-status-report.mjs` enthält `/Users/shawn/dev/persos/…` fest im Code und
  feste Schrift-Dateinamen mit Prüfsummen. Auf einem anderen Rechner läuft es nicht; nach
  jedem Neubau bricht es.
- **Fünf Skripte haben keinen Aufrufnamen** in `package.json` — darunter `verify-tracking.mjs`,
  das die Dokumentation als Pflicht nach jeder Änderung an einem der Layouts führt.

## A-7. Keine gemeinsame Stilgrenze

Kein ESLint, kein Prettier, kein Stylelint, kein `.editorconfig`. Bei einer Person ist das
folgenlos. Bei zweien entstehen Konflikte beim Zusammenführen, die rein aus unterschiedlicher
Formatierung stammen — die teuerste Sorte Zeitverlust, weil sie nichts mit der Sache zu tun hat.

Das Typen-Gate (`scripts/gate-typen.mjs`) prüft bewusst nur drei Fehlerklassen. Die Begründung
im Kopfkommentar ist richtig — „ein Gate, das nie grün werden kann, wird abgeschaltet und
schützt dann gar nichts" — aber die Folge ist: über hundert Befunde bleiben unsichtbar, und
ein gewöhnlicher Typfehler macht nichts rot.

## A-8. Der Design-Standard hat keinen Prüfer

`PERSOS_STANDARD.md` enthält harte, gute Regeln: Farbwerte gehören in die zentrale Stilsammlung,
nicht ins einzelne Element; Bewegungen dürfen nur zwei Eigenschaften animieren; jedes Bild
braucht eine Textalternative; Kontrast nach WCAG AA.

**Nichts davon wird geprüft.** Alles Gemessene betrifft Formulare und Tracking. Die Folge steht
im Projekt selbst: „~40 Kontraststellen" auf einer Unterseite stehen seit Wochen als technische
Schuld in `docs/OFFEN.md`. Ein Standard ohne Prüfer ist eine Absichtserklärung.

## A-9. Scharfe Kanten, die einzeln klein und zusammen gefährlich sind

| Befund | Warum es zählt |
|---|---|
| `.gitignore` sperrt `.env`, `.env.local`, `.env.*.local` — **nicht** `.env.production` | Genau diesen Dateinamen kennt das Bauwerkzeug als regulären Ladepfad. Eine solche Datei läge unbemerkt im Arbeitsstand. |
| `.vercel/` ist nicht gesperrt | Beim ersten Verknüpfen entstünde ein Verzeichnis, das nicht ins Repository gehört. |
| Kein `permissions:` im Wächter | Der Automat läuft mit den Standardrechten des Repositories, obwohl er nur liest. |
| Kein `concurrency:` im Wächter | Zwei schnelle Änderungen starten zwei vollständige Browser-Läufe gegen dieselbe Live-Seite. |
| `/.well-known/acme-challenge/*` → `/404` in `vercel.json` | Das ist der Prüfpfad für Zertifikatsausstellung. Solange Vercel die Zertifikate verwaltet, fällt es nicht auf. Bei einem Umzug oder einer Zusatzdomain schlägt die Ausstellung fehl — mit einer Meldung, die nicht auf diese Zeile zeigt. |
| Kein Dependabot, kein Schlüssel-Scanner in der CI | Bei über 30 Fremdbibliotheken werden Sicherheitslücken nur bemerkt, wenn jemand aktiv nachsieht. |
| **Zwei Commits liegen nur lokal** | Sie sind nicht gesichert und — weil die Auslieferung am Hochladen hängt — auch **nicht live**. |
| Der Bewertungs-Abruf ist dokumentiert, aber **nie installiert** | `docs/reviews-refresh.workflow.yml` liegt seit dem 3. August im Dokumentationsordner statt im Automatenordner. Die Google-Bewertungen auf der Website sind entsprechend fünf Wochen alt. |

---

# Teil B — Elf Bausteine

Reihenfolge nach Wirkung geteilt durch Aufwand. Aufwandsangaben sind **Schätzungen in halben
Tagen**, keine Messwerte.

## Welle 1 — Sicherheitsnetz

*Kostet kein Geld. Braucht keine Freigabe von außen. Muss vor allem anderen kommen, weil
Welle 3 ohne sie schädlich wäre.*

### Baustein 1 — Der Umgebungs-Schalter

**Behebt:** A-1 · **Aufwand:** ~3 halbe Tage · **Kosten:** 0 €

Ein einziger Schalter entscheidet, ob ein Build die echten Zugänge trägt.

**Mechanik.** Eine Variable `PUBLIC_PERSOS_UMGEBUNG` mit drei erlaubten Werten:
`produktion` · `vorschau` · `lokal`. Bewusst **kein Ja/Nein-Schalter**: das Wort
`produktion` muss jemand tippen; `true` tippt man aus Versehen.

**Fehlt der Wert, gilt `vorschau`** — gesperrt ist der sichere Zustand. Ein vergessener
Schalter kostet dann einen Testeintrag, nicht das Werbebudget. Dieser Standardwert steht in
`astro.config.mjs`, nicht in einer Konfigurationsdatei, die jemand anlegen muss.

**Der Schalter hängt nicht am Domainnamen.** Das ist keine Feinheit, sondern eine teuer
gelernte Regel: eine Sperre am Hostnamen kippt bei einer Domainänderung lautlos — in beide
Richtungen. Der Hostname darf nur als *zusätzlicher* Gürtel wirken, nie als Mechanismus.

**Kreuzprobe.** Vercel setzt beim Bauen eine eigene Kennung der Umgebung. Widersprechen sich
beide Signale — etwa „Vorschau" laut Vercel, aber `produktion` laut Schalter — **bricht der
Bau ab**. Ein roter Bau ist ein besseres Ergebnis als ein stiller Fehlgriff in beide
Richtungen: keine Vorschau mit echtem Tracking, und keine Produktion ohne.

**CRM-Anbindung.** Außerhalb der Produktion wird nicht gesendet. Zwei Gürtel:

1. Ein Riegel in der gemeinsamen Sendefunktion, die es bereits gibt (`src/lib/hubspot.ts`).
   Sie liefert eine Attrappe-Antwort, legt die vollständige Nutzlast im Browserspeicher ab
   und schreibt eine Konsolenzeile. Der Entwickler sieht den kompletten Ablauf — Ladezustand,
   Weiterleitung, Danke-Seite — nur geht nichts hinaus. Ein Zusatz in der Adresse erzwingt
   den Fehlerfall, damit auch der begehbar bleibt.
2. Eine Textersetzung beim Bauen, die im Nicht-Produktionsbau die vier echten Ziele durch
   eine ungültige Adresse ersetzt. Damit kann ein Vorschaubau die echten Ziele nicht einmal
   *nennen* — auch dann nicht, wenn jemand später eine zehnte Sendestelle baut und den
   Riegel vergisst.

**Was ausdrücklich nicht angefasst wird:** `src/lib/conversion.ts`. Dort steht eine
Nicht-Anfassen-Zusicherung, an der ein Auslöser im Tag-Container hängt. Ein Meldevorgang pro
Absenden, gleicher Name, gleiche Reihenfolge — in jeder Umgebung. Der einzige Unterschied
außerhalb der Produktion: es hört niemand zu.

> **Warum die Sendeadressen wörtlich im Code stehen bleiben und nicht in eine zentrale
> Tabelle wandern.** Der Prüfer `scripts/scan-formulare.mjs` findet die Sendestellen, indem
> er den Quelltext nach diesen Adressen durchsucht, und leitet daraus Name und Fundort ab.
> Diese Inventur ist der Nenner für `scripts/gate-deckung.mjs` — das Gate, das den teuersten
> Ausfall dieses Projekts gefunden hat. Wer die Adressen zentralisiert, macht aus neun
> Sendestellen eine und zerstört damit genau die Prüfung, die verhindert, dass ein Formular
> monatelang unbemerkt ins Leere sendet. **Bequemlichkeit an dieser Stelle wäre teuer.**

**Sichtbarer Hinweis.** Außerhalb der Produktion ein Balken am unteren Rand: „TESTUMGEBUNG —
Formulare gehen nicht ins CRM". Als Bauteil ohne eigenes Programm, mit einer Sicherung im
Kopf: Landet es je in einem Produktionsbau, **bricht der Bau ab**, statt es auszuliefern.
Vier Sperren, keine davon Konvention:

1. Die Entscheidung fällt beim Bauen — im Produktionspaket existieren die Bytes nicht.
2. Kein Programmcode, der es nachträglich einblenden könnte.
3. Die Sicherung im Kopf, siehe oben.
4. Das Gate prüft beide Richtungen.

Unten statt oben, damit es die Bildaufteilung nicht verschiebt und die vorhandene Sichtprüfung
der Anzeigenseiten denselben Ausschnitt misst wie bisher.

**Das Gate.** `scripts/gate-umgebung.mjs` baut zweimal — erst Vorschau in ein eigenes
Verzeichnis, dann Produktion. Die Reihenfolge ist zwingend: Der **letzte** Bau ist der, den
alle folgenden Prüfer messen. Damit ersetzt das Gate den bisherigen Bau-Schritt im
Sammelbefehl; die Zahl der Bauläufe steigt von eins auf zwei, nicht auf drei.

Geprüft werden **beide Richtungen**:

| | Produktionsbau | Vorschaubau |
|---|---|---|
| Tag-Container | in 63 von 65 Seiten, in genau 1 Programmdatei | **0 ×** |
| CRM-Kennungen | alle vier vorhanden | **0 ×** |
| Attrappe-Adresse | 0 × | in mindestens 8 Bündeln (positiver Beleg, dass die Ersetzung lief) |
| Testumgebungs-Balken | 0 × | in jeder Seite außer den zwei bekannten Ausnahmen |

**Selbstprüfung:** Findet das Gate zu wenige Dateien, meldet es „konnte nicht laufen"
(Code 1), **nicht** „alles in Ordnung" (Code 0). Ein Gate, das nichts gefunden hat, ist
ungeprüft, nicht grün.

**Und die harte Vorgabe: kein `grep`.** Gelesen wird jede Datei ausdrücklich als Text.
Begründung siehe methodische Vorbemerkung — `grep` überspringt sechs der Seiten stillschweigend.

**Nachweis, dass das Gate etwas taugt.** Es wird **zuerst allein** gebaut, ohne jede Reparatur,
und muss auf dem unveränderten Stand **rot** werden. Diese Ausgabe wird wörtlich festgehalten,
bevor eine Zeile Reparatur fällt. Bleibt es grün, misst es die falsche Größe — und dann wird
nicht weitergearbeitet, egal wie sauber es aussieht.

**Der rückwärts riskante Schritt.** Alle Teilschritte lassen sich zurücknehmen, bis auf einen:
das Setzen der Variablen in den Vercel-Einstellungen. Dieser Zustand liegt **außerhalb** des
Repositories. Eine Rücknahme des Codes stellt ihn nicht zurück — schlimmer: sie stellt die
heutige Lage wieder her, ohne dass etwas rot wird, weil das Gate mit zurückgenommen würde.
Gegenmaßnahme ist die Reihenfolge: **Variablen setzen, bevor zusammengeführt wird**, und das
Gate in einem eigenen, früheren Schritt — damit eine Rücknahme der Reparatur es stehen lässt
und es sofort wieder rot wird.

### Baustein 2 — Die scharfen Kanten schließen

**Behebt:** A-9 · **Aufwand:** ~1 halber Tag · **Kosten:** 0 €

- `.gitignore`: `.env*` mit einer Ausnahme für die Beispieldatei, dazu `.vercel/`.
- Wächter: `permissions: contents: read` und eine Gleichzeitigkeitsgrenze.
- Die Zertifikats-Umleitung in `vercel.json` entfernen.
- Die zwei nur lokal liegenden Commits hochladen.
- Fehlermeldungen des Wächters auf eine Firmenadresse legen.

### Baustein 3 — Die Schlüssel-Bremse

**Behebt:** A-9, A-4 · **Aufwand:** ~1 halber Tag · **Kosten:** 0 €

Ein Schlüssel-Scanner als zusätzlicher Prüfschritt in der CI, eine `.env.example`, die alle
benötigten Zugänge **dem Namen nach** auflistet, und eine Prüfung vor jedem Commit.

Letztere ohne neue Fremdbibliothek — als schlichtes Verzeichnis mit Prüfskripten, das ein
Einrichtungsbefehl bekannt macht. Das passt zur Bauart dieses Projekts, das bewusst auf
schwere Zusatzwerkzeuge verzichtet und den Browser direkt anspricht.

## Welle 2 — Anknüpfbarkeit

*Der Teil, der aus „es funktioniert" ein „man kann daran arbeiten" macht.*

### Baustein 4 — Ein Einstieg, der trägt

**Behebt:** A-4 · **Aufwand:** ~2 halbe Tage · **Kosten:** 0 €

Eine `README.md` als Startpunkt mit einem **Boot-Manifest**: die exakte Lesereihenfolge für
jemanden, der neu dazukommt. Erste, zweite, dritte Datei. Ziel: in zehn Minuten arbeitsfähig.

Dazu `CONTRIBUTING.md` (wie eine Änderung durchläuft), `SECURITY.md` (wohin eine
Sicherheitsmeldung geht, was auf keinen Fall ins Repository darf), `LICENSE` (proprietär —
heute ist die Rechtslage schlicht undefiniert).

Und: die **Arbeitsregeln ins Repository**. Sie liegen heute ausschließlich in einer Datei auf
einem einzelnen Rechner. Wer nur das Repository klont, sieht die Artefakte, aber nie die
Regel dahinter.

### Baustein 5 — Laufzeit festnageln und ein Doktor-Befehl

**Behebt:** A-5 · **Aufwand:** ~1 halber Tag · **Kosten:** 0 €

`.nvmrc`, `engines` und die Angabe des Paketwerkzeugs — damit lokal, CI und Auslieferung
dieselbe Laufzeit benutzen.

Dazu ein Befehl `npm run doktor`, der vor dem Arbeiten sagt, ob die Maschine bereit ist:
richtige Laufzeitversion, Browser gefunden, Zugangsdatei vorhanden, benötigte Ports frei,
Auslastung und Auslagerungsspeicher im grünen Bereich, Rückstand zum Server. Ein Befehl, eine
Antwort — statt fünf Fehlermeldungen an fünf verschiedenen Stellen.

> Das ist mehr als Bequemlichkeit. Ein Messwert von einer überlasteten Maschine ist kein
> Messwert. In einem anderen Projekt galt eine Testsammlung acht Tage lang als defekt und
> wurde durch zwei Übergaben gereicht — bis sich zeigte, dass nicht der Code rot war, sondern
> der Rechner überlastet.

### Baustein 6 — Den Prüfstand vom Rechner lösen

**Behebt:** A-6 · **Aufwand:** ~2 halbe Tage · **Kosten:** 0 €

Eine zentrale Stelle, die den Browser findet — für alle drei Betriebssysteme und mit einer
Möglichkeit, den Pfad selbst zu setzen. Freie Ports vom Betriebssystem erfragen statt acht
feste zu belegen. Aufrufnamen für die fünf namenlosen Skripte. Absolute Pfade heraus.

Danach kann ein zweiter Mensch den vollständigen Prüfstand fahren — und zwei Arbeitskopien
stören sich nicht mehr.

### Baustein 7 — Eine gemeinsame Stilgrenze

**Behebt:** A-7 · **Aufwand:** ~1,5 halbe Tage · **Kosten:** 0 €

ESLint, Prettier und `.editorconfig`, dazu ein eigener Prüfschritt in der CI. Damit ist
Formatierung kein Diskussionsthema mehr und erzeugt keine Konflikte.

Das Typen-Gate wird **nicht** aufgerissen — das würde es unbrauchbar machen. Stattdessen wird
der **heutige Zählstand eingefroren**: die aktuelle Befundzahl wird festgeschrieben und darf
nur noch sinken. So schützt das Gate ab sofort den Bestand, ohne dass jemand erst hundert
Altfälle abarbeiten muss.

### Baustein 8 — Die lebende Statusseite

**Behebt:** A-4 · **Aufwand:** ~2 halbe Tage · **Kosten:** 0 €

Eine feste Seite `docs/STATUS.html`, die bei jeder inhaltlichen Änderung neu gebaut wird.
Das Prinzip, ohne das so eine Seite binnen einer Woche lügt: **Messwerte automatisch, Urteil
von Hand.** Zahlen werden gemessen und eingesetzt, nie getippt. Was sie bedeuten, schreibt
ein Mensch.

Wichtigster Abschnitt ist nicht die Funktionsliste, sondern **„Kann ein Nutzer …?"** — echte
Nutzerwege mit Ampel. Ein Baustein kann fertig sein und der Weg trotzdem im Nichts enden.

Die Messdaten liegen bereits vor (`research/healthcheck/data/`), und ein funktionierendes
Muster nach genau diesem Prinzip existiert im Projekt schon
(`scripts/build-funnel-landkarte.mjs` — „keine Zahl von Hand, fehlen die Messdaten, wird
keine Seite geschrieben"). Es fehlt nur die Zusammenführung.

## Welle 3 — Zusammenarbeit und Bestand

*Hier fällt Geld an, und hier braucht es Entscheidungen des Inhabers.*

### Baustein 9 — Organisation, Zweigschutz und Freigabepflicht

**Behebt:** A-2 · **Aufwand:** ~1 halber Tag · **Kosten:** 4 $/Person/Monat

Das Repository zieht in eine **Organisation** im Team-Tarif um. Erst das schaltet auf einem
privaten Repository frei:

- **Zweigschutz auf `main`**: kein direktes Schreiben, kein erzwungenes Überschreiben.
- **Änderungen laufen über einen Antrag**, der angesehen werden muss.
- **Der Wächter wird zur Bedingung**: rot heißt, es lässt sich nicht zusammenführen.
- **Rollen pro Person**, einzeln entziehbar — statt eines Alles-oder-nichts-Kontos.
- Ein Protokoll darüber, wer was geändert hat.

Dazu `CODEOWNERS`, eine Antragsvorlage mit Prüfliste und Dependabot für Sicherheitsupdates.

**Der Nebeneffekt für den Inhaber ist der wichtigere:** Eine Organisation gehört der Firma,
nicht einer Person. Das löst A-3 auf der Code-Seite.

### Baustein 10 — Die Auslieferung ordnen

**Behebt:** A-3 · **Aufwand:** ~1 halber Tag · **Kosten:** siehe Teil C

- Klären, welchem Konto das Produktionsprojekt tatsächlich gehört, und die widersprüchlichen
  Angaben in der Dokumentation korrigieren.
- Der Inhaber wird Eigentümer, Mitarbeitende bekommen abgestufte Rechte.
- Das Projekt im Repository ausdrücklich verknüpfen — damit kein Befehl mehr im falschen
  Konto landen kann.
- **Vorschau-Adressen pro Änderung**, geschützt durch die eingebaute Anmeldung. Die ist in
  allen Tarifen enthalten und kostet nichts. Vorschau-Adressen werden zudem von Suchmaschinen
  standardmäßig nicht aufgenommen.
- Der Produktions-Auslieferung einen Riegel vorschalten.

> **Reihenfolge ist hier alles:** Vorschau-Adressen ohne Baustein 1 wären eine
> Verschlechterung, keine Verbesserung — jede Vorschau würde echte Kontakte und echte
> Conversions erzeugen. Erst der Schalter, dann die Vorschauen.

### Baustein 11 — Design-Prüfer, Dokumentation, Notfall

**Behebt:** A-8, A-4, A-9 · **Aufwand:** ~3 halbe Tage · **Kosten:** 0 €

- **Prüfer für den Design-Standard**: Kontrast, Textalternativen bei Bildern, verbotene
  Animations-Eigenschaften, Farbwerte aus der zentralen Sammlung statt am Element.
  Jeder neue Prüfer muss zuerst einen **gemeldeten** Mangel finden, sonst misst er das
  Falsche — die ~40 Kontraststellen sind der vorhandene Prüffall.
- **Dokumentation konsolidieren**: `PERSOS_STANDARD.md` korrigieren oder als überholt
  kennzeichnen, die Netlify-Beispieldateien entfernen, den Bewertungs-Abruf endlich
  installieren, ungenutzte Einträge aus der Inhaltssicherheitsrichtlinie entfernen.
- **Notfall**: Die Rücknahme einmal **üben** statt sie nur zu beschreiben. Ein Zugangs-Tresor
  für die Schlüssel. Ein Blatt „wer kommt woran, wenn Shawn ausfällt".

---

# Teil C — Was es kostet

Alle Preise am 8. September 2026 an der Quelle geprüft, netto, ohne Steuer.

| Posten | Preis | Quelle |
|---|---|---|
| **GitHub Team** — Zweigschutz auf privaten Repositories, Rollen, Protokoll, 3.000 Automatenminuten (heute 2.000), 2 GB Speicher | **4 $ pro Person und Monat** | [github.com/pricing](https://github.com/pricing) |
| GitHub Free (heutiger Stand) | 0 $ — **kein** Zweigschutz auf privaten Repositories | ebd. |
| **Vercel Pro** | **20 $ pro Entwicklersitz und Monat**; reine Betrachter kostenlos; 20 $ Nutzungsguthaben enthalten | [vercel.com/pricing](https://vercel.com/pricing) |
| Vercel Hobby | 0 $ — **ausdrücklich nur für nicht-kommerzielle, private Nutzung** | [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) |
| Schutz der Vorschau-Adressen | **0 $ — in allen Tarifen enthalten** | [Deployment Protection](https://vercel.com/docs/deployment-protection) |
| Passwortschutz für Vorschauen | 150 $/Monat — **wird nicht gebraucht** | ebd. |
| ESLint, Prettier, Schlüssel-Scanner, Dependabot | 0 $ | quelloffen |

## Die eine offene Kostenfrage

**Auf welchem Vercel-Tarif läuft die Website?** Ich konnte es nicht feststellen, weil das
Werkzeug auf diesem Rechner an einem fremden Konto angemeldet ist (A-3). Die Frage ist
trotzdem wichtig:

> Der kostenlose Hobby-Tarif ist laut Vercels eigenen Nutzungsbedingungen **ausschließlich
> für nicht-kommerzielle, private Projekte** vorgesehen. Jede kommerzielle Nutzung verlangt
> Pro oder Enterprise.

Eine Website, die Bewerbungen und Kundenanfragen für eine GmbH einsammelt und über bezahlte
Anzeigen beworben wird, ist kommerziell. Läuft sie heute auf Hobby, ist das ein Verstoß gegen
die Nutzungsbedingungen — mit dem Risiko einer Abschaltung ohne Vorlauf. **Das ist keine
Behauptung über den Ist-Zustand, sondern eine Frage, die am Konto zu klären ist.** Sie sollte
unabhängig von diesem Konzept beantwortet werden.

## Gesamtbild

| Szenario | GitHub | Vercel | Summe |
|---|---|---|---|
| Nur Shawn, Vercel bereits auf Pro | 4 $ | 0 $ zusätzlich | **4 $/Monat** |
| Nur Shawn, Vercel muss auf Pro | 4 $ | 20 $ | **24 $/Monat** |
| Shawn + zwei Mitwirkende, Vercel auf Pro | 12 $ | 20 $ (Betrachter frei) | **32 $/Monat** |

Zum Vergleich: Ein einziger Tag Fehlersuche an verdorbenen Conversion-Daten kostet mehr als
ein Jahr dieser Beträge.

**Arbeitszeit:** rund 17 halbe Tage über alle elf Bausteine, geschätzt. Welle 1 allein —
das Sicherheitsnetz — sind etwa 5 halbe Tage und beseitigt das teuerste Risiko.

---

# Teil D — Was dieser Vorschlag NICHT löst

Ehrlichkeit an dieser Stelle ist wichtiger als Vollständigkeit des Versprechens.

1. **Die Produktionsseite bleibt auch unter der technischen Vercel-Adresse erreichbar** und
   trägt dort dasselbe Tracking. Das ist unverändert gegenüber heute, aber es wird bewusst
   so stehen gelassen: eine Abfrage im Tag-Loader würde die ausgelieferten Bytes der
   Produktion verändern, und die sollen sich nicht ändern.
2. **Der Schalter schützt den Bau, nicht den Tag-Container.** Wer den Vorschaumodus des
   Tag-Werkzeugs auf der echten Domain benutzt, feuert weiterhin echte Conversions. Das ist
   eine Einstellung im Tag-Container, keine Sache des Quellcodes.
3. **Serverseitige Prüfskripte umgehen jeden Schalter im Browser.** Zwei Skripte sprechen mit
   dem Zugangsschlüssel direkt mit dem CRM. Sie sind gekennzeichnet und verlangen eine
   ausdrückliche Bestätigung — aber ein Schalter im Browser erreicht sie nicht.
4. **Ein Vorschaubau wird nie im Browser geprüft.** Das Gate beweist die Abwesenheit
   bestimmter Zeichenketten. Ob sich die Attrappe wirklich verhält wie der echte Weg, sagt
   damit niemand. Das ließe sich schließen, ist aber bewusst nicht Teil des ersten Schritts —
   sonst wächst der Prüfstand schneller als das Vertrauen in ihn.
5. **Ein echter Interessent auf einer Vorschau-Adresse verliert seine Anfrage.** Der Balken
   sagt es, aber ein Fremder liest ihn nicht. Die eigentliche Antwort ist der Zugangsschutz
   für Vorschauen aus Baustein 10.
6. **Die Vercel-Variablen sind nicht versioniert.** Wer sie in der Oberfläche ändert,
   hinterlässt keine Spur im Repository. Die Kreuzprobe fängt die zwei gefährlichsten
   Vertauschungen ab — mehr nicht.
7. **Nichts hindert jemanden daran, lokal mit dem Produktionsschalter zu bauen.** Das ist
   Absicht — der Prüfstand braucht es — und damit auch missbrauchbar.
8. **Zwei Annahmen über die Bauwerkzeuge** (dass der Minifizierer den toten Zweig entfernt
   und dass die Variable auch in ausgelagerte Skripte gelangt) sind maschinell geprüft, aber
   ein Werkzeug-Update kann sie brechen. Dann wird es rot, nicht still — mehr lässt sich
   nicht zusichern.
9. **Der Zustimmungs-Standardwert läuft überall weiter.** In den Entwicklerwerkzeugen einer
   Vorschau sieht das aus wie funktionierendes Tracking. Wer das für einen Beweis hält, irrt
   sich, und das steht nirgends auf dem Bildschirm.

---

# Teil E — Was nur der Inhaber entscheiden kann

| # | Frage | Empfehlung |
|---|---|---|
| 1 | **GitHub Team** für 4 $/Person/Monat? | **Ja.** Ohne ihn bleibt „niemand macht etwas kaputt" eine Absprache statt eines Riegels. Es ist der billigste wirksame Schutz im ganzen Vorschlag. |
| 2 | **Auf welchem Vercel-Tarif läuft die Website?** | Am Konto nachsehen. Läuft sie auf Hobby, muss sie auf Pro — der kostenlose Tarif erlaubt keine kommerzielle Nutzung. |
| 3 | **Wem gehören die Konten?** (GitHub, Vercel, HubSpot, Google Ads) | Der Firma, nicht einer Person. Heute hat der Inhaber keinen Zugang zum eigenen Quellcode; fällt Shawn aus, kommt niemand an die Website. |
| 4 | **Firmen-Mailadresse für Warnmeldungen?** | Ja. Der Wächter kann heute fehlerfrei Alarm schlagen, ohne dass es jemand liest. |
| 5 | **Wie soll ein Formular in der Testumgebung reagieren?** | Gar nicht senden und Erfolg anzeigen. Ein zweites CRM-Formular würde eine zweite, ungeprüfte Anbindung schaffen, um eine geprüfte zu schützen. |
| 6 | **Die 45 Testkontakte im CRM** (Vorname `ZZTEST`, `PROBE`, `Pflichtfeld-*`) | Löschen. Danach verhindert Baustein 1, dass neue entstehen. |

---

## Reihenfolge, kurz

1. **Welle 1** braucht keine Freigabe und kostet nichts — sie kann sofort beginnen.
2. **Welle 2** macht das Projekt anschlussfähig; ebenfalls ohne Kosten.
3. **Welle 3** braucht die Entscheidungen 1–3 aus Teil E.

**Der einzige harte Reihenfolgezwang:** Baustein 1 kommt vor Baustein 10. Vorschau-Adressen
ohne Umgebungs-Schalter wären eine Verschlechterung.

---

## Herkunft der Angaben

Erhoben am 7. und 8. September 2026 durch: drei parallele Lesedurchläufe über das Repository
(Bau-Kette, Sicherheit und Git-Historie, Dokumentation), einen Architektur-Entwurf für
Baustein 1, sowie eigene Abfragen (`gh api`, `vercel whoami`, `git`, Auszählung des gebauten
Pakets mit Node). Preise an den verlinkten Quellen geprüft.

**Nicht geprüft und als solches gekennzeichnet:** der Vercel-Tarif, die Node-Version bei
Vercel, der Stand des Tag-Containers (zuletzt dokumentiert Mai 2026), und die aktuelle
Leistungsbewertung der Seite — die zuletzt genannte Zahl hat `docs/OFFEN.md` selbst für
unbelegt erklärt.

---
---

# Anhang A — Bauplan für Baustein 1

> Dieser Anhang ist die Umsetzungsvorlage. Er gehört nicht in die Unterlage für den Inhaber
> und ist für die Person gedacht, die Baustein 1 tatsächlich baut. Alles hier ist am Repo
> gemessen, nicht angenommen — die Messwerte stammen vom Auslieferungspaket vom
> 6. September 2026, 16:18 Uhr.

## A.1 Vier Messbefunde, die den Entwurf tragen

**Befund 1 — Das Tag-Snippet steht NICHT im HTML.** Beide Layouts benutzen ein nacktes
`<script>` ohne `is:inline`. Astro lagert das aus. Im Bau steht an der Stelle nur ein
leeres Kommentarpaar; der Code liegt in `dist/_astro/hoisted.*.js` — zusammen mit dem
Zustimmungs-Standardwert, und dort in **umgekehrter Reihenfolge** (erst der Tag-Loader,
dann `consent default`). Die Reihenfolge hält heute nur, weil der `head-datalayer`-Slot
`is:inline` trägt und damit vor dem ausgelagerten Modul läuft.

**Folge für den Bau:** `{bedingung && <script>}` funktioniert hier **nicht**. Astro sammelt
ausgelagerte Skripte aus dem Modulgraphen, nicht aus dem Renderpfad. Das Repo weiß das
bereits — in `BaseLayout.astro` steht beim Loader-Skript die Warnung, dass `is:inline`
Pflicht ist, sonst lagert Astro es aus.

**Befund 2 — `grep` misst diesen Ordner falsch.** Siehe methodische Vorbemerkung. Das Gate
liest mit `readFileSync(pfad, 'utf8')`.

**Befund 3 — Der Ist-Stand als Messlatte** (mit Node gezählt):

| | Wert |
|---|---|
| HTML-Dateien | 65, davon **63** mit der Tag-ID |
| erklärte Ausnahmen | `links/index.html` (eigenes Markup ohne Layout), `vorschau-danke.html` (nach dem Bau geschrieben) |
| JS-Dateien | 114, davon **genau 1** mit der Tag-ID |
| Bündel mit CRM-Kennungen | **8** — Quiz Pflegekraft · Quiz Einrichtung · Karriere · Kontakt (zwei Kennungen) · QuickApply · Recruiting · FuerKliniken · LeistungAnfrage |

**Befund 4 — Der Prüfstand baut nicht selbst.** `verify-quiz-flows.mjs` bricht ab, wenn
`dist/` fehlt oder älter ist als `src/`. Gebaut wird in `scripts/vorflug.mjs` und im
Wächter. Der Prüfstand erbt also, was der letzte Bau erzeugt hat — **das ist die Stelle,
an der ein Umgebungsschalter den Prüfstand lautlos entwerten könnte.**

## A.2 Die Variable

`PUBLIC_PERSOS_UMGEBUNG` ∈ `produktion` | `vorschau` | `lokal`.

- **Das `PUBLIC_`-Präfix ist Pflicht, nicht Geschmack.** Astro setzt den Präfix-Filter auf
  `PUBLIC_`; nur so präfigierte Variablen werden in Browser-Bündeln textuell ersetzt. Ohne
  Präfix erreicht der Schalter die neun React-Komponenten nie.
- **Kein `astro:env`.** Installiert ist Astro 4.16.19, dort liegt das noch hinter einem
  Experimentalflag mit anderer Schnittstelle. Eine Sperre gehört nicht an ein Experiment.
- **Werte aus der Vercel-Oberfläche kommen an.** Das Bauwerkzeug liest erst die Dateien und
  überschreibt sie **danach** aus der Prozessumgebung. Damit funktioniert sowohl die
  Projekteinstellung als auch ein Aufruf mit vorangestellter Variable auf der
  Kommandozeile — Letzteres braucht das Gate.

## A.3 Verhalten je Umgebung

| | **Produktion** | **Vorschau** | **lokal** | **Prüfstand** |
|---|---|---|---|---|
| Schalterwert | `produktion` (Vercel-Bereich *Production*) | `vorschau` (Bereich *Preview*) | `lokal` (aus `.env.development`, eingecheckt) | **`produktion`** — setzt das Gate selbst |
| Tag-Container | **ja**, byte-gleich zu heute | **nein** — kein Skript, kein `noscript`, kein Preconnect; die ID kommt 0× vor | nein | **ja**, wie Produktion; Google-Beacons bricht der Prüfstand ohnehin ab |
| CRM-Ziel | echte Adressen | **kein Request**, Attrappe-Antwort; im Bau steht `attrappe.invalid` | wie Vorschau | **echte Adresse**, vom Prüfstand abgefangen |
| Zustimmungs-Banner | unverändert | unverändert | unverändert | unverändert |
| Sichtbarer Hinweis | **nie** — das Markup existiert im Bau nicht | Balken „TESTUMGEBUNG" | derselbe Balken | nein |
| Suchmaschinen | wie bisher je Seite | zusätzlich global `noindex` | `noindex` | wie Produktion |
| Meldung beim Absenden | 1 × | 1 × (identisch, hört nur niemand zu) | 1 × | 1 × — das misst der Prüfstand |

## A.4 Die eine begründete Ausnahme

**Genau zwei Stellen dürfen die Variable roh lesen, statt die Kapsel zu benutzen:** die
beiden ausgelagerten Tag-Skripte in den Layouts.

Grund: Das Bündelwerkzeug faltet keine Konstanten über Moduldateien hinweg. Ein Import aus
`umgebung.ts` bliebe als echte Abfrage im Bündel stehen — und damit bliebe auch die Tag-ID
im Vorschaubau. Nur die **textuelle** Ersetzung im selben Modul (`"vorschau" === "produktion"`
→ `false`) lässt den toten Zweig verschwinden.

Praktisch: `if (import.meta.env.PUBLIC_PERSOS_UMGEBUNG === 'produktion')` direkt vor die
bestehende Funktion setzen, **ohne** `is:inline`, **ohne** Umbau auf eine eigene Komponente.
`if (true) X;` wird zu `X;` gefaltet — und der ausgelagerte Chunk **muss danach denselben
Namen tragen wie vorher**. Das ist der schärfste verfügbare Prüfpunkt dafür, dass sich an
der Produktion nichts geändert hat.

**Der Zustimmungs-Standardwert bleibt in allen Umgebungen unangetastet.** Ohne Tag-Container
sind die Meldungen ohnehin wirkungslos, und jede Änderung dort riskiert genau die
Reihenfolge, die nicht angefasst werden darf.

Die übrigen Vorkommen je Layout (Preconnect, `noscript`-Rahmen, ein HTML-Kommentar, der
DNS-Hinweis aufs CRM, die Suchmaschinen-Zeile) sind gewöhnliches Markup und lassen sich
normal bedingt rendern.

> **Ein bewusst in Kauf genommener Unterschied in der Produktion:** Ein HTML-Kommentar
> verschwindet (−84 Byte je Seite), weil er zu einem Astro-Kommentar wird. Die Randbedingung
> lautet „dieselben Skripte, dieselben Requests, dieselbe Reihenfolge" — ein Kommentar ist
> keines davon. Das Projekt hat für dieselbe Abwägung schon einen Präzedenzfall.

## A.5 Der Nenner ist heilig

Die neun Sendestellen behalten ihre **wörtliche Adresse**. `scan-formulare.mjs` findet sie
per Suchmuster je Datei und liest Name, Anzeigename und Fundort daraus ab — und liest die
Feldliste in einem **Fenster von rund 2.600 Zeichen ab dem Treffer**.

Ersetzt wird deshalb **nur der Sendeaufruf**, über eine Funktion in `src/lib/hubspot.ts`
(die Datei existiert bereits und ist der richtige Ort). Der Aufruf wird dadurch kürzer, nicht
länger — das Fenster bleibt also ausreichend.

**Wenn `scan-formulare.mjs` nach dem Umbau weniger als neun Sendestellen meldet oder die
Deckung unvollständig wird: NICHT das Prüfskript aufweiten.** Stattdessen den Aufruf am
Formular kompakter halten. Wer den Nenner dehnt, dehnt später auch die Deckung — und dann
ist das Gate wieder blind.

## A.6 Der Rot-Beweis, bevor repariert wird

Das Gate ist die **einzige** neue Datei im ersten Schritt. Auf dem unveränderten Stand muss
es mit Code 2 enden und sinngemäß melden:

```
▶ Vorschaubau (PUBLIC_PERSOS_UMGEBUNG=vorschau) …
❌ Tag-ID steht 63× in HTML und 1× in JS — erwartet: 0×
❌ 4 von 4 echten CRM-Kennungen im Vorschaubau — erwartet: 0
❌ "attrappe.invalid" 0× — die Ersetzung ist nicht gelaufen
❌ "TESTUMGEBUNG" 0× von 63 erwarteten Seiten
   4 Abweichung(en). Ein Vorschau-Deploy würde echte Conversions feuern.
```

Diese Ausgabe kommt **wörtlich in die Commit-Nachricht** des Gate-Schritts. Damit steht der
Beleg unveränderlich in der Historie, vor der Reparatur, und ist jederzeit reproduzierbar.

Die Gegenrichtung wird nach Schritt 2 bewiesen: Ein von Hand aus dem Layout entfernter
`noscript`-Rahmen muss die Produktionsprüfung von 63 auf 62 fallen lassen. Zeigt das Gate
das nicht, prüft es nur eine Richtung und ist die halbe Sicherheit, für die man es hält.

## A.7 Migrationsreihenfolge

| Schritt | Was entsteht | Prüfpunkt | Entschiedener Fehlerfall |
|---|---|---|---|
| **0** | Nur das Gate. Kein Umbau. | Gate endet mit **Code 2** und der Ausgabe aus A.6 | **Endet es mit 0**, misst es nichts. Nicht weiterarbeiten — prüfen, ob der zweite Bauordner wirklich entstanden ist und ob als Text gelesen wird. Ein grünes Gate auf dem kaputten Stand ist schlimmer als gar keins. |
| **1** | Schalter + Kapsel, noch nichts geschaltet | Produktionsbau unverändert: derselbe Chunk-Name, weiterhin 63/65 und 1/114 | Ändert sich der Chunk-Name, hat etwas den Modulgraphen berührt. Zurückrollen, die Kapsel **nicht** ins Layout importieren, bevor Schritt 2 dran ist. |
| **2** | Tag-Container außerhalb der Produktion aus | Produktionsbau: Chunk heißt **noch genauso**, 63/65. Vorschaubau: 0× | Heißt der Chunk anders, die beiden Chunks vergleichen. Ist der Rest gleich, gilt: **Verhaltensgleichheit schlägt Byte-Gleichheit** — dann wird der Unterschied dokumentiert, nicht versteckt. |
| **3** | CRM: Sendefunktion + Ersetzung beim Bauen | `scan-formulare.mjs` meldet weiterhin **9 Sendestellen, Deckung vollständig**; Deckungs-Gate grün; Formularprüfung unverändert | Meldet es weniger als 9: **nicht** das Prüfskript aufweiten, siehe A.5 |
| **4** | Sichtbarer Balken | Produktionsbau 0×, Vorschaubau 63/65. Sichtprüfung der Anzeigenseiten unverändert grün | Erscheint der Balken im Produktionsbau, hätte die Sicherung im Kopf anschlagen müssen — sie wurde also entfernt. Sofort zurückrollen. |
| **5** ⚠ | Umgebungen scharfstellen (Vercel-Variablen, Wächter, Sammelbefehl) | Nach dem Deploy gegen die **echte Adresse** messen, nicht gegen die Deploy-Ausgabe. Auf einer Vorschau: Balken sichtbar, im Netzwerk weder Google noch CRM | Fehlt die Variable im Produktionsbereich oder ist sie vertippt, **bricht der Bau ab** (Kreuzprobe). Das ist der gewollte Fehlerfall: lieber kein Deploy als eine Produktion ohne Tracking und ohne CRM. |

### Warum Schritt 5 der rückwärts riskante ist

Alle anderen Schritte sind eine Rücknahme im Code und ein neuer Bau. Schritt 5 verlagert
Zustand **aus dem Repository heraus** in die Vercel-Einstellungen. Eine Rücknahme des Codes
holt ihn nicht zurück — schlimmer: Sie stellt die heutige Lage wieder her, **ohne dass etwas
rot wird**, weil das Gate mit zurückgenommen würde.

Zwei Gegenmaßnahmen, beide zwingend:

1. **Variablen setzen, bevor zusammengeführt wird.**
2. **Das Gate in einem eigenen, früheren Schritt** — damit eine Rücknahme der Reparatur es
   stehen lässt und es sofort wieder rot wird.

## A.8 Was am Ende gilt

Der Prüfstand baut ab dann ausdrücklich mit dem **Produktionsschalter** und misst damit
weiterhin genau das Paket, das ausgeliefert wird — echte Adresse, echte Nutzlast, echte
Auswertung. Seine Dichtheit kam noch nie vom Bauschalter, sondern vom Abfangen im Browser.

**Der Bauschalter schützt die Menschen, die auf einer Vorschau landen. Der Prüfstand schützt
die Produktion.** Zwei Werkzeuge, zwei Aufgaben — keines schwächt das andere.
