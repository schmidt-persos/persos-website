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
  children, className, delay = 0, direction = "up", threshold = 0.15, id
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const cappedDelay = Math.min(delay, 400);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "100px 0px" }
    );
    observer.observe(el);
    const fallback = setTimeout(() => setVisible(true), 1500);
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

  return (
    <div
      ref={ref}
      id={id}
      className={cn(className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : transforms[direction],
        transition: `opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${cappedDelay}ms, transform 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${cappedDelay}ms`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
