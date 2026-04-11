import { useState, useRef } from "react";
import { useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { navLinks, einrichtungsLeistungen, ueberLinks } from "./headerData";
import { jobCategories } from "@/data/jobsData";
import logoImg from "@/assets/persos-logo.webp";
import { imgSrc } from "@/lib/imageHelper";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

// Qualifikations-Gruppen für das neue 2-Stufen-Menü
const pflege2Stufen = [
  {
    label: "Pflegefachkräfte",
    sub: "3-jährig examiniert",
    emoji: "🩺",
    color: "sky",
    slugs: ["fachkraefte"],
  },
  {
    label: "Fachweiterbildung",
    sub: "FGKP & Spezialisierung",
    emoji: "🎓",
    color: "blue",
    slugs: ["fachkraefte-wb", "fgkp", "gkkp-spezialisierung", "fachkraefte-erfahrung"],
  },
  {
    label: "Hilfskräfte",
    sub: "Mit & ohne Ausbildung",
    emoji: "🤝",
    color: "orange",
    slugs: ["hilfskraefte-ohne", "hilfskraefte", "sozialassistenz", "mfa"],
  },
  {
    label: "Rettungsdienst",
    sub: "RS & Notfallsanitäter",
    emoji: "🚑",
    color: "sky",
    slugs: ["rettungskraefte"],
  },
];

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [activeGroup, setActiveGroup] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState(0);
  const [pathname, setPathname] = useState("/");
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    setPathname(window.location.pathname);
  }, []);

  const openDrop = (id: string) => {
    clearTimeout(dropdownTimeout.current);
    setOpenDropdown(id);
  };
  const closeDrop = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  const isActive = (link: typeof navLinks[0]) => {
    if (link.href === "/pflegekraefte")
      return pathname.startsWith("/pflegekraefte") || pathname.startsWith("/jobs/") || pathname.startsWith("/recruiting/");
    return pathname === link.href || pathname.startsWith(link.href + "/");
  };

  // Get jobs for active group
  const getJobsForGroup = (groupIndex: number) => {
    const seen = new Set<string>();
    return pflege2Stufen[groupIndex].slugs.flatMap(
      (slug) => jobCategories.find((c) => c.slug === slug)?.jobs ?? []
    ).filter((job) => {
      const key = `${job.slug}|${job.shortTitle}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const activeJobs = getJobsForGroup(activeGroup);

  const colorMap: Record<string, string> = {
    sky: "bg-sky-50 text-sky-700 border-sky-200",
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    orange: "bg-orange-50 text-orange-700 border-orange-200",
  };

  return (
    <>
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/60 shadow-sm" id="main-header">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0">
            <img src={imgSrc(logoImg)} alt="Persos Personal" className="h-8 w-auto" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.hasDropdown ? openDrop(link.hasDropdown) : undefined}
                onMouseLeave={link.hasDropdown ? closeDrop : undefined}
              >
                <a
                  href={link.href}
                  className={`flex items-center gap-1 px-3 py-2 text-[14px] font-heading font-semibold rounded-xl transition-all duration-150 ${
                    isActive(link) ? "text-sky-600 bg-sky-50" : "text-slate-700 hover:text-sky-600 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === link.hasDropdown ? "rotate-180" : ""}`} />
                  )}
                </a>

                {/* ── Pflege Mega-Menu – 2 Stufen ── */}
                {link.hasDropdown === "pflege" && openDropdown === "pflege" && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                    onMouseEnter={() => openDrop("pflege")}
                    onMouseLeave={closeDrop}
                  >
                    <div
                      className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden w-[580px]"
                      style={{ animation: "dropdownIn 200ms cubic-bezier(0.16, 1, 0.3, 1) both" }}
                    >
                      {/* Stufe 1: Qualifikationsgruppen */}
                      <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                        <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">
                          Qualifikation wählen
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {pflege2Stufen.map((group, i) => (
                            <button
                              key={group.label}
                              onMouseEnter={() => setActiveGroup(i)}
                              onClick={() => setActiveGroup(i)}
                              className={`text-left px-3 py-2.5 rounded-xl border transition-all duration-150 ${
                                activeGroup === i
                                  ? colorMap[group.color] + " shadow-sm"
                                  : "bg-white border-slate-200 text-slate-600 hover:border-sky-200 hover:bg-sky-50/50"
                              }`}
                            >
                              <span className="block text-[16px] mb-0.5">{group.emoji}</span>
                              <span className="block text-[12px] font-heading font-bold leading-tight">{group.label}</span>
                              <span className="block text-[10px] text-slate-400 leading-tight mt-0.5">{group.sub}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Stufe 2: Spezifische Jobs */}
                      <div className="p-4">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 max-h-[280px] overflow-y-auto transition-all duration-150">
                          {activeJobs.map((job) => (
                            <a
                              key={`${job.slug}-${job.shortTitle}`}
                              href={`/jobs/${job.slug}`}
                              className="flex items-center gap-2 text-[13px] text-slate-600 py-1.5 px-2 -mx-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-all duration-150 group"
                            >
                              <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-sky-400 shrink-0 transition-colors" />
                              {job.shortTitle}
                            </a>
                          ))}
                        </div>
                        <div className="border-t border-slate-100 pt-3 mt-3 flex items-center justify-between">
                          <a href="/pflegekraefte#bewerbung" className="inline-flex items-center gap-1.5 text-[12px] font-heading font-semibold text-slate-400 hover:text-sky-600 transition-colors">
                            Alle Jobs ansehen <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="/berlin/pflege-zeitarbeit" className="inline-flex items-center gap-1.5 text-[12px] font-heading font-semibold text-slate-400 hover:text-sky-600 transition-colors">
                            🐻 Berlin-Seite <ArrowRight className="w-3 h-3" />
                          </a>
                          <a href="/pflegekraefte#bewerbung" className="inline-flex items-center gap-1.5 text-[12px] font-heading font-semibold text-orange-500 hover:text-orange-600 transition-colors">
                            Jetzt bewerben <ArrowRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Einrichtungen Dropdown ── */}
                {link.hasDropdown === "einrichtungen" && openDropdown === "einrichtungen" && (
                  <div className="absolute top-full left-0 pt-2" onMouseEnter={() => openDrop("einrichtungen")} onMouseLeave={closeDrop}>
                    <div
                      className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden w-[220px]"
                      style={{ animation: "dropdownIn 200ms cubic-bezier(0.16, 1, 0.3, 1) both" }}
                    >
                      <div className="p-3">
                        <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-2 px-2">Unsere Leistungen</p>
                        {einrichtungsLeistungen.map((item) => (
                          <a
                            key={item.label}
                            href={(item as any).href ?? `/einrichtungen${(item as any).anchor}`}
                            className="flex items-center gap-2 text-[13px] text-slate-600 py-2 px-2 rounded-xl hover:bg-sky-50 hover:text-sky-600 transition-all duration-150 group"
                          >
                            <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-sky-400 shrink-0" />
                            {item.label}
                          </a>
                        ))}
                        <div className="border-t border-slate-100 pt-2 mt-2">
                          <a href="/einrichtungen#anfrage" className="flex items-center justify-center gap-1.5 text-[13px] font-heading font-semibold text-white py-2 px-3 rounded-xl transition-all" style={{ background: "var(--gradient-brand)" }}>
                            Personal anfragen <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── Über uns Dropdown ── */}
                {link.hasDropdown === "ueber" && openDropdown === "ueber" && (
                  <div className="absolute top-full left-0 pt-2" onMouseEnter={() => openDrop("ueber")} onMouseLeave={closeDrop}>
                    <div
                      className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden w-[180px]"
                      style={{ animation: "dropdownIn 200ms cubic-bezier(0.16, 1, 0.3, 1) both" }}
                    >
                      <div className="p-3">
                        {ueberLinks.map((item) => (
                          <a key={item.href} href={item.href} className="flex items-center gap-2 text-[13px] text-slate-600 py-2 px-2 rounded-xl hover:bg-sky-50 hover:text-sky-600 transition-all duration-150 group">
                            <ChevronRight className="w-3 h-3 text-slate-300 group-hover:text-sky-400 shrink-0" />
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2">
            <a href="tel:+4930208475040" className="flex items-center gap-1.5 text-[13px] font-heading font-semibold text-slate-600 hover:text-sky-600 transition-colors px-2">
              <Phone className="w-4 h-4" /> +49 30 208475040
            </a>
            <a href="/pflegekraefte#bewerbung"
              className="flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-heading font-semibold text-white rounded-xl transition-all hover:opacity-90 shadow-sm"
              style={{ background: "var(--gradient-brand)" }}>
              Jetzt bewerben <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://wa.me/4930208475040" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2.5 text-[14px] font-heading font-semibold text-white rounded-xl transition-all hover:opacity-90 bg-green-500">
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

            <style>{`
        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </header>
      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-[60] bg-white flex flex-col overflow-hidden shadow-2xl">
          <div className="flex-1 overflow-y-auto">

            {/* Quick Actions */}
            <div className="px-5 pt-4 pb-3 grid grid-cols-2 gap-3 border-b border-slate-100">
              <a href="/pflegekraefte#bewerbung" onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-heading font-bold text-white"
                style={{ background: "var(--gradient-brand)" }}>
                Jetzt bewerben
              </a>
              <a href="tel:+4930208475040"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-heading font-bold text-slate-700 bg-slate-100">
                <Phone className="w-4 h-4 text-sky-500" /> Anrufen
              </a>
            </div>

            {/* Pflegekräfte – Tab-basiert */}
            <div className="px-5 pt-4 pb-3 border-b border-slate-100">
              <p className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-3">Pflegekräfte Jobs</p>
              {/* Tabs */}
              <div className="flex gap-2 mb-4 overflow-x-auto scrollbar-none pb-1">
                {pflege2Stufen.map((g, i) => (
                  <button
                    key={g.label}
                    onClick={() => setMobileTab(i)}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-heading font-semibold transition-all border ${
                      mobileTab === i
                        ? "text-white border-transparent shadow-sm"
                        : "text-slate-500 bg-white border-slate-200"
                    }`}
                    style={mobileTab === i ? { background: "var(--gradient-brand)" } : {}}
                  >
                    <span>{g.emoji}</span> {g.label}
                  </button>
                ))}
              </div>
              {/* Jobs für aktiven Tab */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                {getJobsForGroup(mobileTab)
                  .map((job) => (
                    <a
                      key={`mob-${job.slug}-${job.shortTitle}`}
                      href={`/jobs/${job.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-1.5 text-[13px] text-slate-600 py-2 px-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
                      {job.shortTitle}
                    </a>
                  ))}
              </div>
            </div>

            {/* Einrichtungen */}
            <div className="px-5 pt-4 pb-3 border-b border-slate-100">
              <p className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-2">Einrichtungen</p>
              <div className="grid grid-cols-2 gap-2">
                {einrichtungsLeistungen.map((item) => (
                  <a
                    key={item.label}
                    href={(item as any).href ?? `/einrichtungen${(item as any).anchor}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-[13px] text-slate-600 py-2 px-3 rounded-xl bg-slate-50 hover:bg-sky-50 hover:text-sky-600 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Weitere Links */}
            <div className="px-5 pt-4 pb-6">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Ratgeber", href: "/blog" },
                  { label: "💡 Gehalt-Quiz", href: "/quiz" },
                  { label: "Über uns", href: "/ueber-uns" },
                  { label: "Kontakt", href: "/kontakt" },
                  { label: "PROP ED MED", href: "/prop-ed-med" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-[14px] text-slate-600 py-2 px-3 rounded-xl bg-slate-50 hover:bg-sky-50 hover:text-sky-600 transition-colors font-heading font-medium"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Header;
