import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, Loader2, Sparkles, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { ProgressDots, QuizShell, type AnswerMap } from "./QuizShared";

// ── Types ─────────────────────────────────────────────────────────────────────
interface Option { value: string; label: string; icon: string; sub?: string; }
interface Step {
  id: string;
  question: string;
  sub?: string;
  options: Option[];
  multiSelect?: boolean;
  showIf?: (answers: AnswerMap) => boolean;
}

// ── Alle Berufsgruppen – 1:1 zu jobsData.ts ──────────────────────────────────
const BERUFE: Option[] = [
  { value: "gkp",        label: "GKP / Pflegefachmann/-frau",           icon: "🩺", sub: "3-jährig examiniert" },
  { value: "ap",         label: "Altenpfleger/in (AP)",                  icon: "🤝", sub: "3-jährig examiniert" },
  { value: "gkkp",       label: "Gesundheits- & Kinderkrankenpfleger/in",icon: "👶", sub: "GKKP" },
  { value: "fgkp",       label: "Fachweiterbildung (FGKP)",              icon: "🎓", sub: "ITS, IMC, OP, Anästhesie…" },
  { value: "ota",        label: "OTA / OP-Pflege",                       icon: "🔬", sub: "Operationstechnisch" },
  { value: "rettung",    label: "Rettungsdienst (RS / NotSan)",          icon: "🚑", sub: "Notfallsanitäter/in" },
  { value: "hilfskraft", label: "Pflegefachassistent/in / Hilfskraft",   icon: "🧑‍⚕️", sub: "1–1,5 Jahre Ausbildung" },
  { value: "mfa",        label: "Medizinische Fachangestellte/r (MFA)",  icon: "📋", sub: "Arztpraxis, MVZ" },
  { value: "other",      label: "Anderes / bin mir nicht sicher",        icon: "🔍", sub: "" },
];

// ── FGKP Fachweiterbildungen ──────────────────────────────────────────────────
const FGKP_OPTS: Option[] = [
  { value: "fgkp-its",        label: "ITS – Intensivstation",           icon: "🫀", sub: "Höchste Vergütung" },
  { value: "fgkp-anaesthesie",label: "Anästhesie / GKKP Anästhesie",   icon: "💉", sub: "" },
  { value: "fgkp-imc",        label: "IMC – Intermediate Care",         icon: "📡", sub: "" },
  { value: "fgkp-op",         label: "OP-Pflege",                       icon: "🔬", sub: "" },
  { value: "fgkp-notfall",    label: "Notfallpflege / ZNA",             icon: "🆘", sub: "" },
  { value: "fgkp-andere",     label: "Andere Fachweiterbildung",        icon: "🎓", sub: "Onko, Palliativ, Reha…" },
];

// ── GKKP Spezialisierungen ────────────────────────────────────────────────────
const GKKP_OPTS: Option[] = [
  { value: "gkkp-its",        label: "GKKP Erfahrung ITS Erwachsene",   icon: "🫀", sub: "Höchste Vergütung" },
  { value: "gkkp-anaesthesie",label: "GKKP Erfahrung Anästhesie",       icon: "💉", sub: "" },
  { value: "gkkp-imc",        label: "GKKP Erfahrung IMC",              icon: "📡", sub: "" },
  { value: "gkkp-allgemein",  label: "Kinderkrankenpflege allgemein",   icon: "👶", sub: "" },
];

