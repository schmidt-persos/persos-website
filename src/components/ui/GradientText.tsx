import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  variant?: "sky" | "accent";
}

const GradientText = ({ children, className, variant = "sky" }: GradientTextProps) => {
  const gradients = {
    sky: "from-sky-400 to-blue-600",
    accent: "from-orange-400 to-orange-500",
  };

  return (
    <span className={cn("bg-gradient-to-r bg-clip-text text-transparent", gradients[variant], className)}>
      {children}
    </span>
  );
};

export default GradientText;
