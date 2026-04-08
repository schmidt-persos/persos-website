import { useEffect, useRef, useState } from "react";

interface JourneyStep {
  num: string;
  title: string;
  desc: string;
  icon?: string;
}

interface AnimatedJourneyProps {
  steps: JourneyStep[];
  accentColor?: "sky" | "orange";
}

const AnimatedJourney = ({ steps, accentColor = "sky" }: AnimatedJourneyProps) => {
  const [visibleSteps, setVisibleSteps] = useState<boolean[]>(new Array(steps.length).fill(false));
  const [pathProgress, setPathProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          // Animate path progress
          let start: number | null = null;
          const duration = 1800;
          const animatePath = (ts: number) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            setPathProgress(progress);
            if (progress < 1) requestAnimationFrame(animatePath);
          };
          requestAnimationFrame(animatePath);

          // Stagger step reveals
          steps.forEach((_, i) => {
            setTimeout(() => {
              setVisibleSteps((prev) => {
                const next = [...prev];
                next[i] = true;
                return next;
              });
            }, 300 + i * 380);
          });
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [steps.length]);

  const isOrange = accentColor === "orange";
  const gradStart = isOrange ? "hsl(27,96%,61%)" : "hsl(213,72%,39%)";
  const gradEnd = isOrange ? "hsl(25,95%,53%)" : "hsl(215,70%,45%)";

  // SVG path for desktop (horizontal snake) and mobile (vertical)
  // Desktop: 4 nodes in a row with curved connector
  // Mobile: vertical with S-curve between each

  return (
    <div ref={sectionRef} className="relative">

      {/* ── DESKTOP LAYOUT ── */}
      <div className="hidden md:block">
        <div className="relative">
          {/* SVG Connector Path */}
          <div className="absolute top-10 left-0 right-0 h-0 flex items-center" style={{ zIndex: 0 }}>
            <svg
              className="w-full"
              height="24"
              viewBox={`0 0 1000 24`}
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="journey-grad-desk" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={gradStart} />
                  <stop offset="100%" stopColor={gradEnd} />
                </linearGradient>
                <filter id="glow-desk">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              {/* Background track */}
              <path d="M 80,12 Q 200,12 250,12 Q 320,12 380,12 Q 420,12 500,12 Q 580,12 620,12 Q 680,12 750,12 Q 800,12 920,12" stroke="hsl(213,30%,92%)" strokeWidth="3" strokeLinecap="round" />
              {/* Animated progress */}
              <path
                d="M 80,12 Q 200,12 250,12 Q 320,12 380,12 Q 420,12 500,12 Q 580,12 620,12 Q 680,12 750,12 Q 800,12 920,12"
                stroke="url(#journey-grad-desk)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="840"
                strokeDashoffset={840 - 840 * pathProgress}
                filter="url(#glow-desk)"
                style={{ transition: "stroke-dashoffset 0.05s linear" }}
              />
              {/* Animated dot on path */}
              {pathProgress > 0 && pathProgress < 1 && (
                <circle
                  cx={80 + 840 * pathProgress}
                  cy={12}
                  r="5"
                  fill={gradStart}
                  filter="url(#glow-desk)"
                />
              )}
            </svg>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-4 gap-5 relative" style={{ zIndex: 1 }}>
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="flex flex-col items-center text-center"
                style={{
                  opacity: visibleSteps[i] ? 1 : 0,
                  transform: visibleSteps[i] ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
                  transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                {/* Number Badge */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 text-white font-heading font-extrabold text-[18px] shadow-lg relative"
                  style={{
                    background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                    boxShadow: visibleSteps[i] ? `0 8px 24px ${gradStart}40` : "none",
                    transition: "box-shadow 0.4s ease",
                  }}
                >
                  {step.num}
                  {/* Pulse ring on last step */}
                  {i === steps.length - 1 && visibleSteps[i] && (
                    <>
                      <div
                        className="absolute inset-0 rounded-2xl"
                        style={{
                          background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                          animation: "journeyPulse 1.5s ease-out 0.3s",
                          opacity: 0,
                        }}
                      />
                      <div
                        className="absolute inset-0 rounded-2xl"
                        style={{
                          background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                          animation: "journeyPulse 1.5s ease-out 0.6s",
                          opacity: 0,
                        }}
                      />
                    </>
                  )}
                </div>

                {/* persos-gradient-border card */}
                <div className="persos-gradient-border w-full">
                  <div className="persos-gradient-border-overlay" style={{ opacity: visibleSteps[i] ? 0.3 : 0.7 }} />
                  <div className="persos-gradient-border-inner text-center">
                    <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-1.5">{step.title}</h3>
                    <p className="text-[13px] text-slate-500 leading-relaxed">{step.desc}</p>
                    {/* "Final" badge on last step */}
                    {i === steps.length - 1 && (
                      <div
                        className="inline-flex items-center gap-1 mt-2 px-2.5 py-1 rounded-full text-[10px] font-heading font-bold text-white"
                        style={{
                          background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                          opacity: visibleSteps[i] ? 1 : 0,
                          transform: visibleSteps[i] ? "scale(1)" : "scale(0.5)",
                          transition: "opacity 0.4s ease 0.2s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s",
                        }}
                      >
                        ✓ Fertig
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── MOBILE LAYOUT – vertikale Schlangenlinie ── */}
      <div className="md:hidden relative">
        {/* SVG Schlangenlinie */}
        <div className="absolute left-[28px] top-7 bottom-7" style={{ zIndex: 0 }}>
          <svg
            width="60"
            height="100%"
            style={{ height: `${steps.length * 160}px`, overflow: "visible" }}
            fill="none"
          >
            <defs>
              <linearGradient id="journey-grad-mob" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={gradStart} />
                <stop offset="100%" stopColor={gradEnd} />
              </linearGradient>
              <filter id="glow-mob">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            {/* Build snake path through all nodes */}
            {(() => {
              const nodeSpacing = 160;
              const centerX = 28;
              const amplitude = 18;
              let d = `M ${centerX},${nodeSpacing * 0}`;

              for (let i = 0; i < steps.length - 1; i++) {
                const y1 = nodeSpacing * i + 52;
                const y2 = nodeSpacing * (i + 1);
                const mid = (y1 + y2) / 2;
                const side = i % 2 === 0 ? amplitude : -amplitude;
                d += ` C ${centerX + side},${y1} ${centerX + side},${mid} ${centerX},${mid}`;
                d += ` C ${centerX - side},${mid} ${centerX - side},${y2 - 10} ${centerX},${y2}`;
              }

              const totalLen = (steps.length - 1) * 160;

              return (
                <>
                  {/* Track */}
                  <path d={d} stroke="hsl(213,30%,92%)" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Animated */}
                  <path
                    d={d}
                    stroke="url(#journey-grad-mob)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={totalLen * 1.4}
                    strokeDashoffset={totalLen * 1.4 * (1 - pathProgress)}
                    filter="url(#glow-mob)"
                  />
                </>
              );
            })()}
          </svg>
        </div>

        {/* Steps */}
        <div className="space-y-6 relative" style={{ zIndex: 1 }}>
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="flex items-start gap-4"
              style={{
                opacity: visibleSteps[i] ? 1 : 0,
                transform: visibleSteps[i] ? "translateX(0)" : "translateX(-16px)",
                transition: "opacity 0.45s ease, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              {/* Badge */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-heading font-extrabold text-[16px] shrink-0 shadow-md relative"
                style={{
                  background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                  boxShadow: visibleSteps[i] ? `0 6px 20px ${gradStart}40` : "none",
                }}
              >
                {step.num}
                {i === steps.length - 1 && visibleSteps[i] && (
                  <div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                      animation: "journeyPulse 1.5s ease-out 0.3s",
                      opacity: 0,
                    }}
                  />
                )}
              </div>

              {/* Card */}
              <div className="persos-gradient-border flex-1 min-w-0">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner">
                  <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-1">{step.title}</h3>
                  <p className="text-[13px] text-slate-500 leading-relaxed">{step.desc}</p>
                  {i === steps.length - 1 && (
                    <div
                      className="inline-flex items-center gap-1 mt-2 px-2.5 py-1 rounded-full text-[10px] font-heading font-bold text-white"
                      style={{
                        background: `linear-gradient(135deg, ${gradStart}, ${gradEnd})`,
                        opacity: visibleSteps[i] ? 1 : 0,
                        transform: visibleSteps[i] ? "scale(1)" : "scale(0.5)",
                        transition: "opacity 0.4s ease 0.3s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s",
                      }}
                    >
                      ✓ Fertig
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes journeyPulse {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default AnimatedJourney;
