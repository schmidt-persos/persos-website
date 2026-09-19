# Konzept — Quiz-Funnel Persos: die Antwort, die das Quiz verdient

> **Stand 19.09.2026 · geplant, nicht gebaut.** Dieses Dokument ist die vollständige Vorlage für
> die Umsetzung in der nächsten Sitzung. Es ist vom Owner freigegeben.
>
> **Nichts davon geht live.** Kein Push, kein Deploy. Gebaut und angesehen wird lokal; die
> Produktionsseite bleibt unverändert, bis der Owner ausdrücklich etwas anderes sagt.

---

## 0. Boot-Manifest — Lesereihenfolge für die nächste Sitzung

1. **Dieses Dokument**, Abschnitte 1–9 — das ist der Auftrag.
2. `src/lib/quizProfil.ts` — die Datei, die neu gebaut wird (heutiger Stand zum Vergleich).
3. `src/components/pages/DankePage.tsx` ab Zeile 431 — die Ergebnisblöcke B2C und B2B.
4. `src/components/quiz/QuizPflegekraft.tsx:94-151` und `QuizEinrichtung.tsx:14-61` — die
   Fragen und die gespeicherten Werte. Ohne die stimmen die Schlüssel nicht.
5. `docs/HANDOFF-2026-09-06-dankeseite-und-bildherkunft.md` — der Stand der Danke-Seite selbst.
6. `scripts/sicht-danke.mjs` — der Prüfer, der erweitert wird.

Prüfen, bevor irgendetwas gebaut wird: `uptime`, CPU-Idle, `sysctl -n vm.swapusage`.
**Am 19.09. war die Maschine kein Messplatz** (Load 10,8 · 5-Min-Mittel 20,1 · Swap 10,3 von
11,3 GB). Auf so einem Stand ist jeder rote Prüfer ein Umgebungsfehler.

---

## 1. Warum überhaupt

Die Danke-Seite ist nach der Owner-Vorlage gebaut (committet als `9e2a6c2` und `09b5ce2`,
**nicht gepusht**). Beanstandet ist, was **in** ihr steht: das Quiz-Ergebnis. Owner-Wortlaut:
„total generisch", „KI-Nonsens", „Wir sagen doch oben schon außertariflich."

Nachgemessen, nicht vermutet:

