# Handoff 21.09.2026 — Form C, Berufsgruppe und der offene MFA-Auftrag

> Geschrieben am 26.09.2026, Sitzung vom 21.09.2026.
> **Dieser Handoff ist NICHT der Einstieg ins Projekt.** Der aktuelle Einstieg ist
> `docs/HANDOFF-2026-09-26-pflegefachkraft-seite.md` (Worktree `~/dev/persos-pflegefachkraft`,
> Branch `feat/pflegefachkraft-berlin`). Dieses Dokument deckt genau ein Thema ab:
> die Berufsgruppen-Auswahl in HubSpot Form C und den unerledigten MFA-Auftrag.

## Auftrag und Ergebnis

**Auftrag:** „MFA — Medizinische Fachangestellte" als zweite Auswahl (nach Pflegekraft) in die
Berufsgruppe aller Formulare aufnehmen. Sonst nichts ändern, nichts brechen.

**Ergebnis: nicht umgesetzt.** Der Auftrag ist in HubSpot blockiert (siehe Blocker). Während der
Prüfung kam ein Zwischenfall dazwischen, der den Rest der Sitzung bestimmt hat.

## Der Zwischenfall (und was daran wirklich kaputt ist)

Der Owner hat im HubSpot-Formular-Editor von **Form C — Fachkraft Bewerbung**
(`d071da07-8431-47a8-a70a-176478604cd4`) das Feld „Berufsgruppe" versehentlich durch ein leeres
**„Optionsfeld"** mit „Option 1 / Option 2" ersetzt.

**Befund, viermal über zwei Schnittstellen gemessen (v2 und v3), zuletzt am 26.09.2026:**

| | Stand |
|---|---|
| Veröffentlichte Fassung | **unverändert**, `updatedAt 2026-06-10T09:27:54Z` |
| Felder | firstname, lastname, phone, email (alle Pflicht), **berufsgruppe** (radio, Pflicht, 8 Werte), message |
| Editor-Anzeige beim Owner | leeres „Optionsfeld" statt „Berufsgruppe" |
| Kopfzeile im Editor (Screenshot) | „Gespeichert mit unveröffentlichten Änderungen" |

**Der Schaden liegt also im Entwurf, nicht in der veröffentlichten Fassung.** Die Website sendet an
die veröffentlichte Fassung; belegt durch den Echt-Lauf unten.

**Wichtig für den nächsten Chat:** Die HubSpot-API erreicht **nur die veröffentlichte Fassung**,
niemals den Entwurf im Editor. Ein Schreibvorgang über die API ist gleichbedeutend mit
Veröffentlichen — und genau das hat der Owner ausdrücklich untersagt. Der Entwurf ist deshalb
**nur im Editor** reparierbar.

Ein Versuch, die gesicherte Fassung zurückzuschreiben, wurde von HubSpot abgelehnt:

```
PATCH /marketing/v3/forms/d071da07-…  →  400
"There are too many fields in this group. A group should be no more than 3 fields."
```

Form C hat historisch **alle 6 Felder in einer Gruppe**. Beim Schreiben lässt HubSpot heute nur
noch 3 Felder je Gruppe zu. Ein Zurückschreiben ginge also nur mit veränderter Gruppierung
(je Feld eine Gruppe) — das wurde nicht gemacht. **Es wurde nichts nach HubSpot geschrieben.**

## Beweis, dass Leads ankommen — Echt-Lauf 21.09.2026

`node scripts/verify-quiz-flows.mjs --echt --base https://www.persos-personal.de`
gegen die **Live-Seite**, 15:23:51–15:28:04.

| HubSpot-Formular | Sendungen | Antwort |
|---|---|---|
| Form A — Quiz Pflegekraft | 18 | 200 |
| Form B — Quiz Einrichtung | 10 | 200 |
| **Form C — Fachkraft Bewerbung** | **11** | 200 |
| Form D — Einrichtung Anfrage | 3 | 200 |
| **gesamt** | **42** | alle 200 |

