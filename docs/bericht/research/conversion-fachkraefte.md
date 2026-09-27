# Conversion-Analyse: mehr Bewerbungen von Pflegefachkräften

Stand 27.09.2026 · reine Analyse, nichts gebaut · Grundlage: Code in `/Users/shawn/dev/persos-seo`,
Konzept im Worktree `/Users/shawn/dev/persos-pflegefachkraft`, Live-Seite (2 Abrufe),
bereinigte Lead-Zahlen aus `research/healthcheck/data/leads-monatlich.json` (erzeugt 27.09.2026 12:33 UTC).

**Datenhinweis.** Die Zahlen im ursprünglichen Auftrag enthielten Prüfstand-Tests (Vorname „ZZTEST",
@funnelpruefung-persos.de). Dieser Bericht nutzt nur die bereinigte Datei. Für Monatswerte bitte
immer dort nachsehen, nicht hier abschreiben.

---

## 0. Die Zahlen, die den Befund tragen (bereinigt)

| Formular | roh | Tests | echt |
|---|---|---|---|
| Bewerbung (Form C) | 581 | 59 | **522** |
| Quiz Pflegekraft (Form A) | 77 | 65 | **12** |
| Anfrage Einrichtung (Form D) | 34 | 22 | **12** |
| Quiz Einrichtung (Form B) | 33 | 33 | **0** |

Form C nach Gruppe (Summe über alle Monate): Hilfskraft 241 (46 %) · Fachkraft 155 (30 %) ·
ohne Angabe 66 · Intern 47 · Sonstiges 8 · Andere Fachberufe 5.

Form C nach Absende-Seite (Auszug, Gruppe Fachkraft / Hilfskraft):

| Seite | echt | Fachkraft | Hilfskraft | Herkunft |
|---|---|---|---|---|
| /pflegekraefte | 161 | 42 | 57 | 153 website, 8 ads (dazu **36 Intern**, 24 ohne Angabe) |
| /zeitarbeit-pflege-berlin | 68 | 32 | 33 | ads |
| /pflegeleasing-berlin | 45 | 17 | 26 | ads |
| /jobs/job-als-pflegehelfer-in-ph | 45 | 1 | 44 | website |
| /krankenschwester-berlin | 36 | 8 | 18 | ads |
| /jobs/job-als-einzelbetreuer-in-sitzwache | 32 | 10 | 22 | website |
| /krankenpfleger-berlin | 25 | 8 | 12 | ads |
| alle Fachkraft-Jobseiten zusammen (AP 13, GKP 6, FGKP ITS 4, OTA 3, FGKP Psych. 1) | 27 | 26 | 1 | website |
| /pflege-jobs-berlin | 0 | | | keine Einsendung in der Datei |

Drei Befunde stehen schon in dieser Tabelle:

1. **Die vier Ads-Landingpages für Fachkräfte liefern mehr Hilfskräfte als Fachkräfte:** 174 Einsendungen,
   65 Fachkraft (37 %), 89 Hilfskraft (51 %). Und das, obwohl die Berufsgruppe dort mit
   „Pflegefachkraft (3-jährig)" **vorbelegt** ist (`FuerFachkraeftePage.tsx:123-129`). Hilfskräfte ändern
   den Wert also aktiv. Die 65 Fachkräfte sind eine Obergrenze, weil ein unveränderter Vorbelegungswert
   nicht von einer echten Angabe zu unterscheiden ist.
2. **Die Fachkraft-Zahl ist auch an einer zweiten Stelle überhöht.** Die Sitzwache-Jobseite belegt die
   Berufsgruppe mit „Funktionsfachkraft (ATA / OTA)" vor (`src/lib/berufsgruppen.ts:49`, ebenso
   Stationsassistent `:50`). Die 10 „Fachkräfte" von der Sitzwache-Seite sind deshalb sehr wahrscheinlich
   Hilfskräfte, die den Vorschlag stehen ließen (Hypothese mit starkem Indiz: eine Sitzwache ist keine
   OTA-Stelle).
