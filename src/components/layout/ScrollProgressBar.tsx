import { useState, useEffect, useCallback } from "react";

const ScrollProgressBar = () => {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setPercent(Math.min(100, progress));
    setVisible(scrollTop > 80);
  }, []);

  useEffect(() => {
    let raf: number;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(handleScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [handleScroll]);

  return (
    <div
      className="fixed right-0 top-0 h-screen z-50 pointer-events-none"
      style={{
        width: "3px",
        opacity: visible ? 1 : 0,
        transition: "opacity 400ms ease",
      }}
    >
      {/* Track – subtiler Hintergrund */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ background: "rgba(0,0,0,0.06)" }}
      />
      {/* Fortschrittsbalken – Persos Brand Gradient */}
      <div
        className="absolute top-0 left-0 w-full origin-top"
        style={{
          height: `${percent}%`,
          background: "linear-gradient(to bottom, hsl(213,72%,39%), hsl(215,70%,50%), hsl(27,96%,61%))",
          transition: "height 80ms linear",
          willChange: "height",
          borderRadius: "0 0 2px 2px",
          boxShadow: "0 0 6px rgba(249,115,22,0.4)",
        }}
      />
      {/* Glowing Tip */}
      <div
        className="absolute left-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full"
        style={{
          top: `calc(${percent}% - 3px)`,
          background: "hsl(27,96%,61%)",
          boxShadow: "0 0 8px 2px rgba(249,115,22,0.6)",
          transition: "top 80ms linear",
          opacity: percent > 1 && percent < 99 ? 1 : 0,
        }}
      />
    </div>
  );
};

export default ScrollProgressBar;
