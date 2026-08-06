import { useState, useEffect, useRef, RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ArrowRight, ClipboardList } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import GradientButton from "@/components/ui/GradientButton";
import StickyCardStack from "@/components/ui/StickyCardStack";
import logoImg from "@/assets/persos-logo.webp";
import { imgSrc } from "@/lib/imageHelper";
import type { TaskItem } from "@/data/recruitingData";

interface TaskShowcaseProps {
  tasks: TaskItem[];
  onOpenModal: () => void;
  taskIconMap: Record<string, React.ComponentType<{ className?: string }>>;
}

/* ─── useOrbitProgress: Section-relative scroll progress (0→1) ─── */
function useOrbitProgress(ref: RefObject<HTMLDivElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const sectionCenter = rect.top + rect.height / 2;
      const raw = 1 - Math.max(0, Math.min(1, (sectionCenter - viewportCenter) / (window.innerHeight * 0.6)));
      setProgress(raw);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ref]);

  return progress;
}

/* ─── CenterIcon: Gradient-border circle with Persos logo ─── */
const CenterIcon = ({ progress }: { progress: number }) => (
  <div
    className="absolute left-1/2 top-1/2 z-10 flex flex-col items-center"
    style={{ transform: `translate(-50%, -50%) scale(${1 + progress * 0.05})` }}
  >
    <div
      className="w-[120px] h-[120px] rounded-full p-[3px] transition-transform duration-300"
      style={{
        background: "var(--gradient-brand-sky)",
        boxShadow: "0 8px 40px rgba(27,95,173,0.2)",
      }}
    >
      <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
        <img src={imgSrc(logoImg)} alt="Persos" className="w-16 h-16 object-contain" loading="eager" />
      </div>
    </div>

    <span
      className="mt-4 font-heading font-bold text-[18px] md:text-[22px] text-slate-900 whitespace-nowrap"
      style={{
        opacity: progress > 0.6 ? 1 : 0,
        transition: "opacity 0.4s ease",
      }}
    >
      Deine Aufgaben
    </span>
  </div>
);

/* ─── OrbitCard: Round photo card positioned radially ─── */
const OrbitCard = ({
  task,
  index,
  total,
  progress,
  onClick,
  TaskIcon,
}: {
  task: TaskItem;
  index: number;
  total: number;
  progress: number;
  onClick: () => void;
  TaskIcon: React.ComponentType<{ className?: string }>;
}) => {
  const anglePerCard = (2 * Math.PI) / total;
  const startAngle = -Math.PI / 2;
  const angle = startAngle + index * anglePerCard;
  const maxRadius = 240;
  const currentRadius = progress * maxRadius;
  const x = Math.cos(angle) * currentRadius;
  const y = Math.sin(angle) * currentRadius;

  return (
    <div
      className="absolute cursor-pointer group flex flex-col items-center gap-2"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: "translate(-50%, -50%)",
        opacity: Math.min(progress * 2, 1),
        transition: "opacity 0.3s ease",
      }}
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={imgSrc(task.image as any)}
          alt={task.title}
          className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] rounded-full object-cover border-[3px] border-white shadow-[0_8px_32px_rgba(0,0,0,0.12)] group-hover:scale-110 group-hover:shadow-[0_12px_40px_rgba(0,0,0,0.2)] transition-all duration-300"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center">
          <TaskIcon className="w-4 h-4 text-sky-500" />
        </div>
      </div>
      <span className="font-heading font-semibold text-[11px] md:text-[13px] text-slate-700 text-center max-w-[110px] leading-tight">
        {task.title}
      </span>
    </div>
  );
};

/* ─── Decorative concentric rings ─── */
const OrbitRings = () => (
  <>
    {[200, 300, 400].map((size) => (
      <div
        key={size}
        className="absolute left-1/2 top-1/2 rounded-full border border-slate-200/30 pointer-events-none"
        style={{
          width: size,
          height: size,
          transform: "translate(-50%, -50%)",
        }}
      />
    ))}
  </>
);

