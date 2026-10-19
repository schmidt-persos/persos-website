import React, { type ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  accentColor?: "sky" | "blue" | "orange";
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(({ children, className, hover = true, accentColor, ...props }, ref) => {
  const borderGradients = {
    sky: "from-sky-300 to-sky-500",
    blue: "from-blue-500 to-blue-600",
    orange: "from-orange-400 to-orange-500",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "relative bg-white rounded-2xl border border-slate-200/40 shadow-sky",
        hover && "hover-lift hover:shadow-sky-hover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

GlassCard.displayName = "GlassCard";

export default GlassCard;
