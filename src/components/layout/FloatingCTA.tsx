import { Phone, FileText } from "lucide-react";
import { lazy, Suspense, useState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const QuickApplyModal = lazy(() => import("@/components/ui/QuickApplyModal"));

const FloatingCTA = () => {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  // Getrennt von modalOpen: steuert nur, OB der Lazy-Chunk überhaupt geladen wird.
  // Bleibt nach dem ersten Öffnen true, damit AnimatePresence die Exit-Animation
  // noch spielen kann und ein zweites Öffnen ohne Nachladen auskommt.
  const [modalMounted, setModalMounted] = useState(false);

  const openModal = () => {
    setModalMounted(true);
    setModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const baseTransition = `all 600ms cubic-bezier(0.16, 1, 0.3, 1)`;
  const visibilityClass = visible
    ? "translate-y-0 opacity-100"
    : "translate-y-20 opacity-0 pointer-events-none";

  return (
    <>
    <div
      className={`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 ${visibilityClass}`}
      style={{ transition: baseTransition }}
    >
      {/* Bewerbungs-Button (Orange) */}
      <button
        onClick={() => {
          trackEvent("cta_click", { label: "floating-bewerben" });
          openModal();
        }}
        className="flex items-center gap-2 text-white rounded-full pl-4 pr-5 py-3 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, hsl(213,72%,39%), hsl(215,70%,45%), hsl(27,96%,61%))",
          boxShadow: "0 4px 20px -4px rgba(27,95,173,0.4)",
          transition: "all 300ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px -8px rgba(27,95,173,0.5)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px -4px rgba(27,95,173,0.4)";
        }}
        aria-label="Jetzt bewerben"
      >
        <FileText className="w-5 h-5" />
        <span className="hidden sm:inline font-heading font-semibold text-sm">Jetzt bewerben</span>
      </button>

      {/* Telefon-Button (Sky) */}
      <a
        href="tel:+4930208475040"
        onClick={() => trackEvent("phone_click", { label: "floating-phone" })}
        className="flex items-center gap-2 text-white rounded-full pl-4 pr-5 py-3 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, hsl(213,72%,39%), hsl(215,70%,45%))",
          boxShadow: "0 4px 20px -4px rgba(27,95,173,0.4)",
          transition: "all 300ms cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px -8px rgba(27,95,173,0.5)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px -4px rgba(27,95,173,0.4)";
        }}
        aria-label="Jetzt anrufen – 24/7 erreichbar"
      >
        <div className="relative">
          <Phone className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full" />
        </div>
        <span className="hidden sm:inline font-heading font-semibold text-sm">24/7 erreichbar</span>
      </a>
    </div>

    {modalMounted && (
      <Suspense fallback={null}>
        <QuickApplyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </Suspense>
    )}
    </>
  );
};

export default FloatingCTA;