/* ─── Mobile TaskCard: Inline flip-card with illustration ─── */
const TaskCard = ({
  task,
  isExpanded,
  onToggle,
  TaskIcon,
  onOpenModal,
}: {
  task: TaskItem;
  isExpanded: boolean;
  onToggle: () => void;
  TaskIcon: React.ComponentType<{ className?: string }>;
  onOpenModal: () => void;
}) => {
  return (
    <div className="persos-gradient-border" style={{ height: 300 }}>
      <div
        className="persos-gradient-border-overlay"
        style={{ opacity: isExpanded ? 0 : 0.7, transition: "opacity 0.3s ease" }}
      />
      <div className="persos-gradient-border-inner !p-0" style={{ height: "100%" }}>
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            /* ── FRONT ── */
            <motion.div
              key="front"
              className="h-full flex flex-col cursor-pointer"
              onClick={onToggle}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Task photo */}
              <div className="relative flex-1 rounded-t-[18px] overflow-hidden">
                <img
                  src={imgSrc(task.image as any)}
                  alt={task.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Info bar */}
              <div className="p-4 flex items-start gap-3">
                <div className="icon-pill-md !w-10 !h-10 !rounded-xl shrink-0">
                  <TaskIcon className="w-5 h-5 text-sky-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-bold text-[15px] text-slate-900 leading-tight">
                    {task.title}
                  </h4>
                  <p className="text-[12px] text-slate-400 line-clamp-1 mt-0.5">
                    {task.description}
                  </p>
                </div>
                <Plus className="w-5 h-5 text-sky-400 shrink-0 mt-1" />
              </div>
            </motion.div>
          ) : (
            /* ── BACK ── */
            <motion.div
              key="back"
              className="h-full flex flex-col p-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="icon-pill-md !w-10 !h-10 !rounded-xl shrink-0">
                  <TaskIcon className="w-5 h-5 text-sky-700" />
                </div>
                <h4 className="font-heading font-bold text-[16px] text-slate-900 flex-1">
                  {task.title}
                </h4>
                <button
                  onClick={(e) => { e.stopPropagation(); onToggle(); }}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              <div className="section-divider mb-3" />

              {/* Description */}
              <p className="text-[14px] text-slate-600 leading-relaxed flex-1 overflow-y-auto">
                {task.description}
              </p>

              {/* CTA */}
              <div className="mt-4">
                <GradientButton
                  variant="primary"
                  className="w-full h-[44px] text-[14px]"
                  onClick={onOpenModal}
                >
                  Jetzt bewerben <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ─── TaskDetailModal: Unified for mobile + desktop ─── */
const TaskDetailModal = ({
  task,
  TaskIcon,
  onClose,
  onOpenModal,
}: {
  task: TaskItem;
  TaskIcon: React.ComponentType<{ className?: string }>;
  onClose: () => void;
  onOpenModal: () => void;
}) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
      <motion.div
        className="relative bg-white rounded-3xl overflow-hidden w-full max-w-[720px]"
        style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.35)" }}
        initial={{ scale: 0.92, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 24 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[280px] md:h-[320px] overflow-hidden">
          <img src={imgSrc(task.image as any)} alt={task.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 persos-card-glass !rounded-full !w-10 !h-10 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="icon-pill-md">
              <TaskIcon className="w-7 h-7 text-sky-700" />
            </div>
            <h3 className="font-heading font-bold text-[22px] md:text-[26px] text-slate-900">
              {task.title}
            </h3>
          </div>
          <div className="section-divider my-4" />
          <p className="text-[15px] md:text-[16px] leading-[1.8] text-slate-600">
            {task.description}
          </p>
          <div className="mt-6">
            <GradientButton variant="primary" onClick={onOpenModal}>
              Jetzt bewerben <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ─── Main Component ─── */
const TaskShowcase = ({ tasks, onOpenModal, taskIconMap }: TaskShowcaseProps) => {
  const isMobile = useIsMobile();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const progress = useOrbitProgress(sectionRef);

  return (
    <>
      {isMobile ? (
        <StickyCardStack variant="light" stickyTop={80} stickyIncrement={12}>
          {tasks.map((task, i) => {
            const TaskIcon = taskIconMap[task.icon] || ClipboardList;
            return (
              <TaskCard
                key={i}
                task={task}
                isExpanded={expandedIndex === i}
                onToggle={() => setExpandedIndex(prev => prev === i ? null : i)}
                TaskIcon={TaskIcon}
                onOpenModal={onOpenModal}
              />
            );
          })}
        </StickyCardStack>
      ) : (
        <div
          ref={sectionRef}
          className="relative h-[600px] md:h-[700px] overflow-visible"
        >
          <OrbitRings />
          <CenterIcon progress={progress} />
          {tasks.map((task, i) => {
            const TaskIcon = taskIconMap[task.icon] || ClipboardList;
            return (
              <OrbitCard
                key={i}
                task={task}
                index={i}
                total={tasks.length}
                progress={progress}
                onClick={() => setExpandedIndex(i)}
                TaskIcon={TaskIcon}
              />
            );
          })}
        </div>
      )}

      {!isMobile && (
        <AnimatePresence>
          {expandedIndex !== null && (
            <TaskDetailModal
              task={tasks[expandedIndex]}
              TaskIcon={taskIconMap[tasks[expandedIndex].icon] || ClipboardList}
              onClose={() => setExpandedIndex(null)}
              onOpenModal={onOpenModal}
            />
          )}
        </AnimatePresence>
      )}
    </>
  );
};

export default TaskShowcase;
