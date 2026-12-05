import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GradientButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "blue" | "accent" | "outline";
  onClick?: () => void;
  asChild?: boolean;
  type?: "button" | "submit" | "reset";
}

const GradientButton = ({ children, className, variant = "primary", onClick, type = "button" }: GradientButtonProps) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-sky-400 to-blue-500 text-white hover:shadow-[0_4px_20px_-4px_rgba(27,95,173,0.4)] active:scale-[0.98]",
    blue:
      "bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:shadow-[0_4px_20px_-4px_rgba(37,99,235,0.5)] active:scale-[0.98]",
    accent:
      "bg-gradient-to-r from-orange-400 to-orange-500 text-white hover:shadow-[0_4px_20px_-4px_rgba(249,115,22,0.4)] active:scale-[0.98]",
    outline:
      "bg-transparent border-2 border-white/60 text-white hover:bg-white/10 active:scale-[0.98]",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-heading font-semibold rounded-xl px-7 h-[52px] text-[15px] transition-all duration-300",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

export default GradientButton;
