import { useId } from "react";
import { cn } from "@/lib/utils";

interface GridPatternProps {
  className?: string;
  dotColor?: string;
  dotSize?: number;
  gap?: number;
}

const GridPattern = ({
  className,
  dotColor = "rgba(148,163,184,0.4)",
  dotSize = 1.5,
  gap = 32,
}: GridPatternProps) => {
  const patternId = useId();
  return (
    <svg className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}>
      <defs>
        <pattern id={patternId} x="0" y="0" width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={gap / 2} cy={gap / 2} r={dotSize} fill={dotColor} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export default GridPattern;
