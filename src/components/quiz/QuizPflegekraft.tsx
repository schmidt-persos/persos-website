import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

type AnswerMap = Record<string, string>;
interface Option { value: string; label: string; icon: string; sub?: string; }
interface Step { id: string; question: string; sub?: string; options: Option[]; }

const STEPS: Step[] = [
  {
    id: "pain",
    question: "Was nervt dich an deiner aktuellen Stelle am meisten?",
    sub: "Ehrliche Antwort – keine falsche Scheu.",
    options: [
      { value: "dienstplan",      label: "Mein Dienstplan wird mir einfach vorgesetzt", icon: "📅", sub: "Null Mitsprache" },
      { value: "einspringen",     label: "Ich springe ständig aus dem Frei ein",        icon: "😤", sub: "Kein planbares Leben" },
      { value: "gehalt",          label: "Ich verdiene zu wenig für das, was ich leiste",icon: "💶", sub: "Faires Gehalt bleibt aus" },
      { value: "wertschaetzung",  label: "Fehlende Wertschätzung & Teamklima",          icon: "💔", sub: "Man fühlt sich wie eine Nummer" },
    ],
  },
  {
    id: "beruf",
    question: "Was bist du von Beruf?",
    sub: "Damit wir dir das richtige Gehaltspotenzial berechnen können.",
    options: [
      { value: "gkp",       label: "GKP / Pflegefachmann/-frau",        icon: "🩺", sub: "3-jährig examiniert" },
      { value: "ap",        label: "Altenpfleger/in (AP)",               icon: "🤝", sub: "3-jährig examiniert" },
      { value: "fgkp",      label: "FGKP – Fachweiterbildung",          icon: "🎓", sub: "ITS, IMC, OP, Anästhesie…" },
      { value: "rettung",   label: "Rettungsdienst (RS / NotSan)",       icon: "🚑", sub: "Notfallsanitäter/in" },
      { value: "hilfskraft",label: "Pflegefachassistent/in / Hilfskraft",icon: "🧑‍⚕️", sub: "1–1,5 Jahre Ausbildung" },
      { value: "other",     label: "Anderes / bin mir nicht sicher",     icon: "🔍", sub: "" },
    ],
  },
  {
    id: "erfahrung",
    question: "Wie viele Jahre Berufserfahrung hast du?",
    sub: "Mehr Erfahrung = höheres Gehaltspotenzial.",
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
    sub: "Kein Stress – das bleibt komplett vertraulich.",
    options: [
      { value: "klinik",     label: "Festanstellung in einer Klinik",    icon: "🏥", sub: "Krankenhaus, Uniklinik…" },
      { value: "pflege",     label: "Festanstellung in der Altenpflege", icon: "🏡", sub: "Pflegeheim, ambulant…" },
      { value: "zeitarbeit", label: "Bereits in der Zeitarbeit",         icon: "🔄", sub: "Aber nicht zufrieden" },
      { value: "pause",      label: "Gerade nicht berufstätig",          icon: "☀️", sub: "Elternzeit, Pause…" },
    ],
  },
];

function calcSalary(beruf: string, erfahrung: string) {
  const base: Record<string, [number, number]> = {
    fgkp: [5000, 5800], gkp: [4200, 5200], ap: [3800, 4800],
    rettung: [3600, 4500], hilfskraft: [2800, 3600], other: [3200, 4200],
  };
  const exp: Record<string, number> = { "0-2": 0, "3-5": 200, "6-10": 400, "10+": 600 };
  const [bMin, bMax] = base[beruf] || [3200, 4200];
  const add = exp[erfahrung] || 0;
  const diffPct = beruf === "fgkp" ? "45" : beruf === "gkp" ? "38" : beruf === "ap" ? "35" : beruf === "rettung" ? "32" : "28";
  return { min: bMin + add, max: bMax + add, diff: diffPct };
}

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

