import React, { Children, type ReactNode } from "react";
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

  const isGradient = variant === "gradient";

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
            // glass + dark + light: transparent wrapper – let the child card style itself
            // gradient: apply the brand gradient as background
            background: isGradient ? "var(--gradient-brand)" : "transparent",
            border: "none",
            overflow: "visible",
            boxShadow: isGradient
              ? "0 8px 32px rgba(0,0,0,0.15)"
              : i > 0
                ? "0 -8px 30px rgba(0,0,0,0.08)"
                : "none",
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default StickyCardStack;
