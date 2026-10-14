import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, Loader2, Check, CheckSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import { z } from "zod";
import { sanitizeField, validateEmail, validateTelefon } from "@/lib/sanitize";
import { ProgressDots, OptionCard, QuizShell, type AnswerMap, type Step, type Option } from "./QuizShared";

// ── Steps ───────────────────────────────────────────────────────────────────
const STEPS: Step[] = [
  {
    id: "typ",
    question: "Was ist Ihre Einrichtung?",
    sub: "Damit wir Ihnen das passende Personalangebot zeigen können.",
    options: [
      { value: "krankenhaus",  label: "Krankenhaus / Klinik",         icon: "🏥", sub: "Stationen, OP, ITS…" },
      { value: "pflegeheim",   label: "Pflegeheim / Seniorenresidenz", icon: "🏡", sub: "Stationäre Langzeitpflege" },
      { value: "ambulant",     label: "Ambulanter Pflegedienst",       icon: "🚐", sub: "Tourenplanung, Häusliche Pflege" },
      { value: "reha",         label: "Reha / Psychiatrie",            icon: "🧠", sub: "Rehabilitation, Fachklinik" },
      { value: "praxis",       label: "Arztpraxis / MVZ",              icon: "🩺", sub: "MFA, medizinisches Personal" },
    ],
  },
  {
    id: "bereiche",
    question: "Für welche Bereiche suchen Sie Personal?",
    sub: "Mehrfachauswahl möglich.",
    multiSelect: true,
    options: [
      { value: "gkp",       label: "Pflegefachkräfte (GKP / AP)",  icon: "👩‍⚕️", sub: "3-jährig examiniert" },
      { value: "its",       label: "Intensivstation / ITS",         icon: "🫀", sub: "FGKP, Beatmung" },
      { value: "op",        label: "OP-Pflege / OTA",               icon: "🔬", sub: "Operationstechnisch" },
      { value: "altenpflege",label: "Altenpflege",                  icon: "🤝", sub: "AP, Pflegehelfer" },
      { value: "rettung",   label: "Rettungsdienst",                icon: "🚑", sub: "RS, NotSan" },
      { value: "hilfskraefte",label: "Hilfskräfte / Assistenz",    icon: "🧑‍⚕️", sub: "APH, KPH, PFA" },
    ],
  },
  {
    id: "dringlichkeit",
    question: "Wie dringend ist Ihr Bedarf?",
    sub: "Das hilft uns, die richtige Priorität zu setzen.",
    options: [
      { value: "sofort",  label: "Sofort – offene Schichten diese Woche", icon: "🔴", sub: "Wir reagieren innerhalb von 2h" },
      { value: "bald",    label: "Innerhalb von 2–4 Wochen",              icon: "🟡", sub: "Planbare Besetzung" },
      { value: "planung", label: "Strategische Planung",                  icon: "🟢", sub: "Aufbau langfristiger Kapazitäten" },
    ],
  },
  {
    id: "erfahrung",
    question: "Haben Sie bereits Erfahrung mit Zeitarbeit?",
    sub: "Keine falsche Antwort – das hilft uns, besser zu beraten.",
    options: [
      { value: "positiv",   label: "Ja – bisher positive Erfahrungen",  icon: "✅", sub: "Wir machen da weiter" },
      { value: "negativ",   label: "Ja – aber wir hatten Probleme",     icon: "⚠️", sub: "Wir zeigen Ihnen, wie wir es besser machen" },
      { value: "erstmals",  label: "Nein – das wäre das erste Mal",     icon: "🆕", sub: "Wir erklären Ihnen alles Schritt für Schritt" },
    ],
  },
];

const TOTAL = STEPS.length + 1;