const TOTAL = STEPS.length + 1;

function ProgressDots({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-2 justify-center mb-8">
      {Array.from({ length: TOTAL }).map((_, i) => (
        <div key={i} className={cn("rounded-full transition-all duration-500",
          i < current  ? "w-6 h-2 bg-gradient-to-r from-blue-500 to-orange-400" :
          i === current ? "w-6 h-2 bg-white/80" : "w-2 h-2 bg-white/20")} />
      ))}
      <span className="text-white/40 text-xs font-heading ml-2">{current + 1} / {TOTAL}</span>
    </div>
  );
}

function OptionCard({ option, selected, onClick }: { option: Option; selected: boolean; onClick: () => void }) {
  return (
    <motion.button type="button" onClick={onClick} whileTap={{ scale: 0.98 }}
      className={cn("w-full text-left rounded-2xl border-2 transition-all duration-300 p-4 flex items-center gap-4 group",
        selected
          ? "border-transparent bg-gradient-to-r from-blue-600/30 to-orange-500/20 shadow-[0_0_0_2px_rgba(249,115,22,0.6),0_8px_32px_rgba(249,115,22,0.15)]"
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25")}>
      <span className="text-2xl shrink-0 w-10 text-center">{option.icon}</span>
      <div className="flex-1 min-w-0">
        <p className={cn("font-heading font-semibold text-[15px] leading-snug", selected ? "text-white" : "text-white/90")}>{option.label}</p>
        {option.sub && <p className="text-[12px] text-white/40 mt-0.5 font-body">{option.sub}</p>}
      </div>
      <div className={cn("w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-300",
        selected ? "border-orange-400 bg-orange-400" : "border-white/25 group-hover:border-white/50")}>
        {selected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </div>
    </motion.button>
  );
}

function LeadForm({ answers, onSubmit, loading }: {
  answers: AnswerMap;
  onSubmit: (d: { vorname: string; nachname: string; telefon: string; email: string }) => void;
  loading: boolean;
}) {
  const [f, setF] = useState({ vorname: "", nachname: "", telefon: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const salary = calcSalary(answers.beruf, answers.erfahrung);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!f.vorname.trim()) e.vorname = "Vorname eingeben";
    if (!f.nachname.trim()) e.nachname = "Nachname eingeben";
    if (!f.telefon.trim()) e.telefon = "Telefon eingeben";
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
      <div className="relative rounded-2xl overflow-hidden mb-6 p-5 bg-gradient-to-r from-blue-600/20 to-orange-500/10 border border-white/10">
        <p className="text-white/60 text-xs font-heading uppercase tracking-widest mb-1">Dein Gehaltspotenzial</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-heading font-extrabold text-white">bis zu {salary.max.toLocaleString("de-DE")}€</span>
          <span className="text-white/50 text-sm">brutto/Monat*</span>
        </div>
        <p className="text-emerald-400 text-sm font-heading font-semibold mt-1">+{salary.diff}% mehr als im Festanstellungs-Ø</p>
      </div>
      <p className="text-white/70 text-[14px] font-body mb-5 leading-relaxed">
        Trag deine Kontaktdaten ein – Lara zeigt dir das vollständige Ergebnis und meldet sich persönlich.{" "}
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
        <button type="submit" disabled={loading}
          className="w-full h-[54px] rounded-xl font-heading font-bold text-[15px] text-white bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2 shadow-[0_4px_20px_rgba(249,115,22,0.3)]">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Wird berechnet…</> : <><Sparkles className="w-4 h-4" /> Mein Ergebnis jetzt anzeigen</>}
        </button>
        <p className="text-white/30 text-[11px] text-center font-body">Deine Daten werden vertraulich behandelt · Datenschutzerklärung</p>
      </form>
    </div>
  );
}

function ResultScreen({ answers, contact }: { answers: AnswerMap; contact: { vorname: string } }) {
  const salary = calcSalary(answers.beruf, answers.erfahrung);
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="text-center">
      <div className="relative w-24 h-24 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-orange-400 opacity-20 animate-pulse" />
        <div className="absolute inset-[3px] rounded-full flex items-center justify-center" style={{ background: "hsl(217,45%,9%)" }}>
          <span className="text-4xl">🎯</span>
        </div>
      </div>
      <p className="text-white/60 font-heading text-sm uppercase tracking-widest mb-1">{contact.vorname}, dein Ergebnis</p>
      <h2 className="font-heading font-extrabold text-[28px] md:text-[36px] text-white leading-tight mb-2">
        Bis zu{" "}
        <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">
          <Counter target={salary.max} />€
        </span>
        {" "}brutto/Monat*
      </h2>
      <p className="text-emerald-400 font-heading font-semibold text-[15px] mb-6">+{salary.diff}% mehr als im Festanstellungs-Durchschnitt</p>
      <div className="bg-white/5 rounded-2xl p-4 mb-6 text-left border border-white/10">
        <div className="flex justify-between text-xs text-white/50 font-heading mb-2">
          <span>Festanstellung (Ø)</span><span>Bei Persos</span>
        </div>
        <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
          <div className="absolute left-0 top-0 h-full bg-white/30 rounded-full" style={{ width: "62%" }} />
          <motion.div className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-orange-400 rounded-full"
            initial={{ width: 0 }} animate={{ width: "100%" }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-white/50 text-sm font-heading">{salary.min.toLocaleString("de-DE")}€</span>
          <span className="text-white font-heading font-bold text-sm">{salary.max.toLocaleString("de-DE")}€</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-6 text-left">
        {[{ icon: "📅", text: "Wunschdienstplan" }, { icon: "🌙", text: "Nacht- & Feiertagszuschläge" }, { icon: "🎁", text: "Urlaubs- & Weihnachtsgeld" }, { icon: "🏖️", text: "Bis zu 35 Urlaubstage" }].map(b => (
          <div key={b.text} className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2.5 border border-white/8">
            <span className="text-lg shrink-0">{b.icon}</span>
            <span className="text-white/80 text-[12px] font-heading leading-tight">{b.text}</span>
          </div>
        ))}
      </div>
      <div className="bg-gradient-to-r from-sky-600/20 to-blue-600/10 border border-sky-500/20 rounded-2xl p-4 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 flex items-center justify-center shrink-0 text-lg">👩‍💼</div>
        <p className="text-white/80 text-[13px] font-body text-left leading-relaxed">
          <strong className="text-white font-heading">Lara</strong> meldet sich innerhalb von <strong className="text-white">24h</strong> persönlich bei dir – mit einem konkreten Angebot.
        </p>
      </div>
      <a href="/pflegekraefte#bewerbung"
        className="block w-full h-[54px] rounded-xl font-heading font-bold text-[15px] text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(37,99,235,0.3)]">
        Direkt bewerben <ArrowRight className="w-4 h-4" />
      </a>
      <p className="text-white/25 text-[11px] text-center font-body mt-4">
        *Angaben basieren auf TV GVP-Tarifdaten und aktuellen Marktgehältern. Inkl. steuerfreier Zuschläge.
      </p>
    </motion.div>
  );
}

export default function QuizPflegekraft() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [contact, setContact] = useState<{ vorname: string; nachname: string; telefon: string; email: string } | null>(null);
  const [dir, setDir] = useState(1);

  const isLeadStep = step === STEPS.length;
  const currentStep = STEPS[step];

  useEffect(() => { setSelected(answers[currentStep?.id] ?? null); }, [step]);

  const goNext = () => {
    if (!selected) return;
    setAnswers(p => ({ ...p, [currentStep.id]: selected }));
    trackEvent("quiz_step_complete", { step: currentStep.id, answer: selected });
    setDir(1); setStep(s => s + 1); setSelected(null);
  };

  const goBack = () => {
    if (step === 0) return;
    setDir(-1); setStep(s => s - 1);
  };

  const handleLeadSubmit = async (data: { vorname: string; nachname: string; telefon: string; email: string }) => {
    setLoading(true);
    trackEvent("quiz_lead_submit", { beruf: answers.beruf, erfahrung: answers.erfahrung });
    try {
      await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/REPLACE_HUBSPOT_PORTAL_ID/REPLACE_HUBSPOT_QUIZ_FORM_ID`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname", value: data.vorname }, { name: "lastname", value: data.nachname },
            { name: "phone", value: data.telefon }, { name: "email", value: data.email },
            { name: "quiz_schmerz", value: answers.pain }, { name: "quiz_beruf", value: answers.beruf },
            { name: "quiz_erfahrung", value: answers.erfahrung }, { name: "quiz_status", value: answers.status },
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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 relative overflow-hidden" style={{ background: "hsl(217,45%,9%)" }}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-orange-500/8 blur-[100px]" />
      </div>
      <div className="pointer-events-none fixed inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 w-full max-w-[520px]">
        <div className="text-center mb-8">
          <a href="/" className="inline-block mb-6"><span className="text-white/40 text-xs font-heading tracking-widest uppercase">PERSOS PERSONAL</span></a>
          {!done && (
            <>
              <h1 className="font-heading font-extrabold text-[22px] md:text-[28px] text-white leading-tight mb-2">
                Was könntest du in Berlin{" "}
                <span className="bg-gradient-to-r from-sky-300 to-orange-300 bg-clip-text text-transparent">wirklich verdienen?</span>
              </h1>
              <p className="text-white/50 text-[14px] font-body">2 Minuten · Kostenlos · Unverbindlich</p>
            </>
          )}
        </div>

        <div className="rounded-[24px] border border-white/10 overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)", boxShadow: "0 32px 80px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.06)" }}>
          <div className="p-6 md:p-8">
            {!done ? (
              <>
                <ProgressDots current={step} />
                <AnimatePresence mode="wait" custom={dir}>
                  <motion.div key={step} custom={dir} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
                    {isLeadStep ? (
                      <LeadForm answers={answers} onSubmit={handleLeadSubmit} loading={loading} />
                    ) : (
                      <>
                        <div className="mb-5">
                          <h2 className="font-heading font-bold text-[18px] md:text-[22px] text-white leading-snug mb-1">{currentStep.question}</h2>
                          {currentStep.sub && <p className="text-white/45 text-[13px] font-body">{currentStep.sub}</p>}
                        </div>
                        <div className="space-y-2.5 mb-6">
                          {currentStep.options.map((opt, i) => (
                            <motion.div key={opt.value} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.3 }}>
                              <OptionCard option={opt} selected={selected === opt.value} onClick={() => setSelected(opt.value)} />
                            </motion.div>
                          ))}
                        </div>
                        <div className="flex items-center gap-3">
                          {step > 0 && (
                            <button type="button" onClick={goBack} className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-[13px] font-heading transition-colors duration-200">
                              <ChevronLeft className="w-4 h-4" /> Zurück
                            </button>
                          )}
                          <button type="button" onClick={goNext} disabled={!selected}
                            className={cn("flex-1 h-[52px] rounded-xl font-heading font-bold text-[15px] text-white transition-all duration-300 flex items-center justify-center gap-2",
                              selected ? "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 shadow-[0_4px_20px_rgba(37,99,235,0.3)]" : "bg-white/10 cursor-not-allowed text-white/30")}>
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
          </div>
        </div>

        {!done && (
          <div className="flex items-center justify-center gap-6 mt-6">
            {["🔒 100% vertraulich", "⚡ 2 Min.", "📊 Kostenlos"].map(t => (
              <span key={t} className="text-white/30 text-[11px] font-heading">{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
