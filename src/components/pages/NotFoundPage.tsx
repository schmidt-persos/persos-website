import { useEffect } from "react";
import { ArrowRight, Home } from "lucide-react";
import GridPattern from "@/components/decorative/GridPattern";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import logoPersos from "@/assets/persos-logo.webp";

const NotFoundPage = () => {
  useEffect(() => {
    // Logge 404 – useLocation nicht verfügbar, window.location nutzen
    console.error("404 Error: User attempted to access non-existent route:", window.location.pathname);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 py-24">
      <GridPattern />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <img src={(logoPersos as any).src ?? logoPersos} alt="Persos Personal" className="h-10 mx-auto mb-8 opacity-60" />
        <h1 className="font-heading font-extrabold text-[120px] leading-none tracking-[-0.05em] text-white/10 select-none mb-0">
          404
        </h1>
        <GradientText className="font-heading font-extrabold text-[32px] md:text-[48px] block -mt-6 mb-4">
          Seite nicht gefunden
        </GradientText>
        <p className="text-slate-400 text-[17px] max-w-md mx-auto mb-10">
          Die Seite, die du suchst, existiert nicht oder wurde verschoben.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/">
            <GradientButton variant="primary">
              <Home className="w-4 h-4" /> Zur Startseite
            </GradientButton>
          </a>
          <a href="/pflegekraefte#bewerbung">
            <GradientButton variant="accent">
              Jobs ansehen <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
