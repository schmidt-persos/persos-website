import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { imgSrc } from "@/lib/imageHelper";
import persosLogo from "@/assets/persos-logo.webp";
import krankenschwesterImg from "@/assets/krankenschwester.webp";

const nextSteps = [
  "Wir melden uns innerhalb von 24 Stunden persönlich bei dir.",
  "Per Telefon, WhatsApp oder E-Mail – du entscheidest.",
  "Viele Einsätze starten kurzfristig – oft schon innerhalb weniger Tage.",
];

const DankePage = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-900">

      {/* Background Image mit Gradient */}
      <img
        src={imgSrc(krankenschwesterImg)}
        alt=""
        role="presentation"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-orange-900/60" />

      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-lg mx-auto px-6 py-16 text-center">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -20 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <img
            src={imgSrc(persosLogo)}
            alt="Persos Personal"
            className="h-9 mx-auto object-contain brightness-0 invert opacity-90"
          />
        </motion.div>

        {/* Checkmark */}
        <motion.div
          className="mx-auto mb-8 flex items-center justify-center rounded-full"
          style={{
            width: 96,
            height: 96,
            background: "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))",
            boxShadow: "0 0 60px rgba(249,115,22,0.4)",
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: visible ? 1 : 0, opacity: visible ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
        >
          <motion.svg
            width="44" height="44" viewBox="0 0 44 44" fill="none"
          >
            <motion.path
              d="M10 22l9 9 16-16"
              stroke="white"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: visible ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            />
          </motion.svg>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h1 className="font-heading font-extrabold text-[32px] md:text-[40px] tracking-[-0.02em] text-white mb-3 leading-tight">
            Vielen Dank! 🎉
          </h1>
          <p className="text-[17px] text-white/70 leading-relaxed mb-10 max-w-sm mx-auto">
            Deine Anfrage ist bei uns eingegangen. Wir melden uns innerhalb von{" "}
            <span className="text-orange-400 font-semibold">24 Stunden</span>{" "}
            persönlich bei dir.
          </p>
        </motion.div>

        {/* Nächste Schritte */}
        <motion.div
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8 text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <p className="text-[12px] font-heading font-semibold text-white/40 uppercase tracking-widest mb-4">
            Deine nächsten Schritte
          </p>
          <ol className="space-y-3">
            {nextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px] font-heading font-bold mt-0.5"
                  style={{ background: "linear-gradient(135deg, hsl(213,72%,50%), hsl(215,75%,35%))" }}
                >
                  {i + 1}
                </span>
                <p className="text-[14px] text-white/70 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          <a
            href="/pflegekraefte"
            className="flex-1 inline-flex items-center justify-center gap-2 h-[52px] rounded-xl font-heading font-semibold text-[15px] text-white transition-all duration-300 hover:opacity-90 hover:shadow-[0_8px_30px_rgba(249,115,22,0.4)]"
            style={{ background: "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))" }}
          >
            Jobs ansehen <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="tel:+4930208475040"
            className="flex-1 inline-flex items-center justify-center gap-2 h-[52px] rounded-xl border border-white/20 text-white font-heading font-semibold text-[15px] transition-all duration-300 hover:border-white/40 hover:bg-white/5"
          >
            <Phone className="w-4 h-4" />
            Direkt anrufen
          </a>
        </motion.div>

        {/* Vertrauen */}
        <motion.p
          className="mt-8 text-[13px] text-white/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          Keine Weitergabe deiner Daten · Kostenlos & unverbindlich · Berlin
        </motion.p>

      </div>
    </div>
  );
};

export default DankePage;
