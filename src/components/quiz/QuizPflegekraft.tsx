import { pushFormSubmitSuccess } from "@/lib/conversion";
import type { Berufsgruppe } from "@/lib/berufsgruppen";
import React, { useState, useEffect, useRef } from "react";
import { z } from "zod";
import { sanitizeField, validateEmail, validateTelefon } from "@/lib/sanitize";
import { HoneypotField, isBot } from "@/components/shared/HoneypotField";
import { canSubmit, recordSubmit } from "@/lib/submitGuard";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import { PayAsterisk } from "@/components/shared/PayDisclaimerProvider";
import { ProgressDots, QuizShell, type AnswerMap } from "./QuizShared";

interface Option { value: string; label: string; icon: string; sub?: string; }
interface Step {
  id: string;
  question: string;
  sub?: string;
  options: Option[];
  multiSelect?: boolean;
  showIf?: (answers: AnswerMap) => boolean;
}

// ── Berufsgruppen ──────────────────────────────────────────────────────────────
const BERUFE: Option[] = [
  { value: "gkp",        label: "GKP / Pflegefachmann/-frau",            icon: "🩺", sub: "3-jährig examiniert" },
  { value: "ap",         label: "Altenpfleger/in (AP)",                   icon: "🤝", sub: "3-jährig examiniert" },
  { value: "gkkp",       label: "Gesundheits- & Kinderkrankenpfleger/in", icon: "👶", sub: "GKKP" },
  { value: "fgkp",       label: "Fachweiterbildung (FGKP)",               icon: "🎓", sub: "ITS, IMC, OP, Anästhesie…" },
  { value: "ota",        label: "OTA / OP-Pflege",                        icon: "🔬", sub: "Operationstechnisch" },
  { value: "rettung",    label: "Rettungsdienst (RS / NotSan)",           icon: "🚑", sub: "Notfallsanitäter/in" },
  { value: "hilfskraft", label: "Pflegefachassistent/in / Hilfskraft",    icon: "🧑‍⚕️", sub: "1–1,5 Jahre Ausbildung" },
  { value: "mfa",        label: "Medizinische Fachangestellte/r (MFA)",   icon: "📋", sub: "Arztpraxis, MVZ" },
  { value: "other",      label: "Anderes / bin mir nicht sicher",         icon: "🔍", sub: "" },
];

const FGKP_OPTS: Option[] = [
  { value: "fgkp-its",         label: "ITS – Intensivstation",         icon: "🫀", sub: "Höchste Nachfrage" },
  { value: "fgkp-anaesthesie", label: "Anästhesie / GKKP Anästhesie", icon: "💉", sub: "" },
  { value: "fgkp-imc",         label: "IMC – Intermediate Care",       icon: "📡", sub: "" },
  { value: "fgkp-op",          label: "OP-Pflege",                     icon: "🔬", sub: "" },
  { value: "fgkp-notfall",     label: "Notfallpflege / ZNA",           icon: "🆘", sub: "" },
  { value: "fgkp-andere",      label: "Andere Fachweiterbildung",      icon: "🎓", sub: "Onko, Palliativ, Reha…" },
];

const GKKP_OPTS: Option[] = [
  { value: "gkkp-its",         label: "GKKP Erfahrung ITS Erwachsene", icon: "🫀", sub: "Höchste Nachfrage" },
  { value: "gkkp-anaesthesie", label: "GKKP Erfahrung Anästhesie",     icon: "💉", sub: "" },
  { value: "gkkp-imc",         label: "GKKP Erfahrung IMC",            icon: "📡", sub: "" },
  { value: "gkkp-allgemein",   label: "Kinderkrankenpflege allgemein", icon: "👶", sub: "" },
];

// ── Uebersetzung in die HubSpot-Auswahlliste ─────────────────────────────────
// Das Quiz arbeitet mit kurzen Kuerzeln, das HubSpot-Feld "berufsgruppe" ist ein
// Auswahlfeld und nimmt nur exakt die Werte aus src/lib/berufsgruppen.ts an.
// Ein nicht passender Wert wird dort verworfen.
//
// Fuer Rettungsdienst, MFA und "weiss nicht" gibt es in der Auswahlliste bewusst
// KEINEN Eintrag. Statt einen falschen zu erfinden, bleibt das Auswahlfeld leer —
// die echte Angabe steht in jedem Fall im Freitextfeld (siehe QUIZ_KLARTEXT).
// An die Auswahlliste GEBUNDEN, nicht nur danebengeschrieben: der Werttyp ist
// `Berufsgruppe`, nicht `string`. Ein Tippfehler — etwa "(3-jaehrig)" statt
// "(3-jährig)" — wuerde sonst sauber kompilieren, jeden Prueflauf gruen lassen
// und von HubSpot still verworfen. Genau so ist BUG-14 entstanden.
const BERUF_ZU_HUBSPOT: Record<string, Berufsgruppe> = {
  gkp:        "Pflegefachkraft (3-jährig)",
  ap:         "Altenpflegefachkraft",
  gkkp:       "Pflegefachkraft (3-jährig)",
  fgkp:       "Fachpflegekraft (ITS / Beatmung / OP / Onkologie u.a.)",
  ota:        "Funktionsfachkraft (ATA / OTA)",
  hilfskraft: "Qualifizierte Pflegehilfskraft (APH / KPH / PFA u.a.)",
};

