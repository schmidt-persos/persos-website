import { useEffect } from "react";
import { ArrowRight, Home, Briefcase } from "lucide-react";
import GridPattern from "@/components/decorative/GridPattern";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import logoPersos from "@/assets/persos-logo.webp";

const TOP_JOBS = [
  { label: "GKP Jobs Berlin", href: "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/" },
  { label: "Altenpfleger/in", href: "/jobs/job-als-examinierte-altenpfleger-in-ap/" },
  { label: "ITS / Intensivpflege", href: "/jobs/fgkp-its/" },
  { label: "Rettungsdienst", href: "/jobs/job-als-rettungssanitaeter-in/" },
];

const NotFoundPage = () => {
  useEffect(() => {
    console.error("404 Error:", window.location.pathname);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 py-24">
      <GridPattern />
      <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl">
        <img src={(logoPersos as any).src ?? logoPersos} alt="Persos Personal" className="h-10 mx-auto mb-8 opacity-60" />
        <h1 className="font-heading font-extrabold text-[120px] leading-none tracking-[-0.05em] text-white/10 select-none mb-0">
          404
        </h1>
        <GradientText className="font-heading font-extrabold text-[32px] md:text-[48px] block -mt-6 mb-4">
          Seite nicht gefunden
        </GradientText>
        <p className="text-slate-400 text-[17px] max-w-md mx-auto mb-8">
          Die Seite, die du suchst, existiert nicht. Aber vielleicht findest du hier was du brauchst:
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a href="/quiz/">
            <GradientButton variant="accent">
              <span>💡</span> Vorteile berechnen <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </a>
          <a href="/pflegekraefte/">
            <GradientButton variant="primary">
              <Briefcase className="w-4 h-4" /> Alle Jobs ansehen
            </GradientButton>
          </a>
          <a href="/">
            <GradientButton variant="outline">
              <Home className="w-4 h-4" /> Startseite
            </GradientButton>
          </a>
        </div>

        {/* Quick Job Links */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {TOP_JOBS.map(job => (
            <a
              key={job.href}
              href={job.href}
              className="text-[13px] font-heading font-semibold text-slate-400 hover:text-sky-400 bg-white/5 hover:bg-sky-500/10 border border-white/10 hover:border-sky-500/30 px-4 py-2 rounded-full transition-all duration-200"
            >
              {job.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