Kontakte heißen `ZZTEST` mit dem Testweg als Nachnamen
(`zztest.<weg>@funnelpruefung-persos.de`). 42 Sendungen, 41 Kontakte: der erste Quiz-Weg
`pk-gkp` wird vom Prüfer zweimal gefahren (Diagnoselauf, `verify-quiz-flows.mjs` Zeile ~846),
derselbe Kontakt hat dort zwei Einsendungen. **Die ZZTEST-Kontakte gehören gelöscht**, falls der
Owner das noch nicht getan hat; bei Form C gingen zusätzlich 11 Benachrichtigungs-Mails an die
zwei in HubSpot eingetragenen Empfänger.

Die 11 Form-C-Sendungen trugen alle eine gefüllte Berufsgruppe, u. a.
`Pflegefachkraft (3-jährig)`, `Fachpflegekraft (ITS, Beatmung, OP, Onkologie u. a.)`,
`Altenpflegefachkraft (Altenpfleger/in, AP)`, `Pflegehilfskraft mit Basiskurs`.

## Blocker / offene Owner-Entscheidungen

1. **Editor-Entwurf von Form C ist weiterhin offen.** Nur der Owner kann ihn im HubSpot-Editor
   reparieren: leeres „Optionsfeld" löschen, über `+` → **Eigenschaften** das Feld
   **„Berufsgruppe"** wieder einsetzen (es bringt seine 8 Werte selbst mit), Pflichtfeld setzen.
   **Nicht** auf „Überprüfen und aktualisieren" klicken, solange das leere Feld drin ist — das
   würde den Schaden veröffentlichen und Form C als Pflichtfeld-Formular zerstören.
2. **MFA fehlt in HubSpot.** Die Auswahlliste kennt exakt 8 Werte, MFA ist keiner davon (gemessen
   26.09.2026). Ein von der Website gesendeter unbekannter Wert wird von HubSpot **still verworfen**
   (Antwort 200, Feld leer) — belegt in `scripts/gate-hubspot-felder.mjs`. Solange die Option dort
   fehlt, darf MFA **nicht** in den Code.
3. **Wortlaut der neuen Option** ist nicht entschieden. Vorschlag: `Medizinische Fachangestellte (MFA)`,
   Position 2 direkt nach `Pflegefachkraft (3-jährig)`. Der Wortlaut muss in HubSpot und Code
   **zeichengleich** sein.
4. **Der Token in `.env` hat keinen Schema-Zugriff** (`crm.schemas.contacts.*` → 403). Optionen einer
   Kontakteigenschaft kann ich damit nicht anlegen. Kontaktdaten will der Owner ausdrücklich nicht
   freigeben — der Weg über die Eigenschaft bleibt Owner-Arbeit.

## Env-Stand

- `.env` enthält `HUBSPOT_TOKEN` (Scope `forms`): Formulare **lesen** belegt; **schreiben** ungeprüft,
  der einzige Versuch scheiterte an der Gruppengröße, nicht an fehlenden Rechten.
  `crm.schemas.contacts.*` = 403. Die Rechte selbst sind nicht abfragbar
  (`/oauth/v2/private-apps/get/access-token-info` → 404).
- Portal `26928242`. Form-GUIDs stehen in `scripts/verify-quiz-flows.mjs`.
- `scripts/verify-quiz-flows.mjs --echt --base <url>` ist der fertige Prüfer für echte Sendungen;
  ohne `--echt` fängt er alles ab und erzeugt nichts nach außen.
- Maschine am 21.09.: Load ~4 auf 8 Kernen, Swap 13,2 von 14,3 GB belegt — messbar, aber knapp.

## Anti-Carryover — was der nächste Chat NICHT tun darf

- **Nicht** die neuere Arbeit überschreiben: `docs/HANDOFF-2026-09-26-pflegefachkraft-seite.md`
  und der Worktree `~/dev/persos-pflegefachkraft` (Branch `feat/pflegefachkraft-berlin`) sind aktueller
  als dieses Dokument.