// Klartext fuer das Freitextfeld — damit im Kontakt lesbar steht, was gewaehlt
// wurde, unabhaengig davon wie HubSpot konfiguriert ist.
const QUIZ_KLARTEXT: Record<string, string> = {
  gkp: "GKP / Pflegefachmann-frau", ap: "Altenpfleger/in", gkkp: "Gesundheits- & Kinderkrankenpfleger/in",
  fgkp: "Fachweiterbildung (FGKP)", ota: "OTA / OP-Pflege", rettung: "Rettungsdienst (RS / NotSan)",
  hilfskraft: "Pflegefachassistent/in / Hilfskraft", mfa: "Medizinische Fachangestellte/r (MFA)",
  other: "Anderes / unsicher",
  "0-2": "0-2 Jahre", "3-5": "3-5 Jahre", "6-10": "6-10 Jahre", "10+": "mehr als 10 Jahre",
  klinik: "Festanstellung Klinik", pflege: "Festanstellung Altenpflege",
  zeitarbeit: "bereits in Zeitarbeit", pause: "aktuell nicht berufstaetig",
  dienstplan: "Dienstplan wird vorgesetzt", einspringen: "staendiges Einspringen",
  gehalt: "Bezahlung nicht leistungsgerecht", wertschaetzung: "fehlende Wertschaetzung",
  stress: "Dauerstress durch Unterbesetzung", entwicklung: "keine Entwicklungsmoeglichkeiten",
};
const klar = (v?: string) => (v || "").split(",").filter(Boolean).map((x) => QUIZ_KLARTEXT[x] || x).join(", ");

const STEPS: Step[] = [
  {
    id: "pain",
    question: "Was hält dich gerade zurück?",
    sub: "Wähle alles was auf dich zutrifft – das personalisiert dein Ergebnis.",
    multiSelect: true,
    options: [
      { value: "dienstplan",     label: "Dienstplan wird mir einfach vorgesetzt",          icon: "📅", sub: "Null Mitsprache" },
      { value: "einspringen",    label: "Ständiges Einspringen aus dem Frei",              icon: "😤", sub: "Kein planbares Leben" },
      { value: "gehalt",         label: "Meine Leistung wird nicht bezahlt wie sie es verdient", icon: "💶", sub: "Du gibst mehr als du bekommst" },
      { value: "wertschaetzung", label: "Fehlende Wertschätzung im Team",                 icon: "💔", sub: "Ich bin nur eine Nummer" },
      { value: "stress",         label: "Dauerstress durch Unterbesetzung",               icon: "🔥", sub: "Kein Ende in Sicht" },
      { value: "entwicklung",    label: "Keine Entwicklungsmöglichkeiten",                icon: "🚫", sub: "Stillstand nervt" },
    ],
  },
  {
    id: "beruf",
    question: "Was bist du von Beruf?",
    sub: "Wähle das was am besten zu dir passt.",
    options: BERUFE,
  },
  {
    id: "fgkp_typ",
    question: "Welche Fachweiterbildung hast du?",
    sub: "Das bestimmt dein persönliches Angebot.",
    options: FGKP_OPTS,
    showIf: (a) => a.beruf === "fgkp",
  },
  {
    id: "gkkp_typ",
    question: "Welche Spezialisierung hast du als GKKP?",
    sub: "Damit wir dir das richtige Angebot zusammenstellen.",
    options: GKKP_OPTS,
    showIf: (a) => a.beruf === "gkkp",
  },
  {
    id: "erfahrung",
    question: "Wie viele Jahre Berufserfahrung hast du?",
    sub: "Je mehr Erfahrung, desto besser dein Einstiegsangebot.",
    options: [
      { value: "0-2",  label: "0–2 Jahre",         icon: "🌱", sub: "Berufseinsteiger" },
      { value: "3-5",  label: "3–5 Jahre",          icon: "📈", sub: "Solide Basis" },
      { value: "6-10", label: "6–10 Jahre",         icon: "⭐", sub: "Erfahrene Fachkraft" },
      { value: "10+",  label: "Mehr als 10 Jahre",  icon: "🏆", sub: "Senior-Level" },
    ],
  },
  {
    id: "status",
    question: "Wo arbeitest du aktuell?",
    sub: "Bleibt komplett vertraulich.",
    options: [
      { value: "klinik",     label: "Festanstellung in einer Klinik",     icon: "🏥", sub: "Krankenhaus, Uniklinik…" },
      { value: "pflege",     label: "Festanstellung in der Altenpflege",  icon: "🏡", sub: "Pflegeheim, ambulant…" },
      { value: "zeitarbeit", label: "Bereits in der Zeitarbeit",          icon: "🔄", sub: "Aber nicht zufrieden" },
      { value: "pause",      label: "Gerade nicht berufstätig",           icon: "☀️", sub: "Elternzeit, Pause…" },
    ],
  },
];

