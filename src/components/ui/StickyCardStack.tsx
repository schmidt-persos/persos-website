import React, { Children, ReactNode } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

interface StickyCardStackProps {
  children: ReactNode;
  className?: string;
  mobileClassName?: string;
  stickyTop?: number;
  stickyIncrement?: number;
  variant?: "light" | "glass" | "gradient" | "dark";
}

const StickyCardStack = ({
  children,
  className,
  mobileClassName,
  stickyTop = 72,
  stickyIncrement = 10,
  variant = "light",
}: StickyCardStackProps) => {
  const isMobile = useIsMobile();
  const items = Children.toArray(children);

  if (!isMobile) {
    return <div className={className}>{children}</div>;
  }

  const isGlass = variant === "glass";
  const isGradient = variant === "gradient";
  const isDark = variant === "dark";

  return (
    <div className={cn("flex flex-col", mobileClassName)} style={{ overflow: "visible", gap: 16 }}>
      {items.map((child, i) => (
        <div
          key={i}
          style={{
            position: "sticky",
            top: stickyTop + i * stickyIncrement,
            zIndex: 10 + i,
            borderRadius: 20,
            background: isDark
              ? "transparent"
              : isGradient
                ? "var(--gradient-brand)"
                : isGlass ? "rgba(255,255,255,0.12)" : "white",
            backdropFilter: isGlass ? "blur(16px)" : undefined,
            WebkitBackdropFilter: isGlass ? "blur(16px)" : undefined,
            border: (isGlass || isGradient || isDark) ? "none" : undefined,
            boxShadow: isDark
              ? "0 -4px 20px rgba(0,0,0,0.2)"
              : isGlass
                ? "0 8px 32px rgba(0,0,0,0.1)"
                : i > 0
                  ? "0 -8px 30px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)"
                  : "0 2px 12px rgba(0,0,0,0.06)",
            overflow: "hidden",
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default StickyCardStack;
