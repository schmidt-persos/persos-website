import { bisZu, WERT, GRUPPE } from "@/data/gehaelter";
import { LOHN, lohnSatz, type Lohngruppe } from "@/data/lohnbausteine";
// Welches Profil zeigt die Danke-Seite nach dem Pflegekraft-Quiz?
//
// WARUM ES DIESE DATEI GIBT: Diese Zuordnung stand ZWEIMAL im Projekt — einmal
// im (unerreichbaren) ResultScreen von QuizPflegekraft.tsx und einmal in
// DankePage.tsx. Die beiden sind auseinandergelaufen: Die Kopie in der
// DankePage verglich gegen die Schluessel "its"/"imc"/"op", waehrend das Quiz
// die PRAEFIXIERTEN Werte "fgkp-its"/"gkkp-imc" speichert. Kein Treffer, also
// griff immer der Fallback — und JEDER Fachpfleger sah "ITS", jeder
// Kinderkrankenpfleger sah "GKKP".
//
// Zwei Wahrheiten fuer dieselbe Sache waren der eigentliche Fehler. Hier ist die
// eine. Die Schluessel sind exakt die Werte, die QuizPflegekraft.tsx in
// sessionStorage schreibt (FGKP_OPTS / GKKP_OPTS).

export type AnswerMap = Record<string, string>;

export type Profil = {
  label: string;
  /** Endet auf "*", wenn eine Vergütungsaussage getroffen wird — der Stern wird
   *  beim Rendern durch <PayAsterisk /> ersetzt (Pflichtangabe). */
  vergütung: string;
  /** Mehrzeilig über "\n" — die Danke-Seite bricht daran um. */
  headline: string;
  subline: string;
  vorteile: string[];
  jobHref: string;
  jobLabel: string;
  isFachkraft: boolean;
  /** Nennt das Profil einen Hoechstwert, zeigt das Ergebnis die Lohnbausteine dieser Sheet-Zeilen (Owner 19.10.2026).
   *  Erste Gruppe = die Zahl des Profils; die Option „GKP / Pflegefachmann/-frau“ zeigt GKP (30 €) und PFM/PFF (28 €, Sheet 28.10.2026). */
  lohngruppen?: Lohngruppe[];
};