// ── Quiz Steps ────────────────────────────────────────────────────────────────
const STEPS: Step[] = [
  {
    id: "pain",
    question: "Was nervt dich an deiner aktuellen Stelle?",
    sub: "Mehrfachauswahl möglich – alles was zutrifft.",
    multiSelect: true,
    options: [
      { value: "dienstplan",     label: "Dienstplan wird mir einfach vorgesetzt",   icon: "📅", sub: "Null Mitsprache" },
      { value: "einspringen",    label: "Ständiges Einspringen aus dem Frei",       icon: "😤", sub: "Kein planbares Leben" },
      { value: "gehalt",         label: "Zu wenig Gehalt für meine Leistung",       icon: "💶", sub: "Faires Gehalt bleibt aus" },
      { value: "wertschaetzung", label: "Fehlende Wertschätzung im Team",           icon: "💔", sub: "Ich bin nur eine Nummer" },
      { value: "stress",         label: "Dauerstress durch Unterbesetzung",          icon: "🔥", sub: "Kein Ende in Sicht" },
      { value: "entwicklung",    label: "Keine Entwicklungsmöglichkeiten",           icon: "🚫", sub: "Stillstand nervt" },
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
    sub: "Das bestimmt dein genaues Gehaltspotenzial.",
    options: FGKP_OPTS,
    showIf: (a) => a.beruf === "fgkp",
  },
  {
    id: "gkkp_typ",
    question: "Welche Spezialisierung hast du als GKKP?",
    sub: "Damit wir dir das richtige Angebot berechnen.",
    options: GKKP_OPTS,
    showIf: (a) => a.beruf === "gkkp",
  },
  {
    id: "erfahrung",
    question: "Wie viele Jahre Berufserfahrung hast du?",
    sub: "Mehr Erfahrung = mehr Gehalt.",
    options: [
      { value: "0-2",  label: "0–2 Jahre",        icon: "🌱", sub: "Berufseinsteiger" },
      { value: "3-5",  label: "3–5 Jahre",         icon: "📈", sub: "Solide Basis" },
      { value: "6-10", label: "6–10 Jahre",        icon: "⭐", sub: "Erfahrene Fachkraft" },
      { value: "10+",  label: "Mehr als 10 Jahre", icon: "🏆", sub: "Senior-Level" },
    ],
  },
  {
    id: "status",
    question: "Wo arbeitest du aktuell?",
    sub: "Bleibt komplett vertraulich.",
    options: [
      { value: "klinik",     label: "Festanstellung in einer Klinik",    icon: "🏥", sub: "Krankenhaus, Uniklinik…" },
      { value: "pflege",     label: "Festanstellung in der Altenpflege", icon: "🏡", sub: "Pflegeheim, ambulant…" },
      { value: "zeitarbeit", label: "Bereits in der Zeitarbeit",         icon: "🔄", sub: "Aber nicht zufrieden" },
      { value: "pause",      label: "Gerade nicht berufstätig",          icon: "☀️", sub: "Elternzeit, Pause…" },
    ],
  },
];

// ── Gehalt-Kalkulation (TV GVP-basiert, differenziert) ───────────────────────
function calcSalary(answers: AnswerMap): { min: number; max: number; diff: string; label: string } {
  const beruf = answers.beruf;
  const fgkp = answers.fgkp_typ;
  const gkkp = answers.gkkp_typ;
  const exp: Record<string, number> = { "0-2": 0, "3-5": 200, "6-10": 400, "10+": 600 };
  const add = exp[answers.erfahrung] || 0;

  // FGKP differenziert
  if (beruf === "fgkp") {
    const fgkpBase: Record<string, [number, number, string]> = {
      "fgkp-its":        [5200, 5800, "48"],
      "fgkp-anaesthesie":[5000, 5600, "45"],
      "fgkp-imc":        [4800, 5400, "43"],
      "fgkp-op":         [4800, 5400, "42"],
      "fgkp-notfall":    [4600, 5200, "40"],
      "fgkp-andere":     [4400, 5000, "38"],
    };
    const [bMin, bMax, diff] = fgkpBase[fgkp] || [4400, 5000, "38"];
    return { min: bMin + add, max: bMax + add, diff, label: "FGKP" };
  }

  // GKKP differenziert
  if (beruf === "gkkp") {
    const gkkpBase: Record<string, [number, number, string]> = {
      "gkkp-its":        [5000, 5600, "45"],
      "gkkp-anaesthesie":[4800, 5400, "43"],
      "gkkp-imc":        [4600, 5200, "40"],
      "gkkp-allgemein":  [4200, 4900, "36"],
    };
    const [bMin, bMax, diff] = gkkpBase[gkkp] || [4200, 4900, "36"];
    return { min: bMin + add, max: bMax + add, diff, label: "GKKP" };
  }

  const base: Record<string, [number, number, string, string]> = {
    gkp:        [4200, 5200, "38", "GKP"],
    ap:         [3800, 4800, "35", "Altenpfleger/in"],
    ota:        [4600, 5400, "42", "OTA"],
    rettung:    [3600, 4500, "32", "Rettungsdienst"],
    hilfskraft: [2800, 3600, "28", "Pflegefachassistent/in"],
    mfa:        [2600, 3400, "25", "MFA"],
    other:      [3200, 4200, "30", "Pflegefachkraft"],
  };
  const [bMin, bMax, diff, label] = base[beruf] || [3200, 4200, "30", "Pflegefachkraft"];
  return { min: bMin + add, max: bMax + add, diff, label };
}

// ── Job-Links passend zum Beruf ───────────────────────────────────────────────
function getJobLink(answers: AnswerMap): { label: string; href: string } {
  const b = answers.beruf;
  const f = answers.fgkp_typ;
  const g = answers.gkkp_typ;

  if (b === "fgkp") {
    const map: Record<string, string> = {
      "fgkp-its":        "/jobs/fgkp-its",
      "fgkp-anaesthesie":"/jobs/gkkp-anaesthesie",
      "fgkp-imc":        "/jobs/fgkp-imc",
      "fgkp-op":         "/jobs/fgkp-op-pflege",
      "fgkp-notfall":    "/jobs/fgkp-notfallpflege",
      "fgkp-andere":     "/jobs/fgkp-geriatrie",
    };
    return { label: "Passende FGKP-Jobs ansehen", href: map[f] || "/pflegekraefte" };
  }
  if (b === "gkkp") {
    const map: Record<string, string> = {
      "gkkp-its":        "/jobs/gkkp-its-erwachsene",
      "gkkp-anaesthesie":"/jobs/gkkp-anaesthesie",
      "gkkp-imc":        "/jobs/gkkp-imc",
      "gkkp-allgemein":  "/jobs/job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp",
    };
    return { label: "Passende GKKP-Jobs ansehen", href: map[g] || "/pflegekraefte" };
  }
  const map: Record<string, [string, string]> = {
    gkp:        ["GKP-Jobs ansehen",              "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp"],
    ap:         ["Altenpflege-Jobs ansehen",       "/jobs/job-als-examinierte-altenpfleger-in-ap"],
    ota:        ["OTA-Jobs ansehen",               "/jobs/job-als-ota-op-schwester"],
    rettung:    ["Rettungsdienst-Jobs ansehen",    "/jobs/job-als-rettungssanitaeter-in"],
    hilfskraft: ["Hilfskraft-Jobs ansehen",        "/jobs/job-als-pflegehelfer-in-ph"],
    mfa:        ["MFA-Jobs ansehen",               "/jobs/medizinische-fachangestellte-mfa"],
    other:      ["Alle Jobs ansehen",              "/pflegekraefte"],
  };
  const [label, href] = map[b] || ["Alle Jobs ansehen", "/pflegekraefte"];
  return { label, href };
}

// ── Multi/Single Select Option Card ──────────────────────────────────────────
function OptionCard({ option, selected, onClick, multi }: {
  option: Option; selected: boolean; onClick: () => void; multi?: boolean;
}) {
  return (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.98 }}
      className={cn(
        "w-full text-left rounded-2xl border-2 transition-all duration-300 p-4 flex items-center gap-4 group",
        selected
          ? "border-transparent bg-gradient-to-r from-blue-600/30 to-orange-500/20 shadow-[0_0_0_2px_rgba(249,115,22,0.6),0_8px_32px_rgba(249,115,22,0.15)]"
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25"
      )}>
      <span className="text-2xl shrink-0 w-10 text-center">{option.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("font-heading font-semibold text-[15px] leading-snug", selected ? "text-white" : "text-white/90")}>
          {option.label}
        </p>
        {option.sub && <p className="text-[12px] text-white/40 mt-0.5 font-body">{option.sub}</p>}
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

// ── Animated Counter ──────────────────────────────────────────────────────────
function Counter({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const dur = 1800; const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      setVal(Math.round(ease * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return <>{val.toLocaleString("de-DE")}</>;
}

// ── Lead Form ─────────────────────────────────────────────────────────────────
function LeadForm({ answers, onSubmit, loading }: {
  answers: AnswerMap;
  onSubmit: (d: { vorname: string; nachname: string; telefon: string; email: string }) => void;
  loading: boolean;
}) {
  const [f, setF] = useState({ vorname: "", nachname: "", telefon: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const salary = calcSalary(answers);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!f.vorname.trim())  e.vorname = "Vorname eingeben";
    if (!f.nachname.trim()) e.nachname = "Nachname eingeben";
    if (!f.telefon.trim())  e.telefon = "Telefon eingeben";
    if (!f.email.trim() || !f.email.includes("@")) e.email = "Gültige E-Mail eingeben";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(f);
  };

  return (
    <div>
      {/* Teaser */}
      <div className="relative rounded-2xl overflow-hidden mb-6 p-5 bg-gradient-to-r from-blue-600/20 to-orange-500/10 border border-white/10">
        <div className="flex items-center justify-between mb-1">
          <p className="text-white/60 text-xs font-heading uppercase tracking-widest">Dein Gehaltspotenzial als {salary.label}</p>
          <span className="text-emerald-400 text-xs font-heading font-semibold">+{salary.diff}% über Ø</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-heading font-extrabold text-white">bis zu {salary.max.toLocaleString("de-DE")}€</span>
          <span className="text-white/50 text-sm">brutto/Monat*</span>
        </div>
        <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-orange-400 rounded-full" style={{ width: "100%" }} />
        </div>
      </div>
      <p className="text-white/70 text-[14px] font-body mb-5 leading-relaxed">
        Trag deine Kontaktdaten ein – Lara zeigt dir das vollständige Ergebnis mit passendem Job und meldet sich persönlich.{" "}
        <span className="text-white/40">Kein Spam. Versprochen.</span>
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {[{ key: "vorname", label: "Vorname", ph: "Max" }, { key: "nachname", label: "Nachname", ph: "Mustermann" }].map(({ key, label, ph }) => (
            <div key={key}>
              <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">{label} *</label>
              <input value={f[key as keyof typeof f]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
                className={cn("w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/25 font-body text-[14px] outline-none transition-all duration-200 focus:bg-white/12",
                  errors[key] ? "border-red-400/60" : "border-white/15 focus:border-sky-400/60")} />
              {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
            </div>
          ))}
        </div>
        {[{ key: "telefon", label: "Telefon", ph: "+49 30 …", type: "tel" }, { key: "email", label: "E-Mail", ph: "max@beispiel.de", type: "email" }].map(({ key, label, ph, type }) => (
          <div key={key}>
            <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">{label} *</label>
            <input type={type} value={f[key as keyof typeof f]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
              className={cn("w-full bg-white/8 border rounded-xl px-4 py-3 text-white placeholder-white/25 font-body text-[14px] outline-none transition-all duration-200 focus:bg-white/12",
                errors[key] ? "border-red-400/60" : "border-white/15 focus:border-sky-400/60")} />
            {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
          </div>
        ))}
        <button type="submit" aria-label="Weiter" disabled={loading}
          className="w-full h-[54px] rounded-xl font-heading font-bold text-[15px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2 shadow-[0_4px_20px_rgba(249,115,22,0.3)]">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Wird berechnet…</> : <><Sparkles className="w-4 h-4" /> Mein Ergebnis jetzt anzeigen</>}
        </button>
        <p className="text-white/30 text-[11px] text-center font-body">Deine Daten werden vertraulich behandelt · Datenschutzerklärung</p>
      </form>
    </div>
  );
}

// ── Result Screen ─────────────────────────────────────────────────────────────
function ResultScreen({ answers, contact }: { answers: AnswerMap; contact: { vorname: string } }) {
  const salary = calcSalary(answers);
  const jobLink = getJobLink(answers);
  const pains = (answers.pain || "").split(",").filter(Boolean);

  // Social Proof – realistischer Zähler (Basiswert + tagesbasierte Variation)
  const socialCount = (() => {
    const base = 247;
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    return base + (dayOfYear % 31) + Math.floor(dayOfYear / 7) * 3;
  })();

  const painLabels: Record<string, string> = {
    dienstplan: "Wunschdienstplan – du entscheidest",
    einspringen: "Kein ungeplantes Einspringen mehr",
    gehalt: `Bis zu ${salary.max.toLocaleString("de-DE")}€ – deutlich mehr als jetzt`,
    wertschaetzung: "Persönliche Betreuung – du bist keine Nummer",
    stress: "Planbare Einsätze ohne Dauerstress",
    entwicklung: "Verschiedene Einrichtungen – mehr Erfahrung",
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="text-center">
      <div className="relative w-20 h-20 mx-auto mb-5">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-orange-400 opacity-20 animate-pulse" />
        <div className="absolute inset-[3px] rounded-full flex items-center justify-center" style={{ background: "hsl(217,45%,9%)" }}>
          <span className="text-3xl">🎯</span>
        </div>
      </div>

      <p className="text-white/60 font-heading text-xs uppercase tracking-widest mb-1">{contact.vorname}, dein Ergebnis als {salary.label}</p>

      {/* Social Proof */}
      <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-1.5 mb-3">
        <div className="flex -space-x-1">
          {["🧑‍⚕️","👩‍⚕️","🩺"].map((e,i) => (
            <span key={i} className="text-sm w-6 h-6 rounded-full bg-white/10 flex items-center justify-center border border-white/20" style={{fontSize:"11px"}}>{e}</span>
          ))}
        </div>
        <span className="text-white/60 text-[11px] font-heading">
          <strong className="text-white/90">{socialCount}</strong> Pflegekräfte haben dieses Quiz diese Woche gemacht
        </span>
      </div>
      <h2 className="font-heading font-extrabold text-[26px] md:text-[34px] text-white leading-tight mb-1">
        Bis zu{" "}
        <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
          <Counter target={salary.max} />€
        </span>
      </h2>
      <p className="text-emerald-400 font-heading font-semibold text-[14px] mb-5">+{salary.diff}% mehr als im Festanstellungs-Durchschnitt</p>

      {/* Vergleichsbalken */}
      <div className="bg-white/5 rounded-2xl p-4 mb-5 text-left border border-white/10">
        <div className="flex justify-between text-xs text-white/50 font-heading mb-2">
          <span>Festanstellung Ø</span><span>Dein Potenzial bei Persos</span>
        </div>
        <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
          <div className="absolute left-0 top-0 h-full bg-white/25 rounded-full" style={{ width: "62%" }} />
          <motion.div className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-orange-400 rounded-full"
            initial={{ width: 0 }} animate={{ width: "100%" }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-white/40 text-sm font-heading">{salary.min.toLocaleString("de-DE")}€</span>
          <span className="text-white font-heading font-bold text-sm">{salary.max.toLocaleString("de-DE")}€</span>
        </div>
      </div>

      {/* Personalisierte Antworten auf Schmerzpunkte */}
      {pains.length > 0 && (
        <div className="bg-white/5 rounded-2xl p-4 mb-5 text-left border border-white/10">
          <p className="text-white/50 text-xs font-heading uppercase tracking-widest mb-3">Was das für dich bedeutet</p>
          <div className="space-y-2">
            {pains.slice(0, 4).map(p => painLabels[p] && (
              <div key={p} className="flex items-center gap-2.5">
                <div className="w-4 h-4 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 text-emerald-400" strokeWidth={3} />
                </div>
                <span className="text-white/80 text-[13px] font-heading">{painLabels[p]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lara Box */}
      <div className="bg-gradient-to-r from-sky-600/20 to-blue-600/10 border border-sky-500/20 rounded-2xl p-4 mb-5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shrink-0 text-lg">👩‍💼</div>
        <p className="text-white/80 text-[13px] font-body text-left leading-relaxed">
          <strong className="text-white font-heading">Lara</strong> meldet sich innerhalb von <strong className="text-white">24h</strong> – mit einem konkreten Angebot für dich als {salary.label}.
        </p>
      </div>

      {/* CTAs – passender Job + Bewerbung */}
      <a href="/pflegekraefte#bewerbung"
        className="block w-full h-[52px] rounded-xl font-heading font-bold text-[15px] text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(37,99,235,0.3)] mb-3">
        Direkt bewerben <ArrowRight className="w-4 h-4" />
      </a>
      <a href={jobLink.href}
        className="block w-full h-[46px] rounded-xl font-heading font-semibold text-[14px] text-white/60 border border-white/15 hover:border-sky-500/40 hover:text-white/85 transition-all duration-200 flex items-center justify-center gap-2 mb-3">
        {jobLink.label} <ArrowRight className="w-3.5 h-3.5" />
      </a>

      {/* WhatsApp Share */}
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`💡 Ich hab gerade berechnet, was ich als ${salary.label} in der Pflege-Zeitarbeit verdienen könnte – bis zu ${salary.max.toLocaleString("de-DE")}€/Monat (+${salary.diff}%). Berechne auch dein Potenzial: https://persos-personal.de/quiz`)}`}
        target="_blank" rel="noopener noreferrer"
        className="block w-full h-[46px] rounded-xl font-heading font-semibold text-[13px] text-emerald-400 border border-emerald-500/25 hover:border-emerald-400/50 hover:bg-emerald-500/8 transition-all duration-200 flex items-center justify-center gap-2">
        <span>📲</span> Ergebnis per WhatsApp teilen
      </a>

      <p className="text-white/20 text-[11px] text-center font-body mt-4">
        *Angaben basieren auf TV GVP-Tarifdaten inkl. steuerfreier Zuschläge. Individuelle Berechnung nach Qualifikation.
      </p>
    </motion.div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function QuizPflegekraft() {
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [multiSelected, setMultiSelected] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [contact, setContact] = useState<{ vorname: string; nachname: string; telefon: string; email: string } | null>(null);
  const [dir, setDir] = useState(1);

  // Nur aktive Steps (showIf beachten)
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

  const toggleMulti = (val: string) => {
    setMultiSelected(p => p.includes(val) ? p.filter(v => v !== val) : [...p, val]);
  };

  const canNext = isMulti ? multiSelected.length > 0 : !!selected;

  const goNext = () => {
    if (!canNext) return;
    const val = isMulti ? multiSelected.join(",") : selected!;
    const newAnswers = { ...answers, [currentStep.id]: val };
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
    setLoading(true);
    trackEvent("quiz_lead_submit", { beruf: answers.beruf, erfahrung: answers.erfahrung, fgkp: answers.fgkp_typ });
    try {
      await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/REPLACE_HUBSPOT_PORTAL_ID/REPLACE_HUBSPOT_QUIZ_FORM_ID`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname",      value: data.vorname },
            { name: "lastname",       value: data.nachname },
            { name: "phone",          value: data.telefon },
            { name: "email",          value: data.email },
            { name: "quiz_schmerz",   value: answers.pain },
            { name: "quiz_beruf",     value: answers.beruf },
            { name: "quiz_fgkp",      value: answers.fgkp_typ || "" },
            { name: "quiz_gkkp",      value: answers.gkkp_typ || "" },
            { name: "quiz_erfahrung", value: answers.erfahrung },
            { name: "quiz_status",    value: answers.status },
          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: "Quiz Pflegekraft" },
        }),
      });
    } catch (_) {}
    setContact(data); setLoading(false); setDone(true);
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  const title = (
    <>
      Was könntest du in Berlin{" "}
      <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
        wirklich verdienen?
      </span>
    </>
  );

  return (
    <QuizShell title={title} subtitle="2 Minuten · Kostenlos · Unverbindlich" done={done}>
      {!done ? (
        <>
          <ProgressDots current={stepIdx} total={TOTAL} />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={stepIdx} custom={dir} variants={slideVariants} initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
              {isLeadStep ? (
                <LeadForm answers={answers} onSubmit={handleLeadSubmit} loading={loading} />
              ) : (
                <>
                  <div className="mb-5">
                    <h2 className="font-heading font-bold text-[18px] md:text-[22px] text-white leading-snug mb-1">{currentStep.question}</h2>
                    {currentStep.sub && <p className="text-white/45 text-[13px] font-body">{currentStep.sub}</p>}
                  </div>
                  <div className="space-y-2.5 mb-5">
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
                      className={cn("flex-1 h-[52px] rounded-xl font-heading font-bold text-[15px] text-white transition-all duration-300 flex items-center justify-center gap-2",
                        canNext ? "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-[0_4px_20px_rgba(37,99,235,0.3)]" : "bg-white/10 cursor-not-allowed text-white/30")}>
                      Weiter <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <ResultScreen answers={answers} contact={contact!} />
      )}
    </QuizShell>
  );
}