| Befund | Beleg |
|---|---|
| Das Quiz **wirft Antworten weg**: `status` („Wo arbeitest du aktuell?", 4 Optionen) hat null Einfluss aufs Ergebnis | `DankePage.tsx:431-438`; `quizProfil.ts` kennt `status` nicht |
| Bei Einrichtungen entstehen aus **2.835** Antwortkombinationen **4** Seiten — `typ` und `bereiche` wirken gar nicht | `DankePage.tsx:500-501` |
| **Alle 17 Profile sagen dieselben vier Sätze**, nur anders sortiert | `quizProfil.ts:36-186` |
| **„Außertariflich" viermal auf einem Bildschirm** — Headline, Vergütungszeile, erster Vorteil, Schmerz-Antwort | `quizProfil.ts:56-60,192` |
| **„Garantiert"** verbietet das eigene Regelwerk | `quizProfil.ts:191` gegen `SEO_STRATEGY.md:95` |

Der stärkere Satz liegt ungenutzt auf einer anderen Seite:
*„Kein Anruf an freien Tagen. **Das steht so im Vertrag.**"* (`pflege-jobs-berlin.astro:27`)

---

## 2. Das Antwortmodell

Tonlage, vom Owner gewählt: **„Du hast die Karten."** Rollen umdrehen. Nicht *wir bieten dir*,
sondern *du wählst*.

Drei Achsen — alle bereits erhoben, zwei heute ungenutzt:

```
  Achse 1  EINORDNUNG        aus beruf + Spezialisierung        17 Varianten
           ↑ was dein Profil auf dem Berliner Markt bedeutet
           + Erfahrungszusatz aus erfahrung                      4 Varianten

  Achse 2  SPIEGELUNG        aus pain (bis zu 3 angekreuzt)      6 Bausteine
           ↑ dein Satz wörtlich zitiert, darunter die Mechanik

  Achse 3  ABSCHLUSS         aus status  ← heute weggeworfen     4 Varianten
           ↑ der Einwand, der zu deiner Lage gehört
```

**Die vier Regeln, an denen jeder Satz gemessen wird:**

1. Ein Satz spiegelt entweder **wörtlich**, was angekreuzt wurde — oder er nennt die
   **Mechanik**, aus der er folgt (Vertragsklausel · § 3 Nr. 31 EStG · TV GVP · Wechsel ohne
   Kündigung · § 1 Abs. 1b AÜG).
2. **Kein Wort zweimal** auf einem Bildschirm. „Außertariflich" kommt im Ergebnisblock **gar
   nicht** mehr vor.
3. Keine Prozentzahl. Kein „garantiert". Keine Zahl ohne Quelle.
4. Wer alles abwählt, bekommt trotzdem eine vollständige Seite — die Einordnung trägt allein.

---

## 3. Wireframe — die Ergebnisseite

### Desktop

```
┌──────────────────────────────────────────────────────────────────────┐
│  ⚕ Persos Personal │ Menschen machen Pflege.      GEMEINSAM MEHR ─── │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  BEWERBUNG ANGEKOMMEN                        ╭──────────────────╮    │
│                                              │                  │    │
│  Wir melden uns                              │   Team-Foto      │    │
│  innerhalb von                               │   organisch      │    │
│  24 Stunden      ← Markenverlauf             │   beschnitten    │    │
│  persönlich bei dir.                         │                  │    │
│                                              │        KI-gener. │    │
│  Vielen Dank – deine Bewerbung ist bei       ╰─────────────╮    │    │
│  unserem Team angekommen. …                             ╰──╯    │    │
│                                                                      │
│  ┌────────────────────────────────────┐                              │
│  │ 🕐 │ PERSÖNLICHE RÜCKMELDUNG        │                              │
│  │    │ Innerhalb von 24 Stunden       │                              │
│  └────────────────────────────────────┘                              │
│                                                                      │
│  Schön, dass du da bist.   ← Schreibschrift                          │
│  ───────────────                                                     │
│                                                                      │
├══════════════════════════════════════════════════════════════════════┤
│                                                                      │
│              ITS-FACHKRAFT · 6–10 JAHRE          ← Achse 1: Kennung  │
│                                                                      │
│              Mit deinem Profil bewirbst du                           │
│              dich nicht mehr. Du wählst aus.     ← eine Zeile im     │
│                                                     Markenverlauf    │
│              Fachweiterbildung Intensiv — das Profil, nach dem       │
│              Berliner Kliniken das ganze Jahr suchen. Mit deiner     │
│              Erfahrung verhandelst du, du bewirbst dich nicht.       │
│                                                                      │
│   ┌────────────────────────────────────────────────────────────┐     │
│   │  DAS HAST DU ANGEKREUZT                                    │     │
│   │                                                            │     │
│   │  „Dienstplan wird mir einfach vorgesetzt."   ← Zitat, in   │     │
│   │                                                 Schräg-    │     │
│   │  Dein Plan zuerst.                              schrift    │     │
│   │  Du gibst deine Zeiten vor, wir suchen die                 │     │
│   │  Station dazu — nicht andersherum.                         │     │
│   │  ─────────────────────────────────────────────             │     │
│   │  „Ständiges Einspringen aus dem Frei."                     │     │
│   │                                                            │     │
│   │  Dein Frei bleibt dein Frei.                               │     │
│   │  Einsätze außerhalb deines Plans nur, wenn du              │     │
│   │  zusagst. Das steht als Satz in deinem Vertrag.            │     │
│   └────────────────────────────────────────────────────────────┘     │
│                    ↑ 2px Markenverlauf-Rahmen, weiß innen            │
│                                                                      │
│              Du bist schon in der Zeitarbeit.  ← Achse 3, Schreibschr.│
│                                                                      │
│              Dann vergleich uns nicht mit einer Broschüre,           │
│              sondern mit deinem jetzigen Vertrag. Genau das          │
│              machen wir im Gespräch — Punkt für Punkt.               │
│                                                                      │
│              [ ITS-Jobs ansehen → ]   [ ☎ 030 20847504-0 ]           │
│              Unverbindlich. Kostenlos. Keine Weitergabe.             │
│                                                                      │
├──────────────────────────────────────────────────────────────────────┤
│  ～～～～～～～～ Wellen-Trenner (Original-Asset) ～～～～～～～～～～│
├──────────────────────────────────────────────────────────────────────┤
│        👥 Ein erfahrenes Team   ♡ Sinnvolle Perspektiven  ⚘ Wachsen  │
├──────────────────────────────────────────────────────────────────────┤
│  ⚕ │ MENSCHEN MACHEN PFLEGE. │ Impressum · …    ★4,9 · Berlin 2017   │
└──────────────────────────────────────────────────────────────────────┘
```

**Was gegenüber heute verschwindet:** die Badge-Reihe (`FGKP IMC` / `6–10 Jahre Erfahrung`), die
Vergütungszeile („Außertariflich · IMC-Spezialist"), die Häkchenliste der vier immer gleichen
Vorteile, und der Kasten „Was das für dich bedeutet" als eigener Block — er wird zur Spiegelung
und rückt nach oben.

### Mobil

```
┌─────────────────────────┐
│ ⚕ Persos Personal       │
├─────────────────────────┤
│ ～ Foto im Wellenband ～ │
├─────────────────────────┤
│ BEWERBUNG ANGEKOMMEN    │
│ Wir melden uns          │
│ innerhalb von           │
│ 24 Stunden              │
│ persönlich bei dir.     │
│ …                       │
│ ┌─────────────────────┐ │
│ │🕐│ 24 Stunden       │ │
│ └─────────────────────┘ │
│ Schön, dass du da bist. │
├═════════════════════════┤
│ ITS-FACHKRAFT · 6–10 J. │
│                         │
│ Mit deinem Profil       │
│ bewirbst du dich        │
│ nicht mehr.             │
│ Du wählst aus.          │
│                         │
│ Fachweiterbildung …     │
│                         │
│ ┌─────────────────────┐ │
│ │ DAS HAST DU         │ │
│ │ ANGEKREUZT          │ │
│ │                     │ │
│ │ „Dienstplan wird    │ │
│ │  vorgesetzt."       │ │
│ │ Dein Plan zuerst.   │ │
│ │ Du gibst deine …    │ │
│ │ ───────────────     │ │
│ │ „Ständiges Ein-     │ │
│ │  springen."         │ │
│ │ Dein Frei bleibt …  │ │
│ └─────────────────────┘ │
│                         │
│ Du bist schon in der    │
│ Zeitarbeit.             │
│ Dann vergleich uns …    │
│                         │
│ [ ITS-Jobs ansehen → ]  │
│ [ ☎ 030 20847504-0 ]    │
├─────────────────────────┤
│ ～～～ Welle ～～～      │
│ 👥 Ein erfahrenes Team  │
│ ♡ Sinnvolle Perspekt.   │
│ ⚘ Gemeinsam wachsen     │
├─────────────────────────┤
│ ⚕ │ Impressum · …       │
│ ★4,9 · Berlin seit 2017 │
└─────────────────────────┘
```

---

## 4. Visuelles Konzept — warum es heute generisch aussieht

Der Ergebnisblock benutzt **dieselben Bausteine wie jede andere Sektion der Website**: Badge,
Häkchenliste, Karte mit Verlaufsrahmen. Deshalb liest er sich wie ein Produktkasten und nicht
wie die Antwort auf eine Frage, die der Nutzer gerade beantwortet hat.

| heute | neu | warum |
|---|---|---|
| Badge-Reihe `FGKP IMC` `6–10 Jahre` | Kennung als **gesperrte Versalzeile**, wie das Eyebrow im Hero | Badges sagen „Kategorie". Eine gesperrte Zeile sagt „das bist du". |
| Vergütungszeile in Fett | **entfällt** | war die zweite Stelle mit „Außertariflich" |
| Häkchenliste, 4 immer gleiche Punkte | **Zitat + Antwort**, nur zu dem was angekreuzt wurde | Häkchen sind Werbung. Ein Zitat ist der Beleg, dass wir zugehört haben. |
| Alles zentriert | Kennung und Headline zentriert, **die Spiegelung linksbündig** | Linksbündig liest sich als Gespräch, zentriert als Aushang |
| Abschluss = CTA-Paar | **Schreibschrift-Zeile** aus dem Hero kehrt wieder, dann CTA | schließt den Bogen zu „Schön, dass du da bist." |
| Verlaufsrahmen um die Vorteile | Verlaufsrahmen **nur um die Spiegelung** | der Rahmen ist das Signature-Element — einmal pro Seite, nicht zweimal |

**Typografie:** Headline in derselben Bauart wie der Hero (`font-extrabold`, `leading-[1.04]`,
`tracking-[-0.03em]`), eine Stufe kleiner. **Genau ein** Wort oder eine Zeile im Markenverlauf —
im Hero ist es „24 Stunden", hier die zweite Headline-Zeile. Zwei Verläufe auf einem Bildschirm
heben sich gegenseitig auf.

**Zitate** in `italic text-slate-400`, mit typografischen Anführungszeichen, ohne Rahmen. Die
Antwort darunter beginnt mit einer **fetten Leadin-Zeile** (`font-heading font-bold`), dann
normal weiter. Das ist das einzige neue Muster — alles andere ist vorhanden.

---

## 5. Alle 17 Einordnungen (Achse 1) — wörtlich

Format je Profil: **Kennung** · **Headline** (fetter Teil = Markenverlauf) · **Unterzeile**.

### Fachweiterbildung

**`fgkp-its` — ITS**
> ITS-FACHKRAFT
> Mit deinem Profil bewirbst du dich nicht mehr. **Du wählst aus.**
> Fachweiterbildung Intensiv ist das Profil, nach dem Berliner Kliniken das ganze Jahr suchen. Die Frage ist nicht, ob du einen Platz findest — sondern welchen.

**`fgkp-anaesthesie` — Anästhesie**
> FACHPFLEGE ANÄSTHESIE
> Ohne dich **fängt kein Saal an.**
> Anästhesiepflege ist der Engpass jedes OP-Programms. Wer sie kann, verhandelt nicht um den Einsatz, sondern um die Bedingungen.

**`fgkp-imc` — IMC**
> FACHPFLEGE IMC
> Zwischen Station und Intensiv. **Genau da fehlt es.**
> IMC ist die Ebene, die am schnellsten wächst und am dünnsten besetzt ist. Dein Profil passt in fast jedes Haus der Stadt.

**`fgkp-op` — OP-Pflege**
> FACHPFLEGE OP
> Der Saal wartet auf dich. **Nicht umgekehrt.**
> OP-Pflege mit Fachweiterbildung ist in Berlin dauerhaft knapp. Du entscheidest, in welchem Haus du stehst.

**`fgkp-notfall` — Notfallpflege / ZNA**
> FACHPFLEGE NOTFALL · ZNA
> Du hältst die Tür, **durch die alle kommen.**
> Notaufnahme kann niemand nebenbei. Mit der Fachweiterbildung bist du in jeder Berliner ZNA sofort einsetzbar.

**`fgkp-andere` — andere Fachweiterbildung**
> FACHWEITERBILDUNG
> Spezialisierung ist **kein Nischenproblem.**
> Onkologie, Palliativ, Nephrologie, Psychiatrie: Wer eine Fachweiterbildung hat, wird in Berlin gesucht — nicht einsortiert.

### Kinderkrankenpflege

**`gkkp-its`**
> KINDERKRANKENPFLEGE · ITS-ERFAHRUNG
> Kinder und Intensiv. **Das ist selten.**
> Diese Kombination gibt es in Berlin nur wenige Male. Du bist kein Profil unter vielen.

**`gkkp-anaesthesie`**
> KINDERKRANKENPFLEGE · ANÄSTHESIE
> Zwei Fächer, **eine Fachkraft.**
> Kinderkrankenpflege mit Anästhesieerfahrung öffnet dir Kinderkliniken und OP gleichzeitig.

**`gkkp-imc`**
> KINDERKRANKENPFLEGE · IMC
> Überwachung bei Kindern — **da zählt Erfahrung.**
> IMC-Erfahrung in der Kinderkrankenpflege ist ein Argument, das sich nicht nachholen lässt.

**`gkkp-allgemein`**
> GESUNDHEITS- & KINDERKRANKENPFLEGE
> Kinderkliniken besetzen **nicht mit Aushilfen.**
> Dein Examen ist die Eintrittskarte in Häuser, die sonst niemanden hereinlassen.

### Übrige Berufe

**`gkp` — Pflegefachkraft**
> PFLEGEFACHKRAFT
> Du bewirbst dich nicht. **Du stellst dich vor.**
> Examinierte Pflegefachkräfte sind in Berlin die meistgesuchte Qualifikation überhaupt. Die Frage ist nicht, ob du einen Platz bekommst — sondern welchen.

**`ap` — Altenpflegefachkraft**
> ALTENPFLEGEFACHKRAFT
> Dein Examen gilt **weit über das Heim hinaus.**
> Altenpflegeexamen heißt nicht Langzeitpflege. Es heißt Klinik, Reha, ambulant — überall dort, wo die Fachkraftquote zählt.

**`ota` — OTA**
> OTA · OP-PFLEGE
> Kein OP-Plan **ohne dich.**
> OTA ist eine der wenigen Qualifikationen, bei denen ein Haus den Saal schließt, wenn niemand kommt.

**`rettung` — Rettungsdienst**
> RETTUNGSDIENST
> Du kannst, **was auf Station keiner kann.**
> Notaufnahme, ZNA, Verlegungen: Dein Blick auf den Patienten ist in Berliner Häusern gefragt, nicht nur auf der Straße.

**`hilfskraft` — Pflegeassistenz**
> PFLEGEASSISTENZ
> Ohne Assistenz **läuft keine Station.**
> Du brauchst keinen Lebenslauf und keine Wartezeit. Was zählt, ist dass du kommst.

**`mfa` — MFA**
> MEDIZINISCHE FACHANGESTELLTE
> Praxen suchen **keine Aushilfen.**
> MVZ und Facharztpraxen brauchen MFA, die sofort mitlaufen. Das ist planbare Arbeit mit festen Zeiten.

**`other` — anderes / unsicher**
> DEIN PROFIL
> Erst der Mensch, **dann die Stelle.**
> Wir sortieren nicht nach Schublade. Sag uns im Gespräch, was du kannst — den Rest ordnen wir zu.

### Erfahrungszusatz — hängt als letzter Satz an die Unterzeile

| `erfahrung` | Zusatz |
|---|---|
| `0-2` | Dass du **so früh** anfängst, Bedingungen zu stellen, ist kein Nachteil. Es ist ungewöhnlich. |
| `3-5` | Fünf Jahre reichen, um zu wissen, was du **nicht mehr** willst. |
| `6-10` | Mit deiner Erfahrung verhandelst du. Du bewirbst dich nicht. |
| `10+` | Nach zehn Jahren musst du **niemandem** mehr etwas beweisen. |

> Damit ist auch der Berufseinsteiger ehrlich bedient: Der Ton bleibt, aber die Behauptung
> „du wählst aus" wird nicht auf jemanden mit einem Jahr Erfahrung gemünzt.

---

## 6. Alle 6 Spiegelungen (Achse 2) — wörtlich

Jeweils: das Zitat, genau wie die Option im Quiz hieß — darunter die Antwort.

**`dienstplan`**
> „Dienstplan wird mir einfach vorgesetzt."
>
> **Dein Plan zuerst.** Du gibst deine Zeiten vor, wir suchen die Station dazu — nicht andersherum.

**`einspringen`**
> „Ständiges Einspringen aus dem Frei."
>
> **Dein Frei bleibt dein Frei.** Einsätze außerhalb deines Plans nur, wenn du zusagst. Das steht als Satz in deinem Vertrag, nicht in einer Broschüre.

**`gehalt`**
> „Meine Leistung wird nicht bezahlt wie sie es verdient."
>
> **Jede Minute zählt.** Übergabe, Einarbeitung, Überstunde — alles auf dem Zettel. Nacht, Sonntag, Feiertag: Die Zuschläge bleiben steuerfrei, so steht es im Einkommensteuergesetz.

**`wertschaetzung`**
> „Fehlende Wertschätzung im Team."
>
> **Eine Nummer bist du hier nicht.** Du hast einen festen Ansprechpartner, der rangeht — auch sonntags. Keine Zentrale, keine Warteschleife.

**`stress`**
> „Dauerstress durch Unterbesetzung."
>
> **Du musst nicht bleiben, wo es brennt.** Passt eine Station nicht, wechseln wir sie. Ohne dass du kündigst, ohne dass du dich neu bewirbst.

**`entwicklung`**
> „Keine Entwicklungsmöglichkeiten."
>
> **Neue Bereiche, ohne neuen Arbeitsvertrag.** ITS, OP, ZNA — du kannst dich ausprobieren, ohne bei null anzufangen.

> Die letzten beiden sind die eigentliche Stärke des Modells — Persos ist der Arbeitgeber, der
> Einsatz wechselt. Das steht heute **nirgends** auf der Website und braucht keine Zahl.

---

## 7. Alle 4 Abschlüsse (Achse 3) — wörtlich

Die Achse, die das Quiz heute wegwirft. Die Schreibschrift-Zeile spiegelt den Status, darunter
die Antwort.

**`klinik` — Festanstellung in einer Klinik**
> *Du hast einen festen Vertrag.*
> **Du gibst nichts auf.** Zwischen zwei Einsätzen läuft dein Gehalt weiter, ab dem ersten Tag. Die Erlaubnis zur Arbeitnehmerüberlassung haben wir seit 2017, seit 2020 unbefristet.

**`pflege` — Festanstellung in der Altenpflege**
> *Du bist in der Langzeitpflege.*
> **Du musst dort nicht bleiben.** Mit deinem Examen stehen dir Klinik, Reha und ambulant genauso offen. Wenn du willst, probierst du es aus, ohne den Arbeitgeber zu wechseln.

**`zeitarbeit` — bereits in der Zeitarbeit**
> *Du bist schon in der Zeitarbeit.*
> **Du kennst die Versprechen.** Dann vergleich uns nicht mit einer Broschüre, sondern mit deinem jetzigen Vertrag. Genau das machen wir im Gespräch — Punkt für Punkt, angefangen beim Dienstplan.

**`pause` — gerade nicht berufstätig**
> *Du bist gerade raus.*
> **Kein Lebenslauf, keine Lücke erklären.** Wir brauchen deine Urkunde, nicht deine Vorgeschichte. Wie viel du einsteigen willst, entscheidest du.

---

## 8. Fünf vollständig montierte Flows (B2C)

### Flow 1 — ITS · 6–10 Jahre · Dienstplan + Einspringen · schon in Zeitarbeit

> **ITS-FACHKRAFT · 6–10 JAHRE**
> **Mit deinem Profil bewirbst du dich nicht mehr. Du wählst aus.**
> Fachweiterbildung Intensiv ist das Profil, nach dem Berliner Kliniken das ganze Jahr suchen.
> Die Frage ist nicht, ob du einen Platz findest — sondern welchen. Mit deiner Erfahrung
> verhandelst du. Du bewirbst dich nicht.
>
> **DAS HAST DU ANGEKREUZT**
> *„Dienstplan wird mir einfach vorgesetzt."*
> **Dein Plan zuerst.** Du gibst deine Zeiten vor, wir suchen die Station dazu — nicht andersherum.
> *„Ständiges Einspringen aus dem Frei."*
> **Dein Frei bleibt dein Frei.** Einsätze außerhalb deines Plans nur, wenn du zusagst. Das steht als Satz in deinem Vertrag, nicht in einer Broschüre.
>
> *Du bist schon in der Zeitarbeit.*
> **Du kennst die Versprechen.** Dann vergleich uns nicht mit einer Broschüre, sondern mit deinem jetzigen Vertrag. Genau das machen wir im Gespräch — Punkt für Punkt, angefangen beim Dienstplan.
>
> `[ ITS-Jobs ansehen → ]` `[ ☎ 030 20847504-0 ]`

### Flow 2 — Altenpfleger/in · 10+ Jahre · Wertschätzung + Stress · Festanstellung Altenpflege

> **ALTENPFLEGEFACHKRAFT · ÜBER 10 JAHRE**
> **Dein Examen gilt weit über das Heim hinaus.**
> Altenpflegeexamen heißt nicht Langzeitpflege. Es heißt Klinik, Reha, ambulant — überall dort,
> wo die Fachkraftquote zählt. Nach zehn Jahren musst du niemandem mehr etwas beweisen.
>
> **DAS HAST DU ANGEKREUZT**
> *„Fehlende Wertschätzung im Team."*
> **Eine Nummer bist du hier nicht.** Du hast einen festen Ansprechpartner, der rangeht — auch sonntags. Keine Zentrale, keine Warteschleife.
> *„Dauerstress durch Unterbesetzung."*
> **Du musst nicht bleiben, wo es brennt.** Passt eine Station nicht, wechseln wir sie. Ohne dass du kündigst, ohne dass du dich neu bewirbst.
>
> *Du bist in der Langzeitpflege.*
> **Du musst dort nicht bleiben.** Mit deinem Examen stehen dir Klinik, Reha und ambulant genauso offen. Wenn du willst, probierst du es aus, ohne den Arbeitgeber zu wechseln.
>
> `[ AP-Jobs ansehen → ]` `[ ☎ … ]`

### Flow 3 — Pflegeassistenz · 0–2 Jahre · Gehalt · gerade nicht berufstätig

> **PFLEGEASSISTENZ · 0–2 JAHRE**
> **Ohne Assistenz läuft keine Station.**
> Du brauchst keinen Lebenslauf und keine Wartezeit. Was zählt, ist dass du kommst. Dass du so
> früh anfängst, Bedingungen zu stellen, ist kein Nachteil. Es ist ungewöhnlich.
>
> **DAS HAST DU ANGEKREUZT**
> *„Meine Leistung wird nicht bezahlt wie sie es verdient."*
> **Jede Minute zählt.** Übergabe, Einarbeitung, Überstunde — alles auf dem Zettel. Nacht, Sonntag, Feiertag: Die Zuschläge bleiben steuerfrei, so steht es im Einkommensteuergesetz.
>
> *Du bist gerade raus.*
> **Kein Lebenslauf, keine Lücke erklären.** Wir brauchen deine Urkunde, nicht deine Vorgeschichte. Wie viel du einsteigen willst, entscheidest du.
>
> `[ Hilfskraft-Jobs ansehen → ]` `[ ☎ … ]`

### Flow 4 — GKKP mit ITS-Erfahrung · 3–5 Jahre · Entwicklung · Festanstellung Klinik

> **KINDERKRANKENPFLEGE · ITS-ERFAHRUNG · 3–5 JAHRE**
> **Kinder und Intensiv. Das ist selten.**
> Diese Kombination gibt es in Berlin nur wenige Male. Du bist kein Profil unter vielen.
> Fünf Jahre reichen, um zu wissen, was du nicht mehr willst.
>
> **DAS HAST DU ANGEKREUZT**
> *„Keine Entwicklungsmöglichkeiten."*
> **Neue Bereiche, ohne neuen Arbeitsvertrag.** ITS, OP, ZNA — du kannst dich ausprobieren, ohne bei null anzufangen.
>
> *Du hast einen festen Vertrag.*
> **Du gibst nichts auf.** Zwischen zwei Einsätzen läuft dein Gehalt weiter, ab dem ersten Tag. Die Erlaubnis zur Arbeitnehmerüberlassung haben wir seit 2017, seit 2020 unbefristet.
>
> `[ GKKP ITS-Jobs ansehen → ]` `[ ☎ … ]`

### Flow 5 — „Anderes / bin mir nicht sicher" · 0–2 Jahre · nichts angekreuzt · Klinik

> **DEIN PROFIL · 0–2 JAHRE**
> **Erst der Mensch, dann die Stelle.**
> Wir sortieren nicht nach Schublade. Sag uns im Gespräch, was du kannst — den Rest ordnen wir
> zu. Dass du so früh anfängst, Bedingungen zu stellen, ist kein Nachteil. Es ist ungewöhnlich.
>
> *Du hast einen festen Vertrag.*
> **Du gibst nichts auf.** Zwischen zwei Einsätzen läuft dein Gehalt weiter, ab dem ersten Tag. Die Erlaubnis zur Arbeitnehmerüberlassung haben wir seit 2017, seit 2020 unbefristet.
>
> `[ Alle Jobs ansehen → ]` `[ ☎ … ]`

> **Der Grenzfall trägt.** Ohne angekreuzte Schmerzpunkte fällt die Spiegelung weg, die Seite
> bleibt vollständig. Das ist die Probe, ob das Modell trägt — und sie ist Teil des Prüfstands.

---

## 9. Einrichtungen — alle Bausteine

Heute: vier Seiten aus 2.835 Wegen. `typ` und `bereiche` wirken gar nicht, `dringlichkeit` und
`erfahrung` nur binär.

### Achse 1 — Einordnung aus `typ` (5)

**`krankenhaus`**
> KRANKENHAUS · KLINIK
> Ein Ausfall auf Station ist **kein Personalthema.**
> Krankenhäuser können Schichten nicht verschieben. Deshalb zählt nicht, wer das beste Angebot schreibt, sondern wer am schnellsten zusagt.

**`pflegeheim`**
> PFLEGEHEIM · SENIORENRESIDENZ
> Die Quote steht **im Gesetz, nicht im Wunschzettel.**
> Stationäre Langzeitpflege muss ihre Fachkraftquote halten — auch wenn drei Leute gleichzeitig ausfallen.

**`ambulant`**
> AMBULANTER PFLEGEDIENST
> Eine Tour, die ausfällt, **fällt bei den Menschen aus.**
> Im ambulanten Dienst gibt es keine Station, die auffängt. Deshalb planen wir Touren, nicht Schichten.

**`reha`**
> REHA · PSYCHIATRIE
> Therapie hat **einen Takt.**
> Hier bricht nicht eine Schicht weg, sondern ein Behandlungsverlauf. Kontinuität ist das eigentliche Kriterium, nicht Verfügbarkeit.

**`praxis`**
> ARZTPRAXIS · MVZ
> Ein Tag ohne MFA **ist ein Tag ohne Sprechstunde.**
> Praxen brauchen jemanden, der das Programm kennt — nicht jemanden, der eingearbeitet werden muss.

### Achse 2 — `bereiche` werden namentlich zurückgegeben

> **SIE SUCHEN FÜR**
> Intensivstation / ITS · OP-Pflege / OTA · Altenpflege
>
> Die Intensivpflege ist davon der engste Markt. Wir fangen dort an.

Die Schlusszeile richtet sich nach dem knappsten der gewählten Bereiche, in dieser Reihenfolge:
ITS → OP → Rettungsdienst → GKP → Altenpflege → Hilfskräfte.

### Achse 3 — `dringlichkeit`, **drei** Stufen statt heute zwei

| | Zeile | Antwort |
|---|---|---|
| `sofort` | **Björn meldet sich in 2 Stunden.** | Offene Schichten diese Woche heißt: Wir sprechen heute, nicht nächste Woche. |
| `bald` | **Innerhalb von 24 Stunden liegen Profile vor.** | Zwei bis vier Wochen sind genug Zeit, um nicht den Nächstbesten zu nehmen. |
| `planung` | **Innerhalb von 24 Stunden kommt die Bedarfsanalyse.** | Strategisch heißt: Wir rechnen mit Ihnen durch, wo im nächsten Quartal die Lücken entstehen. |

### Achse 4 — `erfahrung`, **drei** Fälle statt heute einem

**`positiv`**
> **Dann kennen Sie den Unterschied** zwischen einem Anbieter und einem Partner. Sagen Sie Björn im Gespräch, woran Sie den bisherigen gemessen haben — daran lassen wir uns messen.

**`negativ`**
> **Schlechte Erfahrungen entstehen selten am Preis.** Sie entstehen daran, dass niemand rangeht, wenn es brennt. Fragen Sie Björn zuerst nach der Ausfallregelung, nicht nach dem Verrechnungssatz.

**`erstmals`**
> **Dann fangen wir bei den Grundlagen an.** Was im Verrechnungssatz enthalten ist, wer das Ausfallrisiko trägt, und was nach 18 Monaten beim selben Entleiher passiert — das regelt § 1 Abs. 1b AÜG. Ohne Vertrag auf dem Tisch.

> Der Fall `erstmals` bekommt heute **gar nichts**. Dabei ist er der erklärungsbedürftigste.

### Zwei montierte B2B-Flows

**Krankenhaus · ITS + OP · sofort · hatten Probleme**
> **KRANKENHAUS · KLINIK**
> **Ein Ausfall auf Station ist kein Personalthema.**
> Krankenhäuser können Schichten nicht verschieben. Deshalb zählt nicht, wer das beste Angebot
> schreibt, sondern wer am schnellsten zusagt.
>
> **SIE SUCHEN FÜR** — Intensivstation / ITS · OP-Pflege / OTA
> Die Intensivpflege ist davon der engste Markt. Wir fangen dort an.
>
> **Björn meldet sich in 2 Stunden.**
> Offene Schichten diese Woche heißt: Wir sprechen heute, nicht nächste Woche.
>
> **Schlechte Erfahrungen entstehen selten am Preis.** Sie entstehen daran, dass niemand rangeht, wenn es brennt. Fragen Sie Björn zuerst nach der Ausfallregelung, nicht nach dem Verrechnungssatz.

**Arztpraxis · Hilfskräfte · strategische Planung · zum ersten Mal**
> **ARZTPRAXIS · MVZ**
> **Ein Tag ohne MFA ist ein Tag ohne Sprechstunde.**
> Praxen brauchen jemanden, der das Programm kennt — nicht jemanden, der eingearbeitet werden muss.
>
> **SIE SUCHEN FÜR** — Hilfskräfte / Assistenz
>
> **Innerhalb von 24 Stunden kommt die Bedarfsanalyse.**
> Strategisch heißt: Wir rechnen mit Ihnen durch, wo im nächsten Quartal die Lücken entstehen.
>
> **Dann fangen wir bei den Grundlagen an.** Was im Verrechnungssatz enthalten ist, wer das Ausfallrisiko trägt, und was nach 18 Monaten beim selben Entleiher passiert — das regelt § 1 Abs. 1b AÜG. Ohne Vertrag auf dem Tisch.

---

## 10. Die Zahlen — ein eigenes, ZWEITES Arbeitspaket

> **Getrennt von allem anderen.** Erst wird das Quiz-Ergebnis gebaut und angesehen (§ 1–9).
> Die Zahlen kommen **danach**, als eigener Commit, Datei für Datei. Nichts davon wird mit der
> Ergebnis-Arbeit vermischt — sonst steht am Ende ein Commit, in dem niemand mehr
> auseinanderhält, was Gestaltung war und was Faktenkorrektur. Und nichts davon geht live.

Owner-Entscheidungen vom 19.09.2026:

| Was | Gilt | Betroffen |
|---|---|---|
| Partner-Einrichtungen | **100+** (nicht 200+) | ~20 Stellen: `FachkraefteHero.tsx:144`, `KlinikenTicker.tsx:33`, `quizProfil.ts:75,112,157,181,194,195`, alle fünf `*-berlin.astro`, drei Blogposts |
| Urlaub | **32 ab Beginn, bis zu 35 je nach Qualifikation** | `BenefitsShowcase.tsx:345`, `JobBenefitsShowcase.tsx:68`, `JobDetailPage.tsx:24`, `recruitingData.ts:101,143,185`, `HeroSection.tsx:38`, `FuerFachkraeftePage.tsx:313` |
| Aktive Fachkräfte | **150+** bleibt, Altlast „500+" raus | `Illustrations.tsx:588` |
| Bewertungen | **47** statt 37 (Live-Daten in `reviews.json:5`) | `reviewStats.ts:36` |
| „4,9" als Literal | aus der Quelle statt hartkodiert | `DankePage.tsx:226`, `QuizPflegekraft.tsx:398`, `Header.tsx:408`, `AnimatedBenefitIcons.tsx:136` |
| „8 Jahre" | **„seit 2017"** (2026 − 2017 = 9; Impressum belegt 27.07.2017) | `SocialProofSection.tsx:36`, `KontaktPage.tsx:512` |

**Damit es nicht wieder auseinanderläuft:** eine Datei `src/data/unternehmensfakten.ts` nach dem
Vorbild von `reviewStats.ts` — jede Zahl **einmal**, mit Quellenkommentar.

---

## 11. Umsetzung — in zwei getrennten Schritten

**Schritt 1: das Quiz-Ergebnis** (§ 1–9). Der eigentliche Auftrag. Eigener Commit.
**Schritt 2: die Zahlen** (§ 10). Erst danach, eigener Commit, Datei für Datei.

**Dateien für Schritt 1**

| Datei | was |
|---|---|
| `src/lib/quizProfil.ts` | Neubau: `EINORDNUNG` (17) · `ERFAHRUNGSZUSATZ` (4) · `SPIEGELUNG` (6) · `STATUS_ABSCHLUSS` (4); `vergütung` und `vorteile` entfallen |
| neu `src/lib/quizProfilB2B.ts` | `EINORDNUNG_TYP` (5) · `BEREICH_KLARTEXT` + Knappheits-Reihenfolge · `DRINGLICHKEIT` (3) · `ERFAHRUNG_B2B` (3) |
| `src/components/pages/DankePage.tsx` | Ergebnisblöcke B2C und B2B nach Wireframe; Badges, Vergütungszeile und Häkchenliste raus |
| `src/styles/global.css` | ein neues Muster: Zitat + fette Leadin-Zeile |

**Dateien für Schritt 2** — neu `src/data/unternehmensfakten.ts` plus die in § 10 genannten Stellen.

**Zwei Prüfer, beide zuerst rot**

1. **neu `scripts/gate-aussagen.mjs`** — durchsucht `dist/**/*.html` nach verbotenen Aussagen
   („garantiert" im Werbekontext, pauschale Prozentversprechen) und nach Zahlen-Literalen
   außerhalb von `unternehmensfakten.ts`. **Muss auf dem heutigen Stand fallen** — „200+" steht
   überall, „Garantiert." in `quizProfil.ts:191`. Bleibt er grün, misst er die falsche Größe und
   wird verworfen, nicht der Befund.
2. **`scripts/sicht-danke.mjs` erweitern** — je Zustand: die angekreuzten Schmerzpunkte stehen
   **wörtlich** im sichtbaren Text · der `status`-Abschluss steht da · „außertariflich" kommt im
   Ergebnisblock **nicht** vor. Gegenprobe: ein Fixture ohne Schmerzpunkte darf den
   Spiegelungs-Block nicht zeigen, die Seite muss trotzdem vollständig sein.

**Unantastbar:** Route `/bewerbung_gesendet` und das Inline-Script im `head-datalayer`-Slot
(daran hängt die Ads-Conversion) · nie ein zweites `form_submit_success` · die Anker
**„Vielen Dank"**, **„Dein persönliches Ergebnis"**, **„Ihre Anfrage"** im sichtbaren Text ·
`noIndex`, `OHNE_LOADER`, `OHNE_FLOATING_CTA`, `OHNE_SEITENRAHMEN`.

---

## 12. Verifikation — und was NICHT passiert

1. **Maschine prüfen**, bevor irgendetwas gemessen wird (siehe Boot-Manifest).
2. **Zuerst rot:** `gate-aussagen.mjs` auf dem unveränderten Stand. Danach grün.
3. `npm run vorflug` — einmal, auf dem Stand, der gebaut wird. Dauert rund **50 Minuten**
   (die 41 Wege werden zweimal durchfahren) — im Hintergrund starten, sichtbar weiterarbeiten.
4. `node scripts/verify-tracking.mjs` — Pflicht, weil die Danke-Seite angefasst wird.
   Braucht `npx astro preview --port 4399`; `astro preview stop` gibt es in v4.16 nicht,
   der Prozess wird über den Port gefunden und beendet.
5. **Angesehen, nicht behauptet:** Screenshots der fünf B2C- und zwei B2B-Flows, Desktop und
   Mobil, nebeneinander in einer Vergleichsseite. Nur so sieht man, ob die Seiten wirklich
   verschieden sind — genau das war der Vorwurf.
6. Vorschau-Server (`node scripts/vorschau-danke.mjs` nach dem Build) mit allen sieben Fixtures.

> **Kein Push. Kein Deploy. Die Live-Seite bleibt, wie sie ist.** Das gilt für den gesamten
> Auftrag, bis der Owner ausdrücklich etwas anderes sagt.

---

## 13. Bleibt offen — und wird NICHT angefasst

**Der Arbeitsvertrag.** Auf der Seite stehen zwei Fassungen: `BerlinFAQ.tsx:37` („Ja. Ab dem
ersten Tag. Unbefristet") und `recruitingData.ts:113,155,196` samt JSON-LD in
`jobs/[slug].astro:137` („ist **möglich**"). Owner-Entscheidung vom 19.09.: **beides bleibt
stehen.** „Möglich" ist eine gültige Aussage.

- **Im Quiz-Ergebnis kommt der Punkt nicht vor.** Kein Satz dieses Konzepts stützt sich darauf.
- Was im Ergebnis steht, ist die **Lohnfortzahlung ab dem ersten Tag** — die ist unstrittig.
- Anmerkung ohne Handlungsbedarf: Die Begründung *„Das ist AÜG-Standard"* in `BerlinFAQ.tsx:37`
  geht weiter als das Gesetz — das AÜG regelt die Überlassung, nicht die Vertragsdauer. Punkt
  für den Anwalt.

Unverändert offen aus früheren Sitzungen: Herkunft der 7 `unklar`-Bilder ·
`hs_google_click_id` in allen vier HubSpot-Formularen · ZZTEST-Kontakte löschen · PSI neu messen.

---

## 14. Anti-Carryover — was die nächste Sitzung NICHT tun darf

- **Nicht deployen, nicht pushen.** Gilt für den gesamten Auftrag.
- Keine Prozentzahl, kein „garantiert", keine Zahl ohne Quelle — auch nicht, weil es vorher
  dastand.
- Vergütungszeile, Badge-Reihe und die vier immer gleichen Vorteile kommen **nicht** zurück.
- `status` und die B2B-Antworten `typ`/`bereiche` nicht wieder wegwerfen.
- Zwei Markenverläufe auf einem Bildschirm heben sich auf — im Ergebnisblock genau einer.
- Die Zahlen aus § 10 **nicht** in denselben Commit wie das Quiz-Ergebnis.
- Den Arbeitsvertrags-Widerspruch **nicht** eigenmächtig auflösen (§ 13).
- **Fremde, unversionierte Dateien im Repo nicht einchecken:** `docs/persos.code-workspace` ·
  `docs/KONZEPT-2026-09-08-entwicklungsumgebung.md` · `docs/PERSOS-Entwicklungsumgebung-2026-09-08.pdf`
  · `docs/praesentation/`. Die stammen aus einer anderen Sitzung.

---

## 15. Env-Stand (19.09.2026)

- `main` auf `09b5ce2`, **0 Commits gepusht** — die beiden Danke-Seiten-Commits liegen lokal.
- Installiert und in Benutzung: `@fontsource/caveat` (Schreibschrift), Chrome für die
  CDP-Prüfer, `npm run vorflug` mit zehn Prüfern.
- Nicht installiert / nicht nötig: kein Playwright, keine zusätzlichen Dienste.
- `scripts/vorschau-danke.mjs` schreibt nach `dist/` — ein Rebuild löscht die Datei, das Skript
  danach einfach erneut laufen lassen.
- Maschine am 19.09. überlastet (Load 10,8 · Swap 10,3/11,3 GB). Vor dem nächsten Messlauf
  `bash ~/.claude/dev-aufraeumen.sh` erwägen.