3. **Das Pflegekraft-Quiz ist als Funnel praktisch tot:** 12 echte Einsendungen in fünf Monaten, davon
   genau **eine** Fachkraft. Es ist aber im Menü („💡 Gehalt-Quiz", `src/components/layout/headerData.ts:18`),
   im Mobilmenü als Hauptkarte (`Header.tsx:307-321`) und direkt vor dem Bewerbungsformular
   (`FuerFachkraeftePage.tsx:95-106`) platziert. Die Mai-bis-August-Null lag an einem behobenen Defekt;
   auch der September hat aber nur einstellige echte Werte.

Monatlicher Fachkraft-Anteil an Form C (aus der Datei): Mai 17/88 · Jun 36/125 · Jul 30/98 ·
Aug 38/90 · Sep 34/94. Er liegt seit Juni stabil bei rund einem Drittel, ohne Trend.

---

## 1. Wie die Seite heute Fachkräfte und Hilfskräfte anspricht

### 1.1 Wo die Seite Fachkräfte adressiert (belegt)

| Stelle | Wortlaut | Beleg |
|---|---|---|
| Startseite H1 | „Pflege-Jobs in Berlin, bis zu 60% über Tarif" | Live, www.persos-personal.de |
| /pflegekraefte Hero | „Examinierte Pflegefachkraft in Berlin." + „Mehr Lohn, Wunschdienstplan und jede Minute wird bezahlt." | `FachkraefteHero.tsx:104-116` |
| Ads-Seiten Hero | „Krankenschwester / Pflegefachkraft in Berlin" usw. | `krankenschwester-berlin.astro:17`, `krankenpfleger-berlin.astro:16`, `zeitarbeit-pflege-berlin.astro:16-17`, `pflegeleasing-berlin.astro:16-17` |
| Menü Stufe 1 | „Pflegefachkräfte · 3-jährig examiniert", „Fachweiterbildung · FGKP & Spezialisierung" | `Header.tsx:10-23` |
| Gehaltsversprechen | „bis zu 60% über Tarif" (nur Prozent, keine Euro) | `jobsData.ts:490`, `quizProfil.ts:130,138` |

### 1.2 Wo die Seite Hilfskräfte anzieht (belegt)

| # | Stelle | Wortlaut / Mechanik | Beleg |
|---|---|---|---|
| H1 | Berufsgruppen-Auswahl in **jedem** Bewerbungsformular, auch auf den Fachkraft-Ads-Seiten | „Pflegehilfskraft ohne Erfahrung **(Quereinstieg willkommen)**" | `src/lib/berufsgruppen.ts:11`, genutzt in `KarriereBewerbung.tsx:241-243` und `QuickApplyModal.tsx` (Auswahl im Schritt 2) |
| H2 | Dieselbe Auswahl bietet „Interne Karriere bei Persos (Disposition, Buchhaltung, Sachbearbeitung)" an | 47 Einsendungen „Intern", davon 36 auf /pflegekraefte | `berufsgruppen.ts:12` |
| H3 | Menü, gleichrangig mit den Fachkräften | „Hilfskräfte · **Mit & ohne Ausbildung**" | `Header.tsx:24-29`, ebenso `src/pages/links.astro:52` |
| H4 | Jobkacheln auf /pflegekraefte **und auf allen Ads-Seiten** | H2 „Egal in welchem Bereich", Unterzeile „Von Pflegehilfskräften bis zur Intensivpflege" | `BerufsgruppenTabs.tsx:146-150`, eingebunden `FuerFachkraeftePage.tsx:70` ohne Bedingung |
| H5 | Qualifikationskarten mobil | Karte „1–2 Jahre Pflegeausbildung · APH, KPH oder PFA" mit fünf Hilfskraft-Jobs | `BenefitsShowcase.tsx:117-131` |
| H6 | Pflegehelfer-Jobseite | „Einstieg ohne Vorerfahrung möglich", Untertitel „mit oder ohne Basiskurs" | `jobsData.ts:250,254`; 45 Einsendungen, 44 Hilfskraft |
| H7 | Formular-Ton | „Bereit durchzustarten?" · „Ohne Lebenslauf. Ohne Anschreiben. 100% unverbindlich." | `KarriereBewerbung.tsx:171-176`, `FuerFachkraeftePage.tsx:113-116` |
| H8 | Hero-Button öffnet ein Modal **ohne** Vorbelegung der Berufsgruppe, auch auf Ads-Seiten | `QuickApplyModal` hat keinen `defaultBerufsgruppe`-Parameter | `QuickApplyModal.tsx:42-45,67`; `FachkraefteHero.tsx:121-127` |

H7 ist für Hilfskräfte ein starker Anreiz, für Fachkräfte neutral bis leicht abwertend (siehe 2.2).

### 1.3 Reihenfolge auf der Fachkraft-Seite (/pflegekraefte und alle Ads-Seiten)

`FuerFachkraeftePage.tsx:58-163`: Hero → Benefits → Lara → **Jobkacheln inklusive Hilfskräfte** →
(Ads: Trust-Karten + FAQ) → Prozess → **Quiz-Hinweis, der vom Formular wegführt** → Formular → FAQ → Kontakt.
Das Formular steht an Position 8 bis 9. Auf dem Weg dorthin liegen zwei Abzweige: die Jobkacheln
(öffnen Jobseiten) und der Quiz-Hinweis.

Die Ads-Seiten zeigen außerdem das volle Seitenmenü mit Einrichtungs-, Blog- und Quiz-Links
(sitewide `Header.tsx`). Eine Landingpage ohne Abzweige gibt es heute nicht.

---

## 2. Wo wir Fachkräfte vermutlich verlieren

### 2.1 Belegt (Code oder Daten)

| # | Befund | Beleg |
|---|---|---|
| B1 | Keine Gehaltszahl. Überall nur „außertariflich" oder „bis zu 60 %". Der eigene Standard erlaubt aber ausdrücklich „Nur Stundensätze oder ‚bis zu X€'" | `PERSOS_STANDARD.md:317-318`; Konzept Worktree `KONZEPT-2026-09-26-pflegefachkraft-berlin.md:21` („keine €-Zahl, Owner-Entscheid") |
| B2 | Eine einzige Seite nennt doch einen Betrag: FGKP/Intensiv „bis zu 6.200€ brutto*". Uneinheitlich | `jobsData.ts:608` |
| B3 | Das Quiz verspricht eine Berechnung („Berechne in 2 Minuten, was dir als Pflegekraft wirklich zusteht") und liefert als Ergebnis „Außertarifliche Vergütung*" ohne Zahl | Versprechen `BenefitsShowcase.tsx:431-438`, Ergebnis `src/lib/quizProfil.ts:40-154` |
| B4 | Der Quiz-Hinweis steht unmittelbar vor dem Formular und spricht genau die Zielgruppe an („Bist du GKP, OTA, FGKP oder Altenpfleger/in?") und schickt sie in einen Funnel mit 12 echten Einsendungen in fünf Monaten | `FuerFachkraeftePage.tsx:95-106`; `leads-monatlich.json` |
| B5 | Widersprüchliche Fakten, die Fachkräfte prüfen: Urlaubstage 32 gegen „bis zu 35"; „Volle Lohnfortzahlung ab Tag 1" widerspricht § 3 Abs. 3 EFZG (vier Wochen Wartezeit) | `JobDetailPage.tsx:24`, `BenefitsShowcase.tsx:345`, `FuerFachkraeftePage.tsx:433` (sichtbar auf /pflegekraefte, Ads-Seiten blenden die FAQ aus); Defektliste D2/D4 im Worktree-Konzept Z. 43-46 |
| B6 | Sprachhinweis zweimal verschieden: „Deutschkenntnisse erforderlich" gegen „mindestens B2" | `KarriereBewerbung.tsx:228-230`, `QuickApplyModal.tsx` Schritt 2 |
| B7 | Modal sagt „Nur zwei kurze Angaben." und fragt dann drei Felder ab | `QuickApplyModal.tsx:130` gegen Felder Vorname/Nachname/Telefon |
| B8 | Menü-Link „Alle Jobs ansehen" führt zum Formular, nicht zu den Jobs | `Header.tsx:185` (`/pflegekraefte#bewerbung`) |
| B9 | Keine namentlichen Einrichtungen, keine Stimmen von Fachkräften mit Berufsangabe; die Beweise sind Pauschalzahlen („120.000+ besetzte Schichten", „200+ Partner-Einrichtungen") | `FachkraefteHero.tsx:136-145`; Worktree-Konzept Z. 32-33 („kein Partner belegt") |
| B10 | Titel der Hauptseite nennt „Rettungsdienst & mehr", also keine Fokussierung | `src/pages/pflegekraefte.astro:10` |
| B11 | Fachkraft-Jobseiten sind klein: alle zusammen 27 Einsendungen, gegen 110 von Hilfskraft-Jobseiten | `leads-monatlich.json` |

### 2.2 Hypothesen (plausibel, nicht gemessen)

| # | Hypothese | Warum plausibel | Wie prüfbar |
|---|---|---|---|
| Y1 | „Ohne Lebenslauf, ohne Anschreiben, Quereinstieg willkommen" signalisiert Fachkräften „Massenware" und senkt die Wahrnehmung, hier werde Qualifikation bezahlt | Signaling: niedrige Hürde wird als niedriger Anspruch gelesen. Fachkräfte haben Alternativen (Knappheit auf Bewerberseite) | A/B-Test Formular-Kopf nach Einführung der Quellenfelder |
| Y2 | Die Suchbegriffe „Krankenschwester" und „Krankenpfleger" werden auch von Hilfskräften genutzt (Alltagssprache), daher 18 von 36 bzw. 12 von 25 Hilfskräfte | Die Seite spricht klar Fachkräfte an, trotzdem wählen Hilfskräfte aktiv um | Suchbegriffsbericht in Google Ads (Owner-Zugang) |
| Y3 | Fachkräfte vergleichen Angebote über Euro-Beträge; „bis zu 60 %" ohne Basis ist nicht einzuordnen (Anker fehlt) | Anchoring: ohne Referenzzahl bleibt der Prozentwert abstrakt. Portale zeigen Gehaltsspannen | Test mit belegter Stundenspanne (Hebel 3) |
| Y4 | Der Quiz-Hinweis vor dem Formular kostet Fachkraft-Bewerbungen | Hick's Law plus B4: zweite Option genau an der Entscheidungsstelle | Klicks auf „Passende Jobs finden" in GA4 (Event vorhanden? eigener `trackEvent` fehlt an diesem Link) |
| Y5 | Hilfskraft-Jobkacheln auf Fachkraft-Seiten ziehen Hilfskräfte, die über Ads gekommen sind, in die Hilfskraft-Jobseiten und von dort ins Formular | Pflegehelfer-Seite 45 Einsendungen, alle ohne Werbe-Kennung, die Kennung geht beim Seitenwechsel aber verloren (Zuordnung nur über Absende-URL) | Quellenfelder (Hebel 1) machen das sichtbar |

---

## 3. Conversion-Hebel für Fachkräfte

Reihenfolge nach Wirkung geteilt durch Aufwand. Hebel 1 ist Voraussetzung, damit alles Weitere messbar wird.

### Hebel 1 · Messbarkeit herstellen: Quelle, gclid und UTM in alle vier Formulare

- **Was ändern:**
  - *Owner, HubSpot-Formulareditor:* In Form C, A, B und D je ein verstecktes Feld für
    `hs_google_click_id` (Kontakt-Eigenschaft „Google ad click id") sowie `utm_source`, `utm_medium`,
    `utm_campaign`, `utm_term`, `utm_content` anlegen (Kontakt-Eigenschaften vorher anlegen, falls es sie nicht gibt).
    Grund: die Forms-API v3 verwirft Felder, die nicht im Formular stehen, still.
  - *Code danach:* Die Formulare senden `hs_google_click_id` schon (`KarriereBewerbung.tsx:98`,
    `QuickApplyModal.tsx:94`, `QuizPflegekraft.tsx:521`, `QuizEinrichtung.tsx:375`,
    `KlinikenAnfrageForm.tsx:103`). UTM wird gelesen und gespeichert (`src/lib/tracking.ts:1,20-39`), aber
    **nirgends gesendet**. Die fünf UTM-Felder müssen an denselben Stellen ergänzt werden.
  - *Ohne HubSpot-Arbeit sofort möglich:* in das bestehende `message`-Feld eine Zeile
    „Berufsgruppe vorbelegt: ja/unverändert/geändert" schreiben (`berufsgruppeNote`, `src/lib/hubspot.ts`).
    Damit wird die Verzerrung aus Befund 1 und 2 in Abschnitt 0 messbar.
  - 33 Einsendungen tragen keine Absende-Adresse („(keine Adresse)"); prüfen, welcher Weg `context.pageUri` leer lässt.
- **Warum:** Heute ist „ohne Werbe-Kennung" nur eine Obergrenze für organisch, und die Fachkraft-Zahl ist
  durch Vorbelegung verzerrt. Kein Hebel unten lässt sich ohne das beurteilen (Map ≠ Territory).
- **Wirkung:** keine direkte Conversion-Wirkung; ermöglicht Kosten je Fachkraft-Bewerbung je Kampagne und Keyword.
- **Aufwand:** Owner ca. 30 Minuten je Formular; Code klein.
- **Risiko:** gering. `form_submit_success` und `/bewerbung_gesendet` bleiben unberührt. Nach der Änderung
  mit einem Test-Submit gegen die API prüfen, dass HTTP 200 kommt und die Werte am Kontakt stehen
  (Testkontakte danach löschen oder als ZZTEST markieren, sonst verzerren sie wieder die Zählung).

### Hebel 2 · Die Hilfskraft-Auswahl aus den Fachkraft-Wegen nehmen

- **Was ändern:** Eine zweite, kurze Auswahlliste für Fachkraft-Kontexte (Ads-Seiten, neue
  Pflegefachkraft-Seite, Fachkraft-Jobseiten): die vier Fachkraft-Werte plus **ein** Sammelwert
  „Andere Qualifikation (Pflegehilfe, Assistenz)". „Quereinstieg willkommen" und „Interne Karriere"
  erscheinen dort nicht. Datei: `src/lib/berufsgruppen.ts` (neue Konstante), verwendet in
  `KarriereBewerbung.tsx:241` und `QuickApplyModal.tsx` Schritt 2.
- **Wichtig:** Der Sammelwert muss ein gültiger Wert der HubSpot-Auswahlliste sein, denn `berufsgruppe` ist
  Pflichtfeld und ein unbekannter oder leerer Wert ergibt HTTP 400 (`berufsgruppen.ts:67-83`,
  `research/healthcheck/data/pflichtfeld-beweis.json`). Also entweder einen bestehenden Wert nehmen
  („Qualifizierte Pflegehilfskraft (APH, KPH, PFA u. a.)") oder den Owner einen neuen Wert in HubSpot anlegen lassen.
- **Warum:** Choice Architecture / Default-Effekt: was im Menü steht, wird als eingeladen gelesen.
  „Willkommen" im Formular einer Fachkraft-Anzeige lädt aktiv ein (Beleg H1). „Interne Karriere" liefert
  47 fehlgeleitete Einsendungen (H2).
- **Wirkung:** Senkt den Hilfskraft- und Intern-Anteil auf Fachkraft-Seiten. Es erhöht die Zahl der
  Fachkräfte nicht direkt; es macht die Liste für Fachkräfte kürzer (8 → 5 Optionen, Hick's Law).
  Hilfskräfte können sich weiter bewerben, landen aber sauber gekennzeichnet.
- **Aufwand:** klein.
- **Risiko:** mittel für die Daten (Pflichtfeld, siehe oben), keines für die Conversion-Kette.

### Hebel 3 · Eine belegte Euro-Zahl als Anker neben „bis zu 60 %"

- **Was ändern:** Owner liefert eine belegbare Stundenspanne für examinierte Fachkräfte (zum Beispiel
  „ab X € bis Y € pro Stunde brutto, zzgl. steuerfreier Zuschläge") oder, falls das nicht gewünscht ist,
  den öffentlichen Tarifwert TV GVP als Ausgangspunkt („Grundlohn nach TV GVP: X €/Std., bei Persos bis zu 60 % darüber*").
  Einsetzen an: Ads-Seiten Hero-Unterzeile und Trust-Karte (`*-berlin.astro` Props), Quiz-Ergebnis
  (`quizProfil.ts:130,138`), neue Pflegefachkraft-Seite (Vergütungs-Bühne, Worktree-Konzept §6).
- **Warum:** Anchoring. Ein Prozentwert ohne Basis ist nicht vergleichbar (Y3). Der eigene Standard erlaubt
  Stundensätze und „bis zu X €" (`PERSOS_STANDARD.md:318`); der Verzicht beruht auf fehlendem Beleg, nicht auf einem Verbot.
  Zugleich B2 auflösen (einheitlich statt einmal 6.200 €).
- **Wirkung:** Hypothese, nicht quantifizierbar ohne Test. Gehaltsangaben gelten in Stellenanzeigen
  allgemein als starker Klickfaktor; für diese Seite ist das ungeprüft. Als A/B-Test aufsetzen.
- **Aufwand:** Owner-Entscheidung plus Beleg; Code klein.
- **Risiko:** rechtlich und reputativ: die Zahl muss für die genannte Gruppe tatsächlich erreichbar sein
  (Pflichtangaben-Grundsatz: eine Zusage ist eine Verpflichtung). Tracking unberührt.
- **Owner-Entscheidung.**

### Hebel 4 · Quiz-Hinweis vor dem Formular entfernen, Quiz-Versprechen reparieren

- **Was ändern:** Den Block `FuerFachkraeftePage.tsx:95-106` auf Ads-Seiten und /pflegekraefte entfernen
  (oder hinter das Formular setzen). Im Quiz das Versprechen „Berechne … was dir zusteht"
  (`BenefitsShowcase.tsx:431-438`) entweder mit einer echten Zahl einlösen (braucht Hebel 3) oder umformulieren
  („Finde heraus, welche Einsätze zu dir passen").
- **Warum:** B3 und B4. Ein Abzweig an der Entscheidungsstelle zu einem Funnel mit 12 echten Einsendungen
  in fünf Monaten (1 Fachkraft). Hick's Law. Ein gebrochenes Versprechen am Ende des Quiz senkt Vertrauen
  genau im Moment der Kontaktdaten-Abfrage.
- **Wirkung:** qualitativ positiv; wie viele Fachkräfte der Hinweis heute abzieht, ist ungemessen. Vorher
  einen `trackEvent` auf den Link setzen oder GA4-Klicks auf `/quiz` von /pflegekraefte auswerten.
- **Aufwand:** sehr klein.
- **Risiko:** keins für das Unantastbare. Das Quiz selbst und seine Danke-Seite bleiben unverändert.

### Hebel 5 · Ads-Seiten als echte Landingpages: Hilfskraft-Kacheln und Abzweige raus

- **Was ändern:** Bei `showAdsSections` die `BerufsgruppenTabs` (`FuerFachkraeftePage.tsx:70`) ausblenden
  oder auf die zwei Fachkraft-Tabs beschränken; die mobilen Qualifikationskarten
  (`BenefitsShowcase.tsx:117-131`, Karte „1–2 Jahre Pflegeausbildung") dort ebenfalls. Optional:
  Menü auf Ads-Seiten reduzieren (Logo, Telefon, „Jetzt bewerben").
- **Warum:** Landing-Page-Grundsatz „ein Ziel, keine Abzweige" (Message Match). Befund 1: 51 % Hilfskräfte
  auf Fachkraft-Anzeigen. Das neue Konzept im Worktree hat dieselbe Regel bereits („Ein Ziel: Seitensprünge
  entfernen", `KONZEPT-2026-09-26-pflegefachkraft-berlin.md:590`).
- **Wirkung:** Senkt vor allem den Hilfskraft-Anteil; ob die Fachkraft-Zahl steigt, hängt davon ab, wie viele
  Fachkräfte heute über die Kacheln zu Jobseiten abwandern (Fachkraft-Jobseiten gesamt nur 27, also vermutlich wenige).
- **Aufwand:** klein.
- **Risiko:** gering; `/pflegekraefte` (organisch, SEO) nicht mit ändern, die Kacheln sind dort interne Verlinkung.

### Hebel 6 · Hero-Modal mit Vorbelegung und stimmigem Text

- **Was ändern:** `QuickApplyModal` bekommt einen Parameter `defaultBerufsgruppe` wie `KarriereBewerbung`
  und nutzt die Fachkraft-Liste aus Hebel 2. Titel „Nur zwei kurze Angaben." an die drei Felder anpassen
  (`QuickApplyModal.tsx:130`). Sprachhinweis vereinheitlichen (B6).
- **Warum:** Der wichtigste Knopf (Hero, „Jetzt in 30 Sekunden bewerben") führt heute in ein Formular ohne
  Kontext (H8). Default-Effekt und Konsistenz: ein Versprechen, das beim ersten Blick nicht stimmt, kostet Vertrauen.
- **Wirkung:** weniger Reibung im zweiten Schritt; macht zusammen mit der Vorbelegungs-Zeile aus Hebel 1 die
  Gruppe verlässlicher messbar.
- **Aufwand:** klein.
- **Risiko:** gering; `pushFormSubmitSuccess` und Weiterleitung (`QuickApplyModal.tsx:105-106`) unverändert lassen.

### Hebel 7 · Formular-Kopf für Fachkräfte: Qualifikation statt „ohne alles"

- **Was ändern:** Auf Fachkraft-Seiten Kopf und Unterzeile des Formulars ersetzen: statt „Bereit
  durchzustarten? Ohne Lebenslauf. Ohne Anschreiben. 100% unverbindlich." (`KarriereBewerbung.tsx:171-176`,
  `FuerFachkraeftePage.tsx:111-120`) etwa „Deine Examensurkunde reicht. Wir melden uns innerhalb von 24 Stunden
  mit deiner Gehaltsaufstellung." Als Variante über einen Prop, damit Hilfskraft-Jobseiten den alten Ton behalten.
- **Warum:** Y1 (Signaling), Identität/Unity („für Examinierte"), Reziprozität (eine konkrete Gegenleistung:
  die Gehaltsaufstellung, die das Konzept ohnehin zusagt: „Vor der Unterschrift bekommst du deine persönliche
  Gehaltssimulation", Worktree-Konzept §6.2).
- **Wirkung:** Hypothese; ein Satz, gut A/B-testbar sobald Hebel 1 steht.
- **Aufwand:** sehr klein.
- **Risiko:** keins technisch. Die Zusage „Gehaltsaufstellung" muss im Recruiting-Alltag eingehalten werden (Owner).

### Hebel 8 · Neue Seite „Pflegefachmann & Pflegefachfrau: Jobs in Berlin" live nehmen und als Ads-Ziel nutzen

- **Was ändern:** Die gebaute, nicht live gestellte Seite im Worktree (`src/data/pflegefachkraft-berlin.ts`,
  Konzept Runden 1 bis 5) nach Owner-Freigabe live nehmen und als Ziel der Anzeigengruppen
  „Pflegefachkraft/Krankenschwester/Krankenpfleger" testen, parallel zu den bestehenden Ads-Seiten.
- **Warum:** Sie erfüllt bereits mehrere Hebel: Berufsbezeichnung in H1 (`pflegefachkraft-berlin.ts:57`),
  Vergütungsaufbau Baustein für Baustein, Formular auf der Seite mit Vorbelegung „Pflegefachkraft (3-jährig)",
  keine Seitensprünge, Google-Bewertungen statt erfundener Stimmen. Erst messen, dann bauen: das meiste ist fertig.
- **Offen dort:** Das Formular nutzt dieselbe `BERUFSGRUPPEN`-Liste mit „Quereinstieg willkommen"
  (Hebel 2 dort mitnehmen); keine Euro-Zahl (Hebel 3).
- **Wirkung:** besserer Message Match für Fachkraft-Suchbegriffe; Größe unbekannt, deshalb als Split testen.
- **Aufwand:** mittel (Freigabe, Prüfstand-Weg, Deploy).
- **Risiko:** Konzept Z. 331-352 behält Form C, `/bewerbung_gesendet` und `pushFormSubmitSuccess`; der
  Prüfstand braucht dort einen eigenen Weg (Konzept nennt das Deckungs-Gate). **Owner-Entscheidung.**

### Hebel 9 · Beweise, die Fachkräfte ernst nehmen

- **Was ändern:** Neben Formular und Hero zwei bis drei echte Google-Bewertungen **von Fachkräften mit
  Berufsangabe** (nur wenn der Text das hergibt, `reviews.json`), dazu Einsatzbereiche mit echten Fotos und,
  falls freigegeben, namentliche Einrichtungstypen oder Häuser. Fachfragen sichtbar beantworten:
  Anerkennung ausländischer Abschlüsse (LAGeSo), Station wählbar, Fachweiterbildung bezahlt.
  Dateien: `FachkraefteHero.tsx:136-145`, `AdsLandingSection` Trust-Karten über die Props der `*-berlin.astro`.
- **Warum:** Social Proof und Liking/Similarity wirken, wenn die Stimme der eigenen Gruppe entspricht.
  Pauschalzahlen („120.000+ Schichten") sind unprüfbar (B9).
- **Wirkung:** qualitativ positiv, klein bis mittel.
- **Aufwand:** mittel (Material vom Owner).
- **Risiko:** Keine KI-Fotos neben echten Zitaten; keine unbelegten Partnernamen.

### Hebel 10 · Widersprüche und Rechtsfehler beseitigen

- **Was ändern:** Urlaubstage vereinheitlichen (`JobDetailPage.tsx:24` gegen `BenefitsShowcase.tsx:345`);
  „Volle Lohnfortzahlung ab Tag 1" (`FuerFachkraeftePage.tsx:433`) korrigieren; Firmenname im Datenschutztext
  (`KarriereBewerbung.tsx:281`, laut Worktree-Konzept D3 abweichend vom Impressum); Menü-Link
  „Alle Jobs ansehen" auf die Jobliste statt auf das Formular (`Header.tsx:185`).
- **Warum:** Pratfall ist hier kein Vorteil: Fachkräfte kennen EFZG und Tarifurlaub. Ein falscher Satz
  entwertet alle anderen (Konsistenz, Vertrauen). Das Worktree-Konzept empfiehlt die Korrektur bereits (O7).
- **Wirkung:** kein messbarer Sprung, aber Voraussetzung für Glaubwürdigkeit.
- **Aufwand:** sehr klein.
- **Risiko:** keins technisch; Wortlaut vom Owner bestätigen lassen.

### Hebel 11 · Anzeigen: negative Keywords und Anzeigentext mit Qualifikation

- **Was ändern (Owner, Google Ads):** Negative Keywords wie „Pflegehelfer", „Pflegehilfe", „Pflegeassistent",
  „ohne Ausbildung", „Quereinsteiger", „Basiskurs"; Anzeigentext mit „examiniert" oder „3-jährige Ausbildung".
  Die Ads-Seiten sind `noIndex` (`krankenschwester-berlin.astro:12`), der Traffic kommt dort also nur aus Anzeigen.
- **Warum:** Y2. Vorab-Selektion in der Anzeige ist billiger als Selektion im Formular.
- **Wirkung:** senkt Kosten je Fachkraft; Größe erst mit Hebel 1 und dem Suchbegriffsbericht bewertbar.
- **Aufwand:** klein, Owner.
- **Risiko:** Volumen sinkt, das ist gewollt.

---

## 4. Einrichtungen (B2B): Hebel für mehr Kundenanfragen

Ausgangslage (bereinigt): 12 echte Anfragen über Form D in fünf Monaten, **0** über das Einrichtungs-Quiz.

1. **Form D kürzen.** Heute 11 Pflichtangaben einschließlich Anrede, Position, Einrichtungstyp und
   Freitext „Bedarf beschreiben" (`KlinikenAnfrageForm.tsx:23-34`). Vorschlag: Pflicht nur Name, Einrichtung,
   Telefon, E-Mail, Datenschutz; Bedarf als optionale Chips (Fachkraft, Hilfskraft, Intensiv; ab sofort,
   ab nächster Woche). Prinzip: Activation Energy, jedes Pflichtfeld ist eine Abbruchstelle. Risiko: prüfen,
   welche Felder in HubSpot als Pflicht markiert sind, sonst HTTP 400 (dieselbe Falle wie `berufsgruppe`).
2. **Einrichtungs-Quiz aus Menü und Seite nehmen oder in Form D aufgehen lassen.** 0 echte Einsendungen
   (`leads-monatlich.json`); verlinkt als „Bedarfsanalyse starten · 3 Min." im Mobilmenü (`Header.tsx:386`)
   und als erster Knopf auf /einrichtungen (live). Hick's Law: der erste Knopf führt in den Weg, der nie liefert.
3. **Rückruf in 2 Stunden als Hauptzusage mit Person.** Die Seite nennt „Reaktion in unter 2h" und Björn
   als Niederlassungsleitung (live). Das an den Knopf binden („Rückruf von Björn in 2 Stunden") statt
   „Jetzt Personal anfragen". Prinzip: Liking, konkrete Gegenleistung, Present Bias.
4. **Beweise für Einkäufer.** Laut Live-Abruf keine Kundenstimmen, keine Fallbeispiele, keine Preise.
   Owner liefert 2 bis 3 freigegebene Referenzen (Einrichtungstyp, Zeitraum, besetzte Dienste) oder eine
   Stundensatz-Spanne bzw. „Kalkulation am selben Tag". Authority und Social Proof wirken im B2B stärker
   als Pauschalzahlen. Owner-Material.
5. **Kopf-Knopf auf B2B-Seiten umstellen.** Der globale Header zeigt überall „Jetzt bewerben"
   (`Header.tsx:253`), auch auf /einrichtungen. Auf `/einrichtungen*` stattdessen „Personal anfragen".
   Prinzip: Message Match, ein Ziel pro Seite. Kleiner Eingriff, kein Tracking-Risiko.

---

## 5. Was mit dem Hilfskraft-Zustrom passieren soll

**Empfehlung: behalten, sauber trennen, nichts Neues hineinstecken.**

- **Behalten:** Die Hilfskraft-Jobseiten (Pflegehelfer 45, Sitzwache 32, PFA 12, weitere) liefern organisch
  rund 110 Einsendungen ohne Werbekosten. Die Seiten bleiben unverändert online, auch „Einstieg ohne
  Vorerfahrung" auf der Pflegehelfer-Seite (`jobsData.ts:254`), weil sie dort ehrlich ist.
- **Trennen:** Aus allen Fachkraft-Wegen raus (Hebel 2, 5, 11). Im Menü „Hilfskräfte" als letzte Gruppe und
  ohne „ohne Ausbildung" im Untertitel (`Header.tsx:24-29`), zum Beispiel „Pflegehilfe & Assistenz".
- **Vorbelegung korrigieren:** Sitzwache und Stationsassistent auf einen Hilfskraft-Wert statt
  „Funktionsfachkraft (ATA / OTA)" (`berufsgruppen.ts:49-50`). Das ist keine Conversion-Maßnahme, sondern
  eine Datenkorrektur: sonst zählt Persos Hilfskräfte weiter als Fachkräfte.
- **Keine neue Arbeit:** Keine Anzeigen, keine neuen Seiten, kein Quiz-Zweig für Hilfskräfte.
- **Owner, HubSpot:** eine Workflow-Regel, die Hilfskraft-Bewerbungen in eine eigene Pipeline oder Liste legt,
  damit die Disposition Fachkräfte zuerst anruft. Die 24-Stunden-Zusage gilt weiter für alle; sonst entsteht
  eine gebrochene Zusage auf der Seite.

---

## 6. Unantastbares, gegen das jeder Hebel geprüft wurde

Aus `KONZEPT-2026-09-19-quiz-funnel-ergebnisse.md:647-650` (Worktree): Route `/bewerbung_gesendet`, das
Inline-Script im `head-datalayer`-Slot, genau ein `form_submit_success` je Absendung, die Textanker
„Vielen Dank", „Dein persönliches Ergebnis", „Ihre Anfrage". Keiner der Hebel ändert diese Stellen.
Ausdrücklich **nicht** empfohlen: ein zweites Formular zur Qualifikationsabfrage auf der Danke-Seite, weil es
eine zweite Absendung erzeugt, die leicht ein zweites `form_submit_success` auslöst.

Zusätzlich gilt: `berufsgruppe` ist Pflichtfeld in Form C; jede neue Auswahlliste darf nur Werte senden,
die HubSpot kennt (`berufsgruppen.ts:67-83`).

## 7. Nebenbefund zur Doku

`docs/QUIZ_FLOW.md` beschreibt einen Quiz-Ablauf (Beruf, Arbeitsort, Priorität, Zeitraum) und ein Feld
`berufsgruppe`, die es im Code nicht mehr gibt. Tatsächlich: Schmerzpunkt, Beruf, Fachweiterbildung, Erfahrung,
Status, gesendet als `quiz_*`-Felder (`QuizPflegekraft.tsx:95-150,510-521`). Wer nach der Doku misst, misst das Falsche.

---

## Zusammenfassung

1. Bereinigt: 522 Bewerbungen (Form C), 46 % Hilfskraft, 30 % Fachkraft, 47 „Intern". Quiz Pflegekraft 12 echte, Einrichtungs-Quiz 0.
2. Die vier Fachkraft-Ads-Seiten liefern 51 % Hilfskräfte trotz Vorbelegung „Pflegefachkraft"; Fachkraft-Zahlen dort sind eine Obergrenze.
3. Sitzwache wird als „ATA/OTA" vorbelegt (`berufsgruppen.ts:49`): Hilfskräfte werden als Fachkräfte gezählt.
4. Jedes Formular lädt ein: „Quereinstieg willkommen" und „Interne Karriere" (`berufsgruppen.ts:11-12`).
5. Die Fachkraft-Seiten zeigen Hilfskraft-Kacheln und schicken Fachkräfte direkt vor dem Formular ins Quiz, das fast nichts liefert.
6. Keine Euro-Zahl, obwohl der eigene Standard Stundensätze erlaubt; das Quiz verspricht eine Berechnung und liefert keine.
7. Zuerst messbar machen: versteckte Felder für gclid und UTM in allen vier HubSpot-Formularen (Owner), UTM im Code mitsenden, Vorbelegung im `message` protokollieren.
8. Dann: Auswahlliste für Fachkraft-Wege kürzen, Quiz-Hinweis entfernen, Ads-Seiten ohne Abzweige, Modal vorbelegen.
9. Owner-Entscheidungen: belegte Stundenspanne, neue Pflegefachkraft-Seite live und als Ads-Ziel, negative Keywords.
10. B2B: Form D von 11 auf 5 Pflichtangaben, Einrichtungs-Quiz raus, Rückruf-Zusage mit Person, Referenzen, Header-Knopf auf B2B-Seiten.
11. Hilfskräfte: Jobseiten behalten, aus Fachkraft-Wegen trennen, keine neue Arbeit, eigene Pipeline in HubSpot.
12. Kein Hebel berührt `/bewerbung_gesendet`, den datalayer-Slot oder das eine `form_submit_success`.
