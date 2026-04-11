import { Phone, ArrowRight } from "lucide-react";
import { imgSrc } from "@/lib/imageHelper";
import laraImg from "@/assets/team/lara.webp";
import GradientButton from "@/components/ui/GradientButton";

const BlogSidebarCTA = () => (
  <div className="persos-gradient-border">
    <div className="persos-gradient-border-overlay" />
    <div className="persos-gradient-border-inner !p-5">
      {/* Lara */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative shrink-0">
          <img
            src={imgSrc(laraImg)}
            alt="Lara – Deine Ansprechpartnerin"
            className="w-14 h-14 rounded-2xl object-cover border-2 border-sky-100 shadow"
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-white" />
        </div>
        <div>
          <p className="font-heading font-bold text-[15px] text-slate-900">Lara</p>
          <p className="text-[12px] text-slate-500">Deine Ansprechpartnerin</p>
        </div>
      </div>

      <p className="text-[13px] text-slate-600 leading-relaxed mb-4">
        Du hast Fragen? Ruf Lara direkt an – kostenlos, unverbindlich, kein Lebenslauf nötig.
      </p>

      <a href="/pflegekraefte#bewerbung" className="block mb-3">
        <GradientButton variant="accent" className="w-full text-[13px]">
          Jetzt bewerben <ArrowRight className="w-3.5 h-3.5" />
        </GradientButton>
      </a>

      <a
        href="/quiz"
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-[13px] font-heading font-bold text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-sky-600 hover:border-sky-200 transition-colors mb-3"
      >
        <span>💡</span> Gehalt berechnen
      </a>

      <a
        href="tel:+4930208475040"
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-[13px] font-heading font-bold text-sky-600 border border-sky-200 hover:bg-sky-50 transition-colors"
      >
        <Phone className="w-3.5 h-3.5" />
        030 208 475 040
      </a>

      <p className="text-[11px] text-slate-400 text-center mt-3">
        Komplett kostenlos · Antwort heute noch
      </p>
    </div>
  </div>
);

export default BlogSidebarCTA;
