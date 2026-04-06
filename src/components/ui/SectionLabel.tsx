import React from "react";
import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  withBar?: boolean;
}

const SectionLabel = ({ children, className, withBar = true }: SectionLabelProps) => (
  <div className={cn("flex items-center gap-3 mb-4", className)}>
    {withBar && (
      <div className="w-[3px] h-5 rounded-full bg-gradient-to-b from-sky-400 to-blue-500" />
    )}
    <span className="text-[13px] font-heading font-semibold uppercase tracking-[0.1em] bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
      {children}
    </span>
  </div>
);

export default SectionLabel;
