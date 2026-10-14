import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import PersosModal from "./PersosModal";
import GradientButton from "./GradientButton";
import persosLogo from "@/assets/persos-logo.webp";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  redirectTo?: string;
  redirectLabel?: string;
}

// redirectTo default war "/karriere" – Route existiert nicht → fix auf "/pflegekraefte"
const ThankYouModal = ({ isOpen, onClose, redirectTo = "/pflegekraefte/", redirectLabel = "Weitere Jobs ansehen →" }: ThankYouModalProps) => {
  const handleCTA = () => {
    onClose();
    // useNavigate ersetzt durch window.location.href (kein React Router in Astro)
    window.location.href = redirectTo;
  };

  const nextSteps = [
    "Warte auf unseren Anruf, WhatsApp oder unsere E-Mail.",
    "Bereite gern 2–3 Fragen vor (Arbeitszeiten, Einsatzorte, Wünsche).",
    "Viele Einsätze starten kurzfristig – oft schon innerhalb weniger Tage.",
  ];

  return (
    <PersosModal isOpen={isOpen} onClose={onClose} title="" accentColor="orange">
      <div className="text-center" style={{ marginTop: "-20px" }}>
        <img src={persosLogo.src} alt="Persos Personal" className="h-8 mx-auto mb-5 object-contain" />

        <motion.div
          className="mx-auto mb-6 flex items-center justify-center rounded-full"
          style={{ width: 80, height: 80, background: "linear-gradient(135deg, hsl(27,96%,61%), hsl(25,95%,53%))" }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        >
          <motion.svg
            width="36" height="36" viewBox="0 0 36 36" fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.path
              d="M8 18l7 7 13-13"
              stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            />
          </motion.svg>
        </motion.div>

        <h2 className="font-heading font-extrabold text-[26px] text-slate-900 mb-2">
          Bewerbung erhalten! 🎉
        </h2>
        <p className="text-[15px] text-slate-500 leading-relaxed mb-6 max-w-[340px] mx-auto">
          Wir melden uns innerhalb von <strong>24 Stunden</strong> persönlich bei dir – per Telefon oder WhatsApp.
        </p>

        <div className="text-left bg-slate-50 rounded-2xl p-5 mb-6">
          <p className="text-[13px] font-heading font-semibold text-slate-500 uppercase tracking-wider mb-3">
            Deine nächsten Schritte
          </p>
          <ol className="space-y-2.5">
            {nextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 flex items-center justify-center text-white text-[11px] font-heading font-bold mt-0.5">
                  {i + 1}
                </span>
                <p className="text-[14px] text-slate-600 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <GradientButton variant="accent" onClick={handleCTA} className="flex-1">
            {redirectLabel}
          </GradientButton>
          <a
            href="tel:+4930208475040"
            className="flex items-center justify-center gap-2 flex-1 h-[52px] rounded-xl border border-slate-200 text-slate-700 font-heading font-semibold text-[15px] transition-colors hover:border-sky-300 hover:text-sky-600"
          >
            <Phone className="w-4 h-4" />
            Direkt anrufen
          </a>
        </div>
      </div>
    </PersosModal>
  );
};

export default ThankYouModal;
