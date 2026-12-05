import { type ReactNode, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface PersosModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  accentColor?: "sky" | "orange" | "brand";
  size?: "md" | "lg";
  children: ReactNode;
}

const PersosModal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  accentColor = "sky",
  size = "md",
  children,
}: PersosModalProps) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const accentGradients = {
    sky: "linear-gradient(90deg, hsl(213,72%,39%) 0%, hsl(215,70%,45%) 100%)",
    orange: "linear-gradient(90deg, hsl(27,96%,61%) 0%, hsl(25,95%,53%) 100%)",
    brand: "linear-gradient(90deg, hsl(213,72%,39%) 0%, hsl(215,70%,45%) 50%, hsl(27,96%,61%) 100%)",
  };

  const titleId = `persos-modal-title-${accentColor}`;

  // Focus management
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      // Focus the close button after animation
      setTimeout(() => {
        const closeBtn = panelRef.current?.querySelector<HTMLElement>('[aria-label="Schließen"]');
        closeBtn?.focus();
      }, 100);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  // Focus trapping + Escape
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }

    if (e.key === "Tab" && panelRef.current) {
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="persos-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={panelRef}
            className={`persos-modal-panel ${size === "lg" ? "persos-modal-panel-lg" : ""}`}
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={handleKeyDown}
          >
            {/* Accent Line */}
            <div
              className="h-1 w-full shrink-0"
              style={{ background: accentGradients[accentColor] }}
            />

            {/* Header */}
            <div className="flex shrink-0 items-start justify-between pt-7 px-8 pb-5">
              <div>
                <h2
                  id={titleId}
                  className="font-heading font-bold text-[22px]"
                  style={{ color: "hsl(222,47%,11%)" }}
                >
                  {title}
                </h2>
                {subtitle && (
                  <p
                    className="text-[15px] mt-1"
                    style={{ color: "hsl(215,16%,47%)" }}
                  >
                    {subtitle}
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-150 shrink-0 ml-4"
                style={{ background: "hsl(210,40%,96%)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "hsl(210,40%,91%)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "hsl(210,40%,96%)")
                }
                aria-label="Schließen"
              >
                <X size={18} style={{ color: "hsl(215,16%,47%)" }} />
              </button>
            </div>

            {/* Body */}
            <div className="min-h-0 px-8 pb-8 overflow-y-auto max-h-[75vh]">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PersosModal;