export function getProfil(answers: AnswerMap): Profil {
  const b = answers.beruf;
  const f = answers.fgkp_typ;
  const g = answers.gkkp_typ;

  if (b === "fgkp") {
    const map: Record<string, Profil> = {
      "fgkp-its": {
        label: "FGKP ITS",
        vergütung: "Höchste außertarifliche Vergütung*",
        headline: "Die höchste außertarifliche\nVergütung in Berlin.*",
        subline: "Als ITS-Fachkraft bist du das gefragteste Profil auf dem Berliner Pflegemarkt.",
        vorteile: ["Außertariflich – weit über dem TV GVP-Minimum", "Berlins führende ITS-Kliniken & Unikliniken", "Wunschdienstplan: Nacht, Tag oder gemischt", "Kein ungeplantes Einspringen"],
        jobHref: "/jobs/fgkp-its/", jobLabel: "ITS-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-anaesthesie": {
        label: "FGKP Anästhesie",
        vergütung: "Außertariflich · Fachweiterbildung anerkannt*",
        headline: "Anästhesie-Fachkraft.\nAußertariflich bezahlt.*",
        subline: "Berliner OP-Kliniken suchen dich dauerhaft. Dein Profil setzt Bedingungen – nicht umgekehrt.",
        vorteile: ["Außertarifliche Vergütung über TV GVP", "Führende Berliner OP- & Anästhesie-Einrichtungen", "Wunschdienstplan ab Tag 1", "Kein Einspringen, kein Druck"],
        jobHref: "/pflegekraefte/", jobLabel: "Alle Jobs ansehen", isFachkraft: true,
      },
      "fgkp-imc": {
        label: "FGKP IMC",
        vergütung: "Außertariflich · IMC-Spezialist*",
        headline: "IMC-Fachkraft.\nAußertariflich in Berlin.*",
        subline: "Berlins größte Klinikverbünde suchen IMC-Fachkräfte. Du wählst, wo du arbeitest.",
        vorteile: ["Außertarifliche Vergütung", "Alle großen Berliner Kliniken", "Wunschdienstplan", "Wohnortnahe Einsätze möglich"],
        jobHref: "/jobs/fgkp-imc/", jobLabel: "IMC-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-op": {
        label: "FGKP OP-Pflege",
        vergütung: "Außertariflich · Fachweiterbildung anerkannt*",
        headline: "OP-Pflege.\nAußertariflich in Bestlage.*",
        subline: "Führende Berliner OP-Einrichtungen. Dein Wunschdienstplan, deine Einrichtung.",
        vorteile: ["Außertarifliche Vergütung", "Viele Berliner OP-Einrichtungen zur Wahl", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen"],
        jobHref: "/jobs/fgkp-op-pflege/", jobLabel: "OP-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-notfall": {
        label: "FGKP Notfallpflege",
        vergütung: "Außertariflich · ZNA-Fachkraft*",
        headline: "ZNA-Fachkraft.\nAußertariflich bezahlt.*",
        subline: "Berliner Notaufnahmen & ZNA. Du entscheidest welche – und wann.",
        vorteile: ["Außertarifliche Vergütung", "Berliner Notaufnahmen & ZNA", "Wunschdienstplan", "200+ Einrichtungen zur Wahl"],
        jobHref: "/jobs/fgkp-notfallpflege/", jobLabel: "ZNA-Jobs ansehen", isFachkraft: true,
      },
    };
    return map[f] || {
      label: "FGKP",
      vergütung: "Außertarifliche Vergütung*",
      headline: "Fachweiterbildung.\nAußertariflich anerkannt.*",
      subline: "Deine Spezialisierung ist in Berlin gefragt. Wir bringen sie dahin wo sie am meisten zählt.",
      vorteile: ["Außertarifliche Vergütung", "Spezialisierung vollständig anerkannt", "Wunschdienstplan", "Kein Einspringen"],
      jobHref: "/pflegekraefte/", jobLabel: "FGKP-Jobs ansehen", isFachkraft: true,
    };
  }

  if (b === "gkkp") {
    const map: Record<string, Profil> = {
      "gkkp-its": {
        label: "GKKP ITS",
        vergütung: "Höchste außertarifliche Vergütung*",
        headline: "GKKP mit ITS-Erfahrung.\nDas stärkste Profil in Berlin.*",
        subline: "Kinderkliniken + ITS-Erfahrung: du bist das wertvollste Profil auf dem Markt.",
        vorteile: ["Höchste außertarifliche Vergütung", "Kinderkliniken + ITS-Einsätze möglich", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen"],
        jobHref: "/jobs/fgkp-its/", jobLabel: "ITS-Jobs ansehen", isFachkraft: true,
      },
      "gkkp-anaesthesie": {
        label: "GKKP Anästhesie",
        vergütung: "Außertariflich · Fachweiterbildung anerkannt*",
        headline: "GKKP Anästhesie.\nAußertariflich bezahlt.*",
        subline: "Anästhesie-Erfahrung als GKKP – in Berlin dauerhaft gefragt.",
        vorteile: ["Außertarifliche Vergütung", "Alle Berliner Anästhesie-Kliniken", "Wunschdienstplan", "Kein Einspringen"],
        jobHref: "/pflegekraefte/", jobLabel: "Alle Jobs ansehen", isFachkraft: true,
      },
      "gkkp-imc": {
        label: "GKKP IMC",
        vergütung: "Außertarifliche Vergütung*",
        headline: "GKKP IMC.\nAußertariflich in Berlin.*",
        subline: "Deine IMC-Erfahrung als GKKP öffnet die besten Berliner Kliniken.",
        vorteile: ["Außertarifliche Vergütung", "Kinderkliniken & IMC-Einsätze", "Wunschdienstplan", "200+ Einrichtungen"],
        jobHref: "/jobs/fgkp-imc/", jobLabel: "IMC-Jobs ansehen", isFachkraft: true,
      },
      "gkkp-allgemein": {
        label: "GKKP",
        vergütung: "Außertarifliche Vergütung*",
        headline: "GKKP.\nAußertariflich bezahlt.*",
        subline: "Kinderkrankenpflege in ganz Berlin. Dein Wunschdienstplan, deine Klinik.",
        vorteile: ["Außertarifliche Vergütung", "Alle Berliner Kinderkliniken", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen"],
        jobHref: "/pflegekraefte/", jobLabel: "Alle Jobs ansehen", isFachkraft: true,
      },
    };
    return map[g] || map["gkkp-allgemein"];
  }

  const profilMap: Record<string, Profil> = {
    gkp: {
      label: "GKP",
      vergütung: lohnSatz(LOHN[GRUPPE.gkp], bisZu(WERT.gkp)),
      // Text 19.10.2026: das Sternchen steht am Begriff in der Einordnungszeile darunter, nicht an der Zahl.
      headline: `Außertariflich.
${bisZu(WERT.gkp)}`,
      subline: "Wunschdienstplan. Kein Einspringen. Nachtdienste steuerfrei.",
      vorteile: [`Außertariflich – ${lohnSatz(LOHN[GRUPPE.gkp], bisZu(WERT.gkp))}`, "Wunschdienstplan: du entscheidest", "Kein ungeplantes Einspringen", "Nachtdienste brutto = netto (§ 3 EStG)"],
      jobHref: "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/", jobLabel: "GKP-Jobs ansehen", isFachkraft: true, lohngruppen: [GRUPPE.gkp, "pfm"],
    },
    ap: {
      label: "Altenpfleger/in",
      vergütung: lohnSatz(LOHN[GRUPPE.ap], bisZu(WERT.ap)),
      headline: "Außertariflich.\nAltenpflege ohne Dauerstress.*",
      subline: "Dein Plan, deine Einrichtung, deine Bedingungen. Ab Tag 1.",
      vorteile: [`Außertariflich – ${lohnSatz(LOHN[GRUPPE.ap], bisZu(WERT.ap))}`, "Pflegeheime & ambulant: deine Wahl", "Wunschdienstplan – du entscheidest", "Kein ungeplantes Einspringen"],
      jobHref: "/jobs/job-als-examinierte-altenpfleger-in-ap/", jobLabel: "AP-Jobs ansehen", isFachkraft: true, lohngruppen: [GRUPPE.ap],
    },
    ota: {
      label: "OTA",
      vergütung: "Außertariflich · Funktionsdienst*",
      headline: "OTA.\nAußertariflich in Berlin.*",
      subline: "Viele Berliner OP-Einrichtungen. Wunschdienstplan. Du wählst die Einrichtung.",
      vorteile: ["Außertarifliche Vergütung", "Führende Berliner OP-Einrichtungen", "Wunschdienstplan ab Tag 1", "Kein Einspringen"],
      jobHref: "/jobs/job-als-ota-op-schwester/", jobLabel: "OTA-Jobs ansehen", isFachkraft: true,
    },
    rettung: {
      label: "Rettungsdienst",
      vergütung: "Außertarifliche Bezahlung*",
      headline: "Rettungsdienst.\nAußertariflich bezahlt.*",
      subline: "Notaufnahmen, ZNA, Rettung – planbar und fair vergütet.",
      vorteile: ["Außertarifliche Vergütung", "Notaufnahmen & ZNA in ganz Berlin", "Planbare Schichten nach Wunsch", "200+ Berliner Einrichtungen"],
      jobHref: "/jobs/job-als-rettungssanitaeter-in/", jobLabel: "Rettungsdienst-Jobs ansehen", isFachkraft: true,
    },
    hilfskraft: {
      label: "Pflegeassistent/in",
      vergütung: "Top Bezahlung über Markt*",
      headline: "Top Bezahlung.\nDirekt. Ohne Umwege.*",
      subline: "Kein Lebenslauf. Kein Warten. Einstieg oft in 48 Stunden.",
      vorteile: ["Top Bezahlung über Marktdurchschnitt", "Kein Lebenslauf nötig", "Planbare Einsätze, kein Dauerstress", "Persönliche Betreuung durch Team Persos"],
      jobHref: "/jobs/job-als-pflegehelfer-in-ph/", jobLabel: "Hilfskraft-Jobs ansehen", isFachkraft: false,
    },
    mfa: {
      label: "MFA",
      vergütung: "Top Bezahlung über Markt*",
      headline: "MFA.\nTop Bezahlt in Berlin.*",
      subline: "MVZ, Praxen, ambulante Einrichtungen – flexible Einsätze nach deinem Plan.",
      vorteile: ["Top Bezahlung über Marktdurchschnitt", "MVZ, Praxen & ambulant in Berlin", "Flexible Arbeitszeiten nach Wunsch", "Persönliche Betreuung durch Team Persos"],
      jobHref: "/jobs/medizinische-fachangestellte-mfa/", jobLabel: "MFA-Jobs ansehen", isFachkraft: false,
    },
    other: {
      label: "Pflegekraft",
      vergütung: "Außertarifliche Bezahlung*",
      headline: "Außertariflich.\nIn Berlin richtig bezahlt.*",
      subline: "Wir finden das passende Angebot – egal welche Qualifikation.",
      vorteile: ["Außertarifliche oder Top-Bezahlung", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen", "200+ Berliner Einrichtungen"],
      jobHref: "/pflegekraefte/", jobLabel: "Alle Jobs ansehen", isFachkraft: true,
    },
  };
  return profilMap[b] || profilMap["other"];
}

/** Was der Bewerber im Quiz als Schmerzpunkt angekreuzt hat -> was Persos dazu sagt. */
export const PAIN_ANTWORTEN: Record<string, string> = {
  dienstplan: "Dein Dienstplan. Deine Regeln. Ab Tag 1.",
  einspringen: "Kein Anruf mehr, wenn du frei hast. Garantiert.",
  gehalt: "Außertariflich – weit über dem, was du jetzt bekommst.",
  wertschaetzung: "Du bist keine Nummer. Persönliche Betreuung durch Team Persos.",
  stress: "Planbare Einsätze. 200+ Einrichtungen = immer eine Lösung.",
  entwicklung: "200+ Einrichtungen. Neue Bereiche. Echter Erfahrungszuwachs.",
};

/** Wie lange bist du schon dabei? -> Klartext für die Danke-Seite. */
export const ERFAHRUNG_KLARTEXT: Record<string, string> = {
  "0-2": "0–2 Jahre Erfahrung",
  "3-5": "3–5 Jahre Erfahrung",
  "6-10": "6–10 Jahre Erfahrung",
  "10+": "über 10 Jahre Erfahrung",
};
