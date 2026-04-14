import { useState } from "react";
import { X } from "lucide-react";
import { SpecialistSidebar } from "./SpecialistSidebar";
import { AnimatePresence, motion } from "framer-motion";

export const SpecialistSidebarMobile = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed bottom-[120px] right-5 z-30 flex items-center gap-2 rounded-full px-4 py-3 text-white text-[13px] font-heading font-semibold shadow-lg active:scale-95 transition-transform"
        style={{
          background: "var(--gradient-brand-sky)",
          boxShadow: "0 4px 20px -4px rgba(27,95,173,0.5)",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path d="M6 3v7a4 4 0 008 0V3" stroke="white" strokeWidth="2" strokeLinecap="round" />
          <circle cx="10" cy="14" r="3" stroke="white" strokeWidth="2" />
        </svg>
        Spezialist?
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-0"
              style={{ background: "rgba(9,15,30,0.60)", backdropFilter: "blur(4px)" }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 38, stiffness: 380, mass: 0.8 }}
              className="absolute bottom-0 left-0 right-0 rounded-t-3xl p-6 pb-10"
              style={{
                background: "linear-gradient(135deg, hsl(222,47%,11%) 0%, hsl(215,28%,17%) 100%)",
              }}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white/70" />
              </button>
              <SpecialistSidebar />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