// ── Vorteilsprofil – kein € mehr ──────────────────────────────────────────────
type Profil = {
  label: string;
  vergütung: string;      // "bis zu 60% über Tariflohn*" oder "Top Bezahlung*"
  headline: string;       // Große Result-Headline
  subline: string;        // Darunter
  vorteile: string[];     // 4 Stichpunkte
  jobHref: string;
  jobLabel: string;
  isFachkraft: boolean;
};

function getProfil(answers: AnswerMap): Profil {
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
        jobHref: "/jobs/fgkp-its", jobLabel: "ITS-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-anaesthesie": {
        label: "FGKP Anästhesie",
        vergütung: "Außertariflich · Fachweiterbildung anerkannt*",
        headline: "Anästhesie-Fachkraft.\nAußertariflich bezahlt.*",
        subline: "Berliner OP-Kliniken suchen dich dauerhaft. Dein Profil setzt Bedingungen – nicht umgekehrt.",
        vorteile: ["Außertarifliche Vergütung über TV GVP", "Führende Berliner OP- & Anästhesie-Einrichtungen", "Wunschdienstplan ab Tag 1", "Kein Einspringen, kein Druck"],
        jobHref: "/jobs/gkkp-anaesthesie", jobLabel: "Anästhesie-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-imc": {
        label: "FGKP IMC",
        vergütung: "Außertariflich · IMC-Spezialist*",
        headline: "IMC-Fachkraft.\nAußertariflich in Berlin.*",
        subline: "Berlins größte Klinikverbünde suchen IMC-Fachkräfte. Du wählst, wo du arbeitest.",
        vorteile: ["Außertarifliche Vergütung", "Alle großen Berliner Kliniken", "Wunschdienstplan", "Wohnortnahe Einsätze möglich"],
        jobHref: "/jobs/fgkp-imc", jobLabel: "IMC-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-op": {
        label: "FGKP OP-Pflege",
        vergütung: "Außertariflich · Fachweiterbildung anerkannt*",
        headline: "OP-Pflege.\nAußertariflich in Bestlage.*",
        subline: "Führende Berliner OP-Einrichtungen. Dein Wunschdienstplan, deine Einrichtung.",
        vorteile: ["Außertarifliche Vergütung", "Viele Berliner OP-Einrichtungen zur Wahl", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen"],
        jobHref: "/jobs/fgkp-op-pflege", jobLabel: "OP-Jobs ansehen", isFachkraft: true,
      },
      "fgkp-notfall": {
        label: "FGKP Notfallpflege",
        vergütung: "Außertariflich · ZNA-Fachkraft*",
        headline: "ZNA-Fachkraft.\nAußertariflich bezahlt.*",
        subline: "Berliner Notaufnahmen & ZNA. Du entscheidest welche – und wann.",
        vorteile: ["Außertarifliche Vergütung", "Berliner Notaufnahmen & ZNA", "Wunschdienstplan", "200+ Einrichtungen zur Wahl"],
        jobHref: "/jobs/fgkp-notfallpflege", jobLabel: "ZNA-Jobs ansehen", isFachkraft: true,
      },
    };
    return map[f] || {
      label: "FGKP",
      vergütung: "Außertarifliche Vergütung*",
      headline: "Fachweiterbildung.\nAußertariflich anerkannt.*",
      subline: "Deine Spezialisierung ist in Berlin gefragt. Wir bringen sie dahin wo sie am meisten zählt.",
      vorteile: ["Außertarifliche Vergütung", "Spezialisierung vollständig anerkannt", "Wunschdienstplan", "Kein Einspringen"],
      jobHref: "/pflegekraefte", jobLabel: "FGKP-Jobs ansehen", isFachkraft: true,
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
        jobHref: "/jobs/gkkp-its-erwachsene", jobLabel: "GKKP ITS-Jobs ansehen", isFachkraft: true,
      },
      "gkkp-anaesthesie": {
        label: "GKKP Anästhesie",
        vergütung: "Außertariflich · Fachweiterbildung anerkannt*",
        headline: "GKKP Anästhesie.\nAußertariflich bezahlt.*",
        subline: "Anästhesie-Erfahrung als GKKP – in Berlin dauerhaft gefragt.",
        vorteile: ["Außertarifliche Vergütung", "Alle Berliner Anästhesie-Kliniken", "Wunschdienstplan", "Kein Einspringen"],
        jobHref: "/jobs/gkkp-anaesthesie", jobLabel: "GKKP Anästhesie-Jobs", isFachkraft: true,
      },
      "gkkp-imc": {
        label: "GKKP IMC",
        vergütung: "Außertarifliche Vergütung*",
        headline: "GKKP IMC.\nAußertariflich in Berlin.*",
        subline: "Deine IMC-Erfahrung als GKKP öffnet die besten Berliner Kliniken.",
        vorteile: ["Außertarifliche Vergütung", "Kinderkliniken & IMC-Einsätze", "Wunschdienstplan", "200+ Einrichtungen"],
        jobHref: "/jobs/gkkp-imc", jobLabel: "GKKP IMC-Jobs ansehen", isFachkraft: true,
      },
      "gkkp-allgemein": {
        label: "GKKP",
        vergütung: "Außertarifliche Vergütung*",
        headline: "GKKP.\nAußertariflich bezahlt.*",
        subline: "Kinderkrankenpflege in ganz Berlin. Dein Wunschdienstplan, deine Klinik.",
        vorteile: ["Außertarifliche Vergütung", "Alle Berliner Kinderkliniken", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen"],
        jobHref: "/jobs/job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp", jobLabel: "GKKP-Jobs ansehen", isFachkraft: true,
      },
    };
    return map[g] || map["gkkp-allgemein"];
  }

  const profilMap: Record<string, Profil> = {
    gkp: {
      label: "GKP",
      vergütung: "Bis zu 60% über Tariflohn*",
      headline: "Außertariflich.\nBis zu 60% über Tarif.*",
      subline: "Wunschdienstplan. Kein Einspringen. Nachtdienste steuerfrei.",
      vorteile: ["Außertariflich – bis zu 60% über TV GVP", "Wunschdienstplan: du entscheidest", "Kein ungeplantes Einspringen", "Nachtdienste brutto = netto (§ 3 EStG)"],
      jobHref: "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", jobLabel: "GKP-Jobs ansehen", isFachkraft: true,
    },
    ap: {
      label: "Altenpfleger/in",
      vergütung: "Bis zu 60% über Tariflohn*",
      headline: "Außertariflich.\nAltenpflege ohne Dauerstress.*",
      subline: "Dein Plan, deine Einrichtung, deine Bedingungen. Ab Tag 1.",
      vorteile: ["Außertariflich – bis zu 60% über TV GVP", "Pflegeheime & ambulant: deine Wahl", "Wunschdienstplan – du entscheidest", "Kein ungeplantes Einspringen"],
      jobHref: "/jobs/job-als-examinierte-altenpfleger-in-ap", jobLabel: "AP-Jobs ansehen", isFachkraft: true,
    },
    ota: {
      label: "OTA",
      vergütung: "Außertariflich · Funktionsdienst*",
      headline: "OTA.\nAußertariflich in Berlin.*",
      subline: "Viele Berliner OP-Einrichtungen. Wunschdienstplan. Du wählst die Einrichtung.",
      vorteile: ["Außertarifliche Vergütung", "Führende Berliner OP-Einrichtungen", "Wunschdienstplan ab Tag 1", "Kein Einspringen"],
      jobHref: "/jobs/job-als-ota-op-schwester", jobLabel: "OTA-Jobs ansehen", isFachkraft: true,
    },
    rettung: {
      label: "Rettungsdienst",
      vergütung: "Außertarifliche Bezahlung*",
      headline: "Rettungsdienst.\nAußertariflich bezahlt.*",
      subline: "Notaufnahmen, ZNA, Rettung – planbar und fair vergütet.",
      vorteile: ["Außertarifliche Vergütung", "Notaufnahmen & ZNA in ganz Berlin", "Planbare Schichten nach Wunsch", "200+ Berliner Einrichtungen"],
      jobHref: "/jobs/job-als-rettungssanitaeter-in", jobLabel: "Rettungsdienst-Jobs ansehen", isFachkraft: true,
    },
    hilfskraft: {
      label: "Pflegeassistent/in",
      vergütung: "Top Bezahlung über Markt*",
      headline: "Top Bezahlung.\nDirekt. Ohne Umwege.*",
      subline: "Kein Lebenslauf. Kein Warten. Einstieg oft in 48 Stunden.",
      vorteile: ["Top Bezahlung über Marktdurchschnitt", "Kein Lebenslauf nötig", "Planbare Einsätze, kein Dauerstress", "Persönliche Betreuung durch Team Persos"],
      jobHref: "/jobs/job-als-pflegehelfer-in-ph", jobLabel: "Hilfskraft-Jobs ansehen", isFachkraft: false,
    },
    mfa: {
      label: "MFA",
      vergütung: "Top Bezahlung über Markt*",
      headline: "MFA.\nTop Bezahlt in Berlin.*",
      subline: "MVZ, Praxen, ambulante Einrichtungen – flexible Einsätze nach deinem Plan.",
      vorteile: ["Top Bezahlung über Marktdurchschnitt", "MVZ, Praxen & ambulant in Berlin", "Flexible Arbeitszeiten nach Wunsch", "Persönliche Betreuung durch Team Persos"],
      jobHref: "/jobs/medizinische-fachangestellte-mfa", jobLabel: "MFA-Jobs ansehen", isFachkraft: false,
    },
    other: {
      label: "Pflegekraft",
      vergütung: "Außertarifliche Bezahlung*",
      headline: "Außertariflich.\nIn Berlin richtig bezahlt.*",
      subline: "Wir finden das passende Angebot – egal welche Qualifikation.",
      vorteile: ["Außertarifliche oder Top-Bezahlung", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen", "200+ Berliner Einrichtungen"],
      jobHref: "/pflegekraefte", jobLabel: "Alle Jobs ansehen", isFachkraft: true,
    },
  };
  return profilMap[b] || profilMap["other"];
}

// ── Pain → Vorteil Mapping ────────────────────────────────────────────────────

function injectPayAsterisk(text: string): React.ReactNode {
  if (!text.endsWith("*")) return text;
  return <>{text.slice(0, -1)}<PayAsterisk /></>;
}


// ── Zod-Schema für LeadForm ────────────────────────────────────────────────
const leadSchema = z.object({
  vorname:  z.string().trim().min(1).max(50).refine(v => sanitizeField(v, 50) !== null, { message: "Ungültige Eingabe" }),
  nachname: z.string().trim().min(1).max(50).refine(v => sanitizeField(v, 50) !== null, { message: "Ungültige Eingabe" }),
  telefon:  z.string().trim().min(5).max(30).refine(v => validateTelefon(v), { message: "Ungültige Telefonnummer" }),
  email:    z.string().trim().refine(v => validateEmail(v), { message: "Ungültige E-Mail-Adresse" }),
});

const PAIN_ANTWORTEN: Record<string, string> = {
  dienstplan:     "Dein Dienstplan. Deine Regeln. Ab Tag 1.",
  einspringen:    "Kein Anruf mehr wenn du frei hast. Garantiert.",
  gehalt:         "Außertariflich – weit über dem was du jetzt bekommst.*",
  wertschaetzung: "Du bist keine Nummer. Persönliche Betreuung durch Team Persos.",
  stress:         "Planbare Einsätze. 200+ Einrichtungen = immer eine Lösung.",
  entwicklung:    "200+ Einrichtungen. Neue Bereiche. Echter Erfahrungszuwachs.",
};

// ── Option Card ───────────────────────────────────────────────────────────────
function OptionCard({ option, selected, onClick, multi }: {
  option: Option; selected: boolean; onClick: () => void; multi?: boolean;
}) {
  return (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.98 }}
      className={cn(
        "w-full text-left rounded-xl border transition-all duration-200 p-2.5 flex items-center gap-2.5 group",
        selected
          ? "border-transparent bg-gradient-to-r from-blue-600/30 to-orange-500/20 shadow-[0_0_0_2px_rgba(249,115,22,0.6),0_8px_32px_rgba(249,115,22,0.15)]"
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25"
      )}>
      <span className="text-xl shrink-0 w-8 text-center leading-none">{option.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("font-heading font-semibold text-[13px] leading-snug", selected ? "text-white" : "text-white/90")}>
          {option.label}
        </p>
        {option.sub && <p className="text-[10px] text-white/35 mt-0.5 font-body">{option.sub}</p>}
      </div>
      <div className={cn(
        "shrink-0 flex items-center justify-center transition-all duration-300",
        multi ? "w-5 h-5 rounded-md border-2" : "w-6 h-6 rounded-full border-2",
        selected ? "border-orange-400 bg-orange-400" : "border-white/25 group-hover:border-white/50"
      )}>
        {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>
    </motion.button>
  );
}

// ── Lead Form ─────────────────────────────────────────────────────────────────
function LeadForm({ answers, onSubmit, loading }: {
  answers: AnswerMap;
  onSubmit: (d: { vorname: string; nachname: string; telefon: string; email: string }) => void;
  loading: boolean;
}) {
  const [f, setF] = useState({ vorname: "", nachname: "", telefon: "", email: "" });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const profil = getProfil(answers);

  const validate = () => {
    const result = leadSchema.safeParse(f);
    if (result.success) return {};
    const e: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as string;
      if (!e[field]) e[field] = issue.message === "Ungültige Eingabe" ? "Ungültige Eingabe" :
        field === "email" ? "Gültige E-Mail eingeben" :
        field === "telefon" ? "Gültige Telefonnummer eingeben" :
        `${field.charAt(0).toUpperCase() + field.slice(1)} eingeben`;
    }
    return e;
  };

  const handleSubmit = () => {
    if (isBot(honeypot)) return; // Bot erkannt – still ignorieren
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(f);
  };

  return (
    <div>
      {/* Profil-Preview */}
      <div className="relative rounded-2xl overflow-hidden mb-5 p-5 border border-white/12"
        style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.15), rgba(249,115,22,0.08))" }}>
        <p className="text-white/50 text-[11px] font-heading uppercase tracking-widest mb-1">
          Dein Profil als {profil.label}
        </p>
        <p className="text-white font-heading font-extrabold text-[20px] leading-tight mb-3">
          {injectPayAsterisk(profil.vergütung)}
        </p>
        <div className="space-y-1.5">
          {profil.vorteile.slice(0, 3).map(v => (
            <div key={v} className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 text-emerald-400" strokeWidth={3} />
              </span>
              <span className="text-white/75 text-[12px] font-heading">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-white/60 text-[13px] font-body mb-5 leading-relaxed">
        Fast geschafft. Team Persos stellt jetzt dein persönliches Angebot zusammen –
        mit passendem Job, Einstiegsbedingungen und deinem Wunschdienstplan.{" "}
        <span className="text-white/35">Kostenlos. Kein Spam. Versprochen.</span>
      </p>

      <div className="space-y-1.5">
        <div className="grid grid-cols-2 gap-3">
          {[{ key: "vorname", label: "Vorname", ph: "Max" }, { key: "nachname", label: "Nachname", ph: "Mustermann" }].map(({ key, label, ph }) => (
            <div key={key}>
              <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">{label} *</label>
              <input value={f[key as keyof typeof f]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
                className={cn("w-full border rounded-xl px-3 py-2 placeholder-white/40 font-body text-[12px] outline-none transition-all duration-200",
                  errors[key] ? "border-red-400/60" : "border-white/15 focus:border-sky-400/60")} style={{ background: "rgba(255,255,255,0.1)", color: "#ffffff", caretColor: "#ffffff" }} />
              {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
            </div>
          ))}
        </div>
        {[{ key: "telefon", label: "Telefon", ph: "+49 30 …", type: "tel" }, { key: "email", label: "E-Mail", ph: "max@beispiel.de", type: "email" }].map(({ key, label, ph, type }) => (
          <div key={key}>
            <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">{label} *</label>
            <input type={type} value={f[key as keyof typeof f]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
              className={cn("w-full border rounded-xl px-3 py-2 placeholder-white/40 font-body text-[12px] outline-none transition-all duration-200",
                errors[key] ? "border-red-400/60" : "border-white/15 focus:border-sky-400/60")} style={{ background: "rgba(255,255,255,0.1)", color: "#ffffff", caretColor: "#ffffff" }} />
            {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
          </div>
        ))}
        <button type="button" onClick={handleSubmit} aria-label="Ergebnis anzeigen" disabled={loading}
          className="w-full h-[40px] rounded-xl font-heading font-bold text-[13px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2 shadow-[0_4px_20px_rgba(249,115,22,0.3)]">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Wird vorbereitet…</> : <>Mein Angebot anzeigen <ArrowRight className="w-4 h-4" /></>}
        </button>
        <p className="text-white/55 text-[11px] text-center font-body">Deine Daten werden vertraulich behandelt · Datenschutzerklärung</p>
        <HoneypotField value={honeypot} onChange={setHoneypot} />
      </div>
    </div>
  );
}

// ── Result Screen ─────────────────────────────────────────────────────────────
function ResultScreen({ answers, contact }: { answers: AnswerMap; contact: { vorname: string } }) {
  useEffect(() => {
    const t = setTimeout(() => { window.location.href = "/bewerbung_gesendet"; }, 5000);
    return () => clearTimeout(t);
  }, []);
  const profil = getProfil(answers);
  const pains = (answers.pain || "").split(",").filter(Boolean);

  const socialCount = (() => {
    const base = 247;
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return base + (dayOfYear % 31) + Math.floor(dayOfYear / 7) * 3;
  })();

  const headlineLines = profil.headline.split("\n");

  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>

      {/* BLOCK 1 – Identität + Social Proof */}
      <div className="text-center mb-4">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-orange-400 opacity-20 animate-pulse" />
          <div className="absolute inset-[3px] rounded-full flex items-center justify-center" style={{ background: "hsl(217,45%,9%)" }}>
            <span className="text-2xl">🎯</span>
          </div>
        </div>
        <p className="text-white/50 font-heading text-xs uppercase tracking-widest mb-3">
          {contact.vorname} – dein Ergebnis als {profil.label}
        </p>
        <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-1.5">
          <div className="flex -space-x-1">
            {["🧑‍⚕️","👩‍⚕️","🩺"].map((e,i) => (
              <span key={i} className="text-sm w-6 h-6 rounded-full bg-white/10 flex items-center justify-center border border-white/20" style={{fontSize:"11px"}}>{e}</span>
            ))}
          </div>
          <span className="text-white/55 text-[11px] font-heading">
            <strong className="text-white/90">{socialCount}</strong> Pflegekräfte diese Woche
          </span>
        </div>
      </div>

      {/* BLOCK 2 – Starke Headline ohne € */}
      <div className="rounded-2xl border border-white/12 p-4 mb-3 text-center"
        style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.12), rgba(249,115,22,0.06))" }}>
        <h2 className="font-heading font-extrabold text-[20px] md:text-[24px] text-white leading-tight mb-1.5">
          {headlineLines[0]}<br />
          <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
            {headlineLines[1]}
          </span>
        </h2>
        <p className="text-white/60 text-[14px] font-body">{profil.subline}</p>
      </div>

      {/* BLOCK 3 – Pain Mirror */}
      {pains.length > 0 && (
        <div className="bg-white/5 rounded-2xl p-3.5 mb-3 border border-white/10">
          <p className="text-white/40 text-[10px] font-heading uppercase tracking-widest mb-3">
            Was das für dich konkret bedeutet
          </p>
          <div className="space-y-2.5">
            {pains.slice(0, 4).map(p => PAIN_ANTWORTEN[p] && (
              <div key={p} className="flex items-start gap-2.5">
                <div className="w-4 h-4 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5 text-emerald-400" strokeWidth={3} />
                </div>
                <span className="text-white/80 text-[13px] font-heading leading-snug">{PAIN_ANTWORTEN[p]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BLOCK 4 – Vorteile des Berufs */}
      <div className="bg-white/5 rounded-2xl p-3.5 mb-3 border border-white/10">
        <p className="text-white/40 text-[10px] font-heading uppercase tracking-widest mb-3">
          Deine Vorteile bei Persos als {profil.label}
        </p>
        <div className="space-y-2">
          {profil.vorteile.map(v => (
            <div key={v} className="flex items-center gap-2.5">
              <span className="text-orange-400 text-sm shrink-0">→</span>
              <span className="text-white/75 text-[13px] font-heading">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* BLOCK 5 – Trust-Anker */}
      <div className="flex items-center justify-center gap-4 mb-3">
        {["Seit 2017 in Berlin", "4,9 ★ Google", "TV GVP + außertariflich"].map(t => (
          <span key={t} className="text-white/55 text-[10px] font-heading text-center leading-tight">{t}</span>
        ))}
      </div>

      {/* BLOCK 6 – Team Persos Box (kein Lara) */}
      <div className="bg-gradient-to-r from-sky-600/15 to-blue-600/8 border border-sky-500/20 rounded-2xl p-4 mb-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shrink-0 text-lg font-bold text-white font-heading">P</div>
        <p className="text-white/75 text-[13px] font-body text-left leading-relaxed">
          <strong className="text-white font-heading">Team Persos</strong> bereitet jetzt dein Angebot vor –
          mit passendem Job als {profil.label} und deinen Wunschbedingungen. Meldung innerhalb von{" "}
          <strong className="text-white">24h</strong>.
        </p>
      </div>

      {/* CTAs */}
      <a href="/pflegekraefte#bewerbung"
        className="block w-full h-[40px] rounded-xl font-heading font-bold text-[13px] text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(37,99,235,0.3)] mb-3">
        Jetzt bewerben <ArrowRight className="w-4 h-4" />
      </a>
      <a href={profil.jobHref}
        className="block w-full h-[38px] rounded-xl font-heading font-semibold text-[12px] text-white/60 border border-white/15 hover:border-sky-500/40 hover:text-white/85 transition-all duration-200 flex items-center justify-center gap-2 mb-3">
        {profil.jobLabel} <ArrowRight className="w-3.5 h-3.5" />
      </a>

      {/* WhatsApp Share – ohne € */}
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`Ich hab gerade rausgefunden was mir als ${profil.label} bei Persos Berlin zusteht – ${profil.isFachkraft ? "außertariflich, " : ""}Wunschdienstplan, kein Einspringen. Mach den Check: https://www.persos-personal.de/quiz`)}`}
        target="_blank" rel="noopener noreferrer"
        className="block w-full h-[46px] rounded-xl font-heading font-semibold text-[13px] text-emerald-400 border border-emerald-500/25 hover:border-emerald-400/50 hover:bg-emerald-500/8 transition-all duration-200 flex items-center justify-center gap-2">
        <span>📲</span> Ergebnis per WhatsApp teilen
      </a>

      <p className="text-white/20 text-[11px] text-center font-body mt-4">
        *Außertarifliche Vergütung nach TV GVP + individuelle Vereinbarung. Unverbindlich. Kostenlos.
      </p>
      <p className="text-white/55 text-[12px] text-center mt-6 font-body">
        Du wirst in wenigen Sekunden weitergeleitet...
      </p>
    </motion.div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function QuizPflegekraft() {
  const tracking = useTrackingParams();
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [multiSelected, setMultiSelected] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [contact, setContact] = useState<{ vorname: string; nachname: string; telefon: string; email: string } | null>(null);
  const [dir, setDir] = useState(1);

  const activeSteps = STEPS.filter(s => !s.showIf || s.showIf(answers));
  const [stepIdx, setStepIdx] = useState(0);
  const TOTAL = activeSteps.length + 1;
  const currentStep = activeSteps[stepIdx];
  const isLeadStep = stepIdx === activeSteps.length;
  const isMulti = currentStep?.multiSelect;

  useEffect(() => {
    if (!isLeadStep && currentStep) {
      if (isMulti) {
        const saved = answers[currentStep.id];
        setMultiSelected(saved ? saved.split(",").filter(Boolean) : []);
        setSelected(null);
      } else {
        setSelected(answers[currentStep.id] ?? null);
        setMultiSelected([]);
      }
    }
  }, [stepIdx]);

  const toggleMulti = (val: string) => setMultiSelected(p => p.includes(val) ? p.filter(v => v !== val) : [...p, val]);
  const canNext = isMulti ? multiSelected.length > 0 : !!selected;

  // Scroll zur Oberkante der Quiz-Card bei jedem Schrittwechsel
  const goNext = () => {
    if (!canNext) return;
    const val = isMulti ? multiSelected.join(",") : selected!;
    let newAnswers = { ...answers, [currentStep.id]: val };
    // Wenn Beruf geändert wird: abhängige Spezialisierungsfelder löschen
    // Sonst bleibt z.B. fgkp_typ aus einer alten Auswahl erhalten und
    // getProfil() liefert das falsche Ergebnis für den neu gewählten Beruf
    if (currentStep.id === "beruf") {
      const { fgkp_typ, gkkp_typ, ...rest } = newAnswers;
      newAnswers = rest;
    }
    setAnswers(newAnswers);
    trackEvent("quiz_step_complete", { step: currentStep.id, answer: val });
    setDir(1);
    setStepIdx(i => i + 1);
    setSelected(null);
    setMultiSelected([]);
  };

  const goBack = () => {
    if (stepIdx === 0) return;
    setDir(-1);
    setStepIdx(i => i - 1);
  };

  const handleLeadSubmit = async (data: typeof contact & {}) => {
    if (!canSubmit("quiz-pflegekraft")) return; // Throttle
    setLoading(true);
    trackEvent("quiz_lead_submit", { beruf: answers.beruf, fgkp: answers.fgkp_typ, gkkp: answers.gkkp_typ });
    let gesendet = true;
    try {
      const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/26928242/18fdbec0-c6b6-49b8-9ba4-2ce0c3de6506`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname",      value: data.vorname },
            { name: "lastname",       value: data.nachname },
            { name: "phone",          value: data.telefon },
            { name: "email",          value: data.email },
            { name: "quiz_schmerz",   value: answers.pain },
            { name: "berufsgruppe",       value: BERUF_ZU_HUBSPOT[answers.beruf] || "" },
            { name: "message",            value: berufsgruppeNote(
              BERUF_ZU_HUBSPOT[answers.beruf] || klar(answers.beruf),
              [
                `Aus dem Quiz fuer Pflegekraefte`,
                `Beruf: ${klar(answers.beruf)}`,
                answers.fgkp_typ ? `Fachweiterbildung: ${answers.fgkp_typ.replace("fgkp-", "")}` : "",
                answers.gkkp_typ ? `Spezialisierung: ${answers.gkkp_typ.replace("gkkp-", "")}` : "",
                `Berufserfahrung: ${klar(answers.erfahrung)}`,
                `Aktuell: ${klar(answers.status)}`,
                `Was zurueckhaelt: ${klar(answers.pain)}`,
              ].filter(Boolean).join(" | ")) },
            { name: "quiz_fgkp",      value: answers.fgkp_typ || "" },
            { name: "quiz_gkkp",      value: answers.gkkp_typ || "" },
            { name: "quiz_erfahrung", value: answers.erfahrung },
            { name: "quiz_status",    value: answers.status },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { setLoading(false); meldeSendefehler("quiz_pflegekraft"); return; }
    recordSubmit("quiz-pflegekraft"); setLoading(false); if (typeof window !== "undefined") { pushFormSubmitSuccess({ form_id: "quiz_pflegekraft", extra: { form_type: "quiz_pflegekraft" } }); try { sessionStorage.setItem("persosQuizResult", JSON.stringify({ quiz: "pflegekraft", answers, vorname: data.vorname })); } catch(_) {} window.location.href = "/bewerbung_gesendet"; }
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  const title = (
    <>
      Was steht dir als Pflegekraft{" "}
      <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
        in Berlin wirklich zu?
      </span>
    </>
  );

  return (
    <QuizShell title={title} subtitle="2 Minuten · Kostenlos · Unverbindlich" done={done}>
      {!done ? (
        <>
          <ProgressDots current={stepIdx} total={TOTAL} />
          {isLeadStep ? (
            <LeadForm answers={answers} onSubmit={handleLeadSubmit} loading={loading} />
          ) : (
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div key={stepIdx} custom={dir} variants={slideVariants} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
                <div className="mb-3">
                  <h2 className="font-heading font-bold text-[15px] md:text-[17px] text-white leading-snug mb-0.5">{currentStep.question}</h2>
                  {currentStep.sub && <p className="text-white/45 text-[12px] font-body">{currentStep.sub}</p>}
                </div>
                <div className="space-y-1.5 mb-3">
                  {currentStep.options.map((opt, i) => (
                    <motion.div key={opt.value} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.25 }}>
                      <OptionCard
                        option={opt}
                        selected={isMulti ? multiSelected.includes(opt.value) : selected === opt.value}
                        onClick={() => isMulti ? toggleMulti(opt.value) : setSelected(opt.value)}
                        multi={isMulti}
                      />
                    </motion.div>
                  ))}
                </div>
                {isMulti && multiSelected.length > 0 && (
                  <p className="text-white/35 text-[12px] font-body text-center mb-3">
                    {multiSelected.length} ausgewählt – Weiter wenn du fertig bist
                  </p>
                )}
                <div className="flex items-center gap-3">
                  {stepIdx > 0 && (
                    <button type="button" onClick={goBack}
                      className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-[13px] font-heading transition-colors duration-200">
                      <ChevronLeft className="w-4 h-4" /> Zurück
                    </button>
                  )}
                  <button type="button" onClick={goNext} disabled={!canNext}
                    className={cn("flex-1 h-[42px] rounded-xl font-heading font-bold text-[13px] text-white transition-all duration-300 flex items-center justify-center gap-2",
                      canNext ? "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-[0_4px_20px_rgba(37,99,235,0.3)]" : "bg-white/10 cursor-not-allowed text-white/55")}>
                    Weiter <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </>
      ) : (
        <ResultScreen answers={answers} contact={contact!} />
      )}
    </QuizShell>
  );
}