- **Nicht** die fremden, uncommitteten Änderungen im Haupt-Worktree `~/dev/persos` stagen oder
  committen: `docs/FUNNEL-LANDKARTE.html`, `research/healthcheck/data/{forms,quiz-flows}.json`,
  `docs/KONZEPT-2026-09-08-entwicklungsumgebung.md`, `docs/PERSOS-Entwicklungsumgebung-2026-09-08.pdf`,
  `docs/persos.code-workspace`, `docs/praesentation/`. Sie gehören anderen Sitzungen.
- **Nicht** per API in Form C schreiben. Das veröffentlicht.
- **Nicht** MFA in `src/lib/berufsgruppen.ts` eintragen, bevor die Option in HubSpot existiert.
- **Nicht** Klickwege in HubSpot aus dem Gedächtnis beschreiben — siehe Prozess-Learnings.

## Boot-Manifest — Lesereihenfolge für den nächsten Chat

1. `docs/HANDOFF-2026-09-21-formc-berufsgruppe-mfa.md` (dieses Dokument) — Lage und Blocker.
2. `research/healthcheck/data/formc-sicherung-2026-09-21.json` — Form C, wie sie veröffentlicht ist
   (v3-Fassung, 6 Felder, 8 Werte, zeichengenau). `…-v2.json` ist dieselbe Form über die ältere
   Schnittstelle, nützlich für Feldtypen.
3. `src/lib/berufsgruppen.ts` — die eine Wahrheit der Auswahlliste; MFA gehört an Position 2.
4. `scripts/gate-hubspot-felder.mjs` — warum ein unbekannter Wert still verschwindet, und der Prüfer,
   der das rot macht.
5. `scripts/verify-quiz-flows.mjs` — Kopfkommentar: die fünf Fallen des Prüfstands, `--echt`-Schalter.
6. `docs/HANDOFF-2026-09-05-hubspot-felder.md` — Vorgeschichte der Feldnamen und Pflichtfelder.

## Wenn die Blocker fallen — so wird MFA fertig

1. Owner legt in HubSpot die Option `Medizinische Fachangestellte (MFA)` an Position 2 an
   (Kontakteigenschaft `berufsgruppe` → Form C).
2. Gegenprüfen: Option aus HubSpot auslesen, Wortlaut zeichengleich übernehmen.
3. Eine Zeile in `src/lib/berufsgruppen.ts` direkt nach `"Pflegefachkraft (3-jährig)",`.
   Wirkt automatisch in `QuickApplyModal`, `KarriereBewerbung`, `KontaktPage` — alle drei importieren
   `BERUFSGRUPPEN`. **Sonst nichts ändern**: `SLUG_ZU_BERUFSGRUPPE`, `BERUF_SLUG_ZU_BERUFSGRUPPE` und
   das Quiz (`QuizPflegekraft.tsx`, kennt „mfa" bereits als Kürzel) bleiben unangetastet.
4. `npm run build` · `npm run gate:typen` · `npm run gate:hubspot` (muss grün sein: jeder Code-Wert
   existiert in HubSpot) · die drei Formulare gerendert ansehen (Dark + Light).

## Prozess-Learnings dieser Sitzung

- **Fremde Oberflächen nie aus dem Gedächtnis beschreiben.** Fünf erfundene Klickwege in HubSpot
  („Änderungen verwerfen", „forms unter Marketing", neue Private App) haben den Owner je eine Runde
  gekostet und die Sitzung eskalieren lassen. Erst der Screenshot hat die Lage geklärt. Regel steht als
  Memory `fremde-oberflaeche-nie-erfinden`.
- **Vor dem Anfordern neuer Rechte prüfen, was der vorhandene Zugang kann.** `forms` war längst da.
- **Eine Zahl, die nicht aufgeht, wird geklärt, bevor sie gemeldet wird.** Der Trockenlauf meldete
  „HubSpot 27" bei 41 Wegen — die Zeile zählt nur die Quiz-Wege. Einzeln nachgezählt waren es 41,
  im Echt-Lauf 42 wegen des Diagnoselaufs.
- **Erst trocken, dann echt.** Der Trockenlauf lieferte die exakte Lead-Zahl im Voraus, sodass der
  Owner mitzählen konnte.
