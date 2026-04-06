import { useState, useEffect, useCallback } from "react";

const ScrollProgressBar = () => {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    setPercent(Math.min(100, progress));
    setVisible(scrollTop > 50);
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
      className="fixed right-0 top-0 h-screen w-[3px] z-50 pointer-events-none transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="w-full rounded-b-full"
        style={{
          height: `${percent}%`,
          background: "linear-gradient(to bottom, hsl(199 89% 48%), hsl(24 95% 53%))",
          transition: "height 100ms linear",
        }}
      />
    </div>
  );
};

export default ScrollProgressBar;
