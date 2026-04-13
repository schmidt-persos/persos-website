import { useEffect, useRef, ReactNode } from "react";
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check immediately if already visible — no animation needed
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    // Below fold: set invisible, then animate in via IntersectionObserver
    el.style.opacity = "0";
    el.style.transform = direction === "up"
      ? "translateY(20px)"
      : direction === "left"
        ? "translateX(-20px)"
        : "translateX(20px)";
    el.style.transition = `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.style.opacity = "1";
        el.style.transform = "none";
        observer.disconnect();
      }
    }, { threshold, rootMargin: "0px 0px -40px 0px" });

    observer.observe(el);
    const fallback = setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "none";
    }, 1000);

    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  // Render fully visible — JS applies hiding only if below fold
  return (
    <div ref={ref} id={id} className={cn(className)}>
      {children}
    </div>
  );
};

export default AnimatedSection;
