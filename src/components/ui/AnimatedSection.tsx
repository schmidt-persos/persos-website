import { useEffect, useRef, type ReactNode } from "react";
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
  children, className, delay = 0, direction = "up", threshold = 0, id
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Bereits sichtbar → sofort zeigen, keine Animation
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    // Unter fold: initial unsichtbar
    el.style.opacity = "0";
    el.style.willChange = "opacity, transform";
    el.style.transform = direction === "up"
      ? "translateY(16px)"
      : direction === "left"
        ? "translateX(-16px)"
        : "translateX(16px)";
    el.style.transition = `opacity 0.4s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.4s cubic-bezier(0.16,1,0.3,1) ${delay}ms`;

    const show = () => {
      el.style.opacity = "1";
      el.style.transform = "none";
      // willChange nach Animation entfernen – GPU-Speicher freigeben
      setTimeout(() => { el.style.willChange = "auto"; }, 400 + delay);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        show();
        observer.disconnect();
      }
    }, {
      threshold: 0,           // Sofort beim ersten Pixel
      rootMargin: "0px",      // Kein Offset – kein Versatz
    });

    observer.observe(el);

    // Kürzerer Fallback: 600ms – verhindert dauerhaft unsichtbare Elemente
    const fallback = setTimeout(show, 600);

    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, []);

  return (
    <div ref={ref} id={id} className={cn(className)}>
      {children}
    </div>
  );
};

export default AnimatedSection;