// ── Multi-Select Card ────────────────────────────────────────────────────────
function MultiSelectCard({ option, selected, onClick }: { option: Option; selected: boolean; onClick: () => void }) {
  return (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.98 }}
      className={cn("w-full text-left rounded-xl border transition-all duration-200 p-2.5 flex items-center gap-2.5 group",
        selected
          ? "border-transparent bg-gradient-to-r from-blue-600/30 to-orange-500/20 shadow-[0_0_0_2px_rgba(249,115,22,0.5)]"
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25")}>
      <span className="text-xl shrink-0 w-8 text-center">{option.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("font-heading font-semibold text-[14px] leading-snug", selected ? "text-white" : "text-white/85")}>{option.label}</p>
        {option.sub && <p className="text-[11px] text-white/35 mt-0.5 font-body">{option.sub}</p>}
      </div>
      <div className={cn("w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center transition-all duration-300",
        selected ? "border-orange-400 bg-orange-400" : "border-white/25 group-hover:border-white/50")}>
        {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
      </div>
    </motion.button>
  );
}

// ── Lead Form ────────────────────────────────────────────────────────────────
function LeadForm({ answers, onSubmit, loading }: {
  answers: AnswerMap;
  onSubmit: (d: { anrede: string; vorname: string; nachname: string; einrichtung: string; position: string; telefon: string; email: string }) => void;
  loading: boolean;
}) {
  const [f, setF] = useState({ anrede: "Herr", vorname: "", nachname: "", einrichtung: "", position: "", telefon: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!f.vorname.trim())     e.vorname = "Vorname eingeben";
    if (!f.nachname.trim())    e.nachname = "Nachname eingeben";
    if (!f.einrichtung.trim()) e.einrichtung = "Einrichtungsname eingeben";
    if (!f.telefon.trim())     e.telefon = "Telefon eingeben";
    // Vorher stand hier nur eine Pruefung auf "@" — "a@b" kam damit durch, beim
    // wertvollsten B2B-Weg. Das strenge Schema existierte bereits in dieser Datei
    // und wurde nie aufgerufen. Jetzt schon.
    if (!validateEmail(f.email)) e.email = "Gültige E-Mail eingeben";
    if (!validateTelefon(f.telefon)) e.telefon = "Gültige Telefonnummer eingeben";
    return e;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(f);
  };

  // Ergebnis-Teaser basierend auf Antworten
  const dringlichkeit = answers.dringlichkeit;
  const teaserText = dringlichkeit === "sofort"
    ? "Björn meldet sich innerhalb von 2 Stunden bei Ihnen."
    : dringlichkeit === "bald"
    ? "Björn sendet Ihnen innerhalb von 24h passende Kandidatenprofile."
    : "Björn erstellt Ihnen innerhalb von 24h eine strategische Bedarfsanalyse.";

  return (
    <div>
      {/* Ergebnis-Teaser */}
      <div className="relative rounded-2xl overflow-hidden mb-6 p-5 bg-gradient-to-r from-blue-600/20 to-orange-500/10 border border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shrink-0 text-lg">👨‍💼</div>
          <div>
            <p className="text-white font-heading font-bold text-[15px]">Björn – Niederlassungsleitung</p>
            <p className="text-white/50 text-xs font-body">Ihr persönlicher Ansprechpartner</p>
          </div>
        </div>
        <p className="text-white/80 text-[13px] font-body leading-relaxed">
          <span className="text-emerald-400 font-heading font-semibold">✓ </span>{teaserText}
        </p>
      </div>

      <p className="text-white/65 text-[14px] font-body mb-5 leading-relaxed">
        Hinterlassen Sie Ihre Kontaktdaten – Björn erstellt Ihnen ein individuelles Angebot.
        <span className="text-white/35"> 100% diskret. Keine Weitergabe an Dritte.</span>
      </p>

      <div className="space-y-3">
        {/* Anrede */}
        <div>
          <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">Anrede</label>
          <div className="flex gap-2">
            {["Frau", "Herr", "Divers"].map(a => (
              <button key={a} type="button" onClick={() => setF(p => ({ ...p, anrede: a }))}
                className={cn("flex-1 py-2.5 rounded-xl text-[13px] font-heading font-semibold border transition-all duration-200",
                  f.anrede === a ? "border-orange-400/60 bg-orange-500/15 text-white" : "border-white/15 bg-white/5 text-white/50 hover:border-white/30")}>
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[{ key: "vorname", label: "Vorname", ph: "Max" }, { key: "nachname", label: "Nachname", ph: "Muster" }].map(({ key, label, ph }) => (
            <div key={key}>
              <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">{label} *</label>
              <input value={f[key as keyof typeof f]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
                className={cn("w-full border rounded-xl px-3 py-2 placeholder-white/40 font-body text-[12px] outline-none transition-all duration-200",
                  errors[key] ? "border-red-400/60" : "border-white/15 focus:border-sky-400/60")} />
              {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
            </div>
          ))}
        </div>

        {[
          { key: "einrichtung", label: "Einrichtungsname", ph: "z.B. Klinikum Berlin-Mitte", type: "text" },
          { key: "position", label: "Ihre Position (optional)", ph: "PDL, Pflegedienstleitung…", type: "text" },
          { key: "telefon", label: "Telefon", ph: "+49 30 …", type: "tel" },
          { key: "email", label: "E-Mail", ph: "max@einrichtung.de", type: "email" },
        ].map(({ key, label, ph, type }) => (
          <div key={key}>
            <label className="text-xs text-white/50 font-heading font-semibold uppercase tracking-wider mb-1.5 block">
              {label}{key !== "position" ? " *" : ""}
            </label>
            <input type={type} value={f[key as keyof typeof f]} onChange={e => setF(p => ({ ...p, [key]: e.target.value }))} placeholder={ph}
              className={cn("w-full border rounded-xl px-3 py-2 placeholder-white/40 font-body text-[12px] outline-none transition-all duration-200",
                errors[key] ? "border-red-400/60" : "border-white/15 focus:border-sky-400/60")} />
            {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
          </div>
        ))}

        <button type="button" onClick={handleSubmit} disabled={loading}
          className="w-full h-[42px] rounded-xl font-heading font-bold text-[13px] text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2 shadow-[0_4px_20px_rgba(37,99,235,0.3)]">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Wird übermittelt…</> : <>Anfrage absenden <ArrowRight className="w-4 h-4" /></>}
        </button>
        <p className="text-white/55 text-[11px] text-center font-body">Ihre Daten werden vertraulich behandelt · Datenschutzerklärung</p>
      </div>
    </div>
  );
}

// ── Result Screen ────────────────────────────────────────────────────────────
function ResultScreen({ answers, contact }: { answers: AnswerMap; contact: { vorname: string; nachname: string } }) {
  useEffect(() => {
    const t = setTimeout(() => { window.location.href = "/bewerbung_gesendet/"; }, 5000);
    return () => clearTimeout(t);
  }, []);
  const dringlichkeit = answers.dringlichkeit;
  const isUrgent = dringlichkeit === "sofort";
  const hasNegativeExp = answers.erfahrung === "negativ";

  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="text-center">
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-orange-400 opacity-20 animate-pulse" />
        <div className="absolute inset-[3px] rounded-full flex items-center justify-center" style={{ background: "hsl(217,45%,9%)" }}>
          <span className="text-4xl">{isUrgent ? "⚡" : "✅"}</span>
        </div>
      </div>

      <p className="text-white/60 font-heading text-sm uppercase tracking-widest mb-1">
        {contact.vorname} {contact.nachname}, Ihre Anfrage
      </p>
      <h2 className="font-heading font-extrabold text-[26px] md:text-[32px] text-white leading-tight mb-2">
        {isUrgent
          ? <><span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">Björn meldet sich</span> in 2 Stunden</>
          : <><span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">Anfrage erfolgreich</span> übermittelt</>
        }
      </h2>
      <p className="text-white/55 text-[14px] font-body mb-7 max-w-sm mx-auto leading-relaxed">
        {isUrgent
          ? "Ihr Bedarf ist dringend – Björn prüft sofort verfügbare Fachkräfte und meldet sich persönlich bei Ihnen."
          : "Björn erstellt Ihnen ein individuelles Angebot mit vorqualifizierten Kandidatenprofilen."}
      </p>

      {/* Anti-Einwand für negative Zeitarbeit-Erfahrung */}
      {hasNegativeExp && (
        <div className="bg-orange-500/10 border border-orange-400/20 rounded-2xl p-4 mb-6 text-left">
          <p className="text-orange-300 font-heading font-bold text-[13px] mb-1">⚠️ Wir haben Ihre Erfahrung gelesen</p>
          <p className="text-white/70 text-[12px] font-body leading-relaxed">
            Schlechte Erfahrungen mit Zeitarbeit entstehen meist durch fehlende Qualitätskontrolle. Bei Persos wird jede Fachkraft persönlich geprüft – und wir bleiben nach dem Einsatz Ihr Ansprechpartner.
          </p>
        </div>
      )}

      {/* Was passiert als nächstes */}
      <div className="bg-white/5 rounded-2xl p-5 mb-6 text-left border border-white/10 space-y-3">
        <p className="text-white/50 text-xs font-heading uppercase tracking-widest mb-3">Was als nächstes passiert</p>
        {[
          { icon: "📞", text: isUrgent ? "Björn ruft innerhalb von 2h an" : "Björn meldet sich innerhalb von 24h", color: "text-sky-400" },
          { icon: "📋", text: "Bedarfsanalyse & Kandidatenprofile", color: "text-white/70" },
          { icon: "⚡", text: "Einsatzstart i.d.R. innerhalb 48h", color: "text-white/70" },
        ].map((s, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-lg w-8 text-center shrink-0">{s.icon}</span>
            <span className={cn("text-[13px] font-heading font-semibold", s.color)}>{s.text}</span>
          </div>
        ))}
      </div>

      {/* Björn CTA */}
      <div className="bg-gradient-to-r from-sky-600/20 to-blue-600/10 border border-sky-500/20 rounded-2xl p-4 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shrink-0 text-lg">👨‍💼</div>
        <p className="text-white/80 text-[13px] font-body text-left leading-relaxed">
          <strong className="text-white font-heading">Björn</strong> – Ihr persönlicher Ansprechpartner für Personallösungen in Berlin.
        </p>
      </div>

      <a href="/einrichtungen/#anfrage"
        className="block w-full h-[42px] rounded-xl font-heading font-bold text-[13px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(249,115,22,0.3)] mb-3">
        Weitere Anfrage stellen <ArrowRight className="w-4 h-4" />
      </a>
      <a href="/einrichtungen/"
        className="block w-full h-[46px] rounded-xl font-heading font-semibold text-[14px] text-white/60 border border-white/15 hover:border-white/30 hover:text-white/80 transition-all duration-200 flex items-center justify-center">
        Alle Leistungen ansehen
      </a>
      <p className="text-white/55 text-[12px] text-center mt-6 font-body">
        Du wirst in wenigen Sekunden weitergeleitet...
      </p>
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

// ── Zod-Schema für Einrichtungs-LeadForm ──────────────────────────────────
const leadSchemaEinrichtung = z.object({
  anrede:       z.string().optional(),
  vorname:      z.string().trim().min(1).max(50).refine(v => sanitizeField(v, 50) !== null, { message: "Ungültige Eingabe" }),
  nachname:     z.string().trim().min(1).max(50).refine(v => sanitizeField(v, 50) !== null, { message: "Ungültige Eingabe" }),
  einrichtung:  z.string().trim().min(1).max(100).refine(v => sanitizeField(v, 100) !== null, { message: "Ungültige Eingabe" }),
  telefon:      z.string().trim().min(5).max(30).refine(v => validateTelefon(v), { message: "Ungültige Telefonnummer" }),
  email:        z.string().trim().refine(v => validateEmail(v), { message: "Ungültige E-Mail-Adresse" }),
});

// Klartext statt Kuerzel. Ein Rohcode wie "krankenhaus" oder "sofort" ist im
// CRM nicht lesbar; die Disposition braucht den Satz, nicht das Kuerzel.
const KLARTEXT: Record<string, string> = {
  krankenhaus: "Krankenhaus / Klinik", pflegeheim: "Pflegeheim / Seniorenresidenz",
  ambulant: "Ambulanter Pflegedienst", reha: "Reha / Psychiatrie", praxis: "Arztpraxis / MVZ",
  gkp: "Pflegefachkraefte (GKP / AP)", its: "Intensivstation / ITS", op: "OP-Pflege / OTA",
  altenpflege: "Altenpflege", rettung: "Rettungsdienst", hilfskraefte: "Hilfskraefte / Assistenz",
  sofort: "sofort - offene Schichten diese Woche", bald: "innerhalb von 2-4 Wochen",
  planung: "strategische Planung",
};
const klar = (v?: string) => (v || "").split(",").filter(Boolean).map((x) => KLARTEXT[x] || x).join(", ");

export default function QuizEinrichtung() {
  const tracking = useTrackingParams();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [multiSelected, setMultiSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [contact, setContact] = useState<{ vorname: string; nachname: string; telefon: string; email: string; einrichtung: string; anrede: string; position: string } | null>(null);
  const [dir, setDir] = useState(1);

  const isLeadStep = step === STEPS.length;
  const currentStep = STEPS[step];
  const isMulti = currentStep?.multiSelect;

  useEffect(() => {
    if (!isMulti) {
      setSelected(answers[currentStep?.id] ?? null);
    } else {
      const saved = answers[currentStep?.id];
      setMultiSelected(saved ? saved.split(",") : []);
    }
  }, [step]);

  const toggleMulti = (val: string) => {
    setMultiSelected(p => p.includes(val) ? p.filter(v => v !== val) : [...p, val]);
  };

  const canNext = isMulti ? multiSelected.length > 0 : !!selected;

  const goNext = () => {
    if (!canNext) return;
    const val = isMulti ? multiSelected.join(",") : selected!;
    setAnswers(p => ({ ...p, [currentStep.id]: val }));
    trackEvent("quiz_einrichtung_step", { step: currentStep.id, answer: val });
    setDir(1); setStep(s => s + 1);
    setSelected(null); setMultiSelected([]);
  };

  const goBack = () => {
    if (step === 0) return;
    setDir(-1); setStep(s => s - 1);
  };

  const handleLeadSubmit = async (data: typeof contact & {}) => {
    setLoading(true);
    trackEvent("quiz_einrichtung_lead", { typ: answers.typ, dringlichkeit: answers.dringlichkeit });
    let gesendet = true;
    try {
      const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/26928242/089ecfce-67be-4ecd-9008-287cb4c5ac28`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname",         value: data.vorname },
            { name: "lastname",          value: data.nachname },
            { name: "phone",             value: data.telefon },
            { name: "email",             value: data.email },
            { name: "name",              value: data.einrichtung },
            { name: "jobtitle",          value: data.position || "" },
            // Kein "berufsgruppe" mehr: eine Einrichtung hat keine. Position,
            // Haus und alle Antworten stehen lesbar im Freitextfeld.
            // Form B kennt kein "message"-Feld — gemessen ueber die HubSpot-API.
            // Ein Feld, das dort nicht definiert ist, wird still verworfen (HTTP 200
            // ohne Wirkung). Die Antworten haben eigene Felder: quiz_einrichtungstyp,
            // quiz_bedarf, quiz_start. Haus und Position stehen in name/jobtitle.
            { name: "quiz_einrichtungstyp", value: klar(answers.typ) },
            { name: "quiz_bedarf",       value: klar(answers.bereiche) },
            { name: "quiz_start",        value: klar(answers.dringlichkeit) },
            // "quiz_erfahrung" existiert in Form B nicht. Bis das Feld in
            // HubSpot angelegt ist, wird es nicht gesendet — ein Feld, das
            // still verworfen wird, taeuscht Vollstaendigkeit nur vor.
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { setLoading(false); meldeSendefehler("quiz_einrichtung"); return; }
    setLoading(false); if (typeof window !== "undefined") { pushFormSubmitSuccess({ form_id: "quiz_einrichtung", extra: { form_type: "quiz_einrichtung" } }); try { sessionStorage.setItem("persosQuizResult", JSON.stringify({ quiz: "einrichtung", answers, vorname: data.vorname, nachname: data.nachname })); } catch(_) {} window.location.href = "/bewerbung_gesendet/"; }
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
  };

  const title = (
    <>
      Wie viele Fachkräfte fehlen Ihnen –{" "}
      <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
        und wie schnell liefern wir?
      </span>
    </>
  );

  return (
    <QuizShell title={title} subtitle="3 Minuten · Kostenlos · Diskret" done={done}>
      {!done ? (
        <>
          <ProgressDots current={step} total={TOTAL} />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} variants={slideVariants} initial="enter" animate="center" exit="exit"
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
              {isLeadStep ? (
                <LeadForm answers={answers} onSubmit={handleLeadSubmit} loading={loading} />
              ) : (
                <>
                  <div className="mb-3">
                    <h2 className="font-heading font-bold text-[15px] md:text-[17px] text-white leading-snug mb-0.5">{currentStep.question}</h2>
                    {currentStep.sub && <p className="text-white/45 text-[11px] font-body">{currentStep.sub}</p>}
                  </div>

                  <div className="space-y-2.5 mb-6">
                    {currentStep.options.map((opt, i) => (
                      <motion.div key={opt.value} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.3 }}>
                        {isMulti ? (
                          <MultiSelectCard option={opt} selected={multiSelected.includes(opt.value)} onClick={() => toggleMulti(opt.value)} />
                        ) : (
                          <OptionCard option={opt} selected={selected === opt.value} onClick={() => setSelected(opt.value)} />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {isMulti && multiSelected.length > 0 && (
                    <p className="text-white/40 text-[12px] font-body text-center mb-3">
                      {multiSelected.length} Bereich{multiSelected.length > 1 ? "e" : ""} ausgewählt
                    </p>
                  )}

                  <div className="flex items-center gap-3">
                    {step > 0 && (
                      <button type="button" onClick={goBack} className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-[13px] font-heading transition-colors duration-200">
                        <ChevronLeft className="w-4 h-4" /> Zurück
                      </button>
                    )}
                    <button type="button" onClick={goNext} disabled={!canNext}
                      className={cn("flex-1 h-[42px] rounded-xl font-heading font-bold text-[13px] text-white transition-all duration-300 flex items-center justify-center gap-2",
                        canNext ? "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-[0_4px_20px_rgba(37,99,235,0.3)]" : "bg-white/10 cursor-not-allowed text-white/55")}>
                      {isLeadStep - 1 === step ? "Anfrage absenden" : "Weiter"} <ArrowRight className="w-4 h-4" />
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
