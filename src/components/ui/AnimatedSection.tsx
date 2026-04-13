import { useEffect, useRef, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
  threshold?: number;
  id?: string;
}

const AnimatedSection = ({
  children, className, delay = 0, direction = "up", threshold = 0.1, id
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible — prevents SSR→hydration flash where content disappears
  // IntersectionObserver will still animate elements that are genuinely off-screen
  const [visible, setVisible] = useState(true);
  const [initialized, setInitialized] = useState(false);
  const cappedDelay = Math.min(delay, 400);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if element is already in viewport on mount
    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight + 100;

    if (alreadyVisible) {
      // Already in view — stay visible immediately, no animation needed
      setVisible(true);
      setInitialized(true);
      return;
    }

    // Element is below fold — animate it in when it enters viewport
    setVisible(false);
    setInitialized(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );
    observer.observe(el);

    // Safety fallback
    const fallback = setTimeout(() => setVisible(true), 1200);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [threshold]);

  const transforms = {
    up: "translate3d(0, 24px, 0)",
    left: "translate3d(-24px, 0, 0)",
    right: "translate3d(24px, 0, 0)",
  };

  // Before initialization: fully visible (matches SSR output, no flash)
  if (!initialized) {
    return (
      <div ref={ref} id={id} className={cn(className)}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      className={cn(className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : transforms[direction],
        transition: visible
          ? `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${cappedDelay}ms, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${cappedDelay}ms`
          : "none",
        willChange: "auto",
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
