import { useState, useRef } from "react";
import { useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { navLinks, einrichtungsLeistungen, ueberLinks } from "./headerData";
import { headerJobSlugs } from "@/data/headerJobs";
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
    // Category slug → which job slugs belong to it (static mapping, no jobsData import)
    const categoryJobMap: Record<string, string[]> = {
      fachkraefte: ["job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp","job-als-examinierte-altenpfleger-in-ap","job-als-krankenschwester-und-krankenpfleger","job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp","job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp"],
      "fachkraefte-wb": ["job-als-ota-op-schwester","job-als-imc-intensiv-kraft"],
      fgkp: ["fgkp-geriatrie","fgkp-gerontopsychiatrie","fgkp-imc","fgkp-its","fgkp-neurologie-rehabilitation","fgkp-notfallpflege","fgkp-onkologie","fgkp-op-pflege","fgkp-palliativ-hospiz","fgkp-psychiatrie","fgkp-rehabilitation-langzeit","fgkp-stroke-unit"],
      "gkkp-spezialisierung": ["gkkp-anaesthesie","gkkp-imc","gkkp-its-erwachsene"],
      "fachkraefte-erfahrung": ["job-als-ota-op-schwester","job-als-imc-intensiv-kraft","job-als-rettungssanitaeter-in","job-in-wachkoma-beatmung"],
      hilfskraefte: ["job-als-einzelbetreuer-in-sitzwache","job-als-stationsassistent-in-stat","job-als-pflegehelfer-in-ph","job-als-alten-und-krankenpflegehelfer-in-aph-kph"],
      "hilfskraefte-ohne": ["job-als-pflegehelfer-in-ph"],
      sozialassistenz: ["job-als-sozialassistent-in"],
      mfa: ["medizinische-fachangestellte-mfa","job-als-sozialassistent-in"],
      rettungskraefte: ["job-als-rettungssanitaeter-in","job-als-rettungsassistent-in-bzw-notfallsanitaeter-in"],
    };
    const seen = new Set<string>();
    return pflege2Stufen[groupIndex].slugs.flatMap(catSlug => {
      const slugs = categoryJobMap[catSlug] || [];
      return slugs.map(s => headerJobSlugs.find(j => j.slug === s)).filter(Boolean);
    }).filter((job): job is NonNullable<typeof job> => {
      if (!job) return false;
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
      {/* ── MOBILE MENU ─────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-x-0 bottom-0 z-[60] flex flex-col overflow-hidden bg-white"
          style={{ top: "64px", animation: "slideInMobile 0.28s cubic-bezier(0.16, 1, 0.3, 1) both" }}
        >
          <div className="flex-1 overflow-y-auto">

            {/* ── 2 große CTAs ── */}
            <div className="px-4 pt-4 pb-3 grid grid-cols-2 gap-2.5">
              <a href="/pflegekraefte#bewerbung" onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center h-[50px] rounded-2xl text-[15px] font-heading font-bold text-white"
                style={{ background: "linear-gradient(135deg,hsl(27,96%,61%),hsl(25,95%,53%))" }}>
                Jetzt bewerben
              </a>
              <a href="tel:+4930208475040"
                className="flex items-center justify-center gap-2 h-[50px] rounded-2xl text-[15px] font-heading font-bold bg-slate-100 text-slate-800">
                <Phone className="w-4 h-4 text-sky-500" /> 030 …
              </a>
            </div>

            {/* ── Quiz – full width featured ── */}
            <div className="px-4 pb-4">
              <a href="/quiz" onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-white"
                style={{ background: "linear-gradient(135deg, hsl(217,45%,12%), hsl(215,45%,18%))" }}>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-orange-500/20 flex items-center justify-center shrink-0">
                    <span className="text-lg">💡</span>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-[14px] text-white leading-none">Gehaltspotenzial berechnen</p>
                    <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>2 Min. · Kostenlos · Außertariflich</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-orange-400 shrink-0" />
              </a>
            </div>

            {/* ── Divider ── */}
            <div className="mx-4 border-t border-slate-100 mb-3" />

            {/* ── Pflegekräfte Jobs ── */}
            <div className="px-4 pb-3">
              <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">Pflegekräfte Jobs</p>

              {/* 2×2 Kategorie-Karten – KEIN Slider */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                {pflege2Stufen.map((g, i) => (
                  <button
                    key={g.label}
                    onClick={() => setMobileTab(i)}
                    className="flex flex-col items-start gap-1 px-3 py-3 rounded-xl border text-left transition-all duration-200"
                    style={{
                      background: mobileTab === i ? "hsl(213,72%,39%)" : "hsl(213,72%,97%)",
                      borderColor: mobileTab === i ? "hsl(213,72%,39%)" : "hsl(213,50%,90%)",
                    }}
                  >
                    <span className="text-xl">{g.emoji}</span>
                    <span
                      className="font-heading font-bold text-[12px] leading-tight"
                      style={{ color: mobileTab === i ? "white" : "hsl(215,25%,27%)" }}
                    >
                      {g.label}
                    </span>
                    <span
                      className="text-[10px] font-body"
                      style={{ color: mobileTab === i ? "rgba(255,255,255,0.65)" : "hsl(215,16%,47%)" }}
                    >
                      {g.sub}
                    </span>
                  </button>
                ))}
              </div>

              {/* Job-Liste – vertikal, sauber */}
              <div className="space-y-0.5">
                {getJobsForGroup(mobileTab).map((job) => (
                  <a
                    key={`mob-${job.slug}-${job.shortTitle}`}
                    href={`/jobs/${job.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-sky-50 group transition-colors"
                  >
                    <span className="text-[14px] font-heading font-medium text-slate-700 group-hover:text-sky-700">
                      {job.shortTitle}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-sky-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="mx-4 border-t border-slate-100 my-2" />

            {/* ── Berlin – Full Featured Row ── */}
            <div className="px-4 pb-3">
              <a href="/berlin/pflege-zeitarbeit" onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-slate-900 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <span className="text-lg">🐻</span>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-[14px] text-white leading-none">Pflege-Zeitarbeit Berlin</p>
                    <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>200+ Einrichtungen · alle 12 Bezirke</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0" style={{ color: "rgba(255,255,255,0.4)" }} />
              </a>
            </div>

            {/* ── Divider ── */}
            <div className="mx-4 border-t border-slate-100 mb-3" />

            {/* ── Für Einrichtungen + Weitere ── */}
            <div className="px-4 pb-4">
              <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">Für Einrichtungen & Weiteres</p>
              <div className="space-y-0.5">
                {[
                  { label: "Personal anfragen", href: "/einrichtungen#anfrage", sub: "Fachkräfte kurzfristig buchen", icon: "📋" },
                  { label: "Bedarfsanalyse starten", href: "/quiz/einrichtung", sub: "3 Min. · Björn antwortet in 2h", icon: "📊" },
                  { label: "Ratgeber & Blog", href: "/blog", sub: "TV GVP, Gehälter, Zeitarbeit", icon: "📖" },
                  { label: "Über Persos", href: "/ueber-uns", sub: "Team & Geschichte seit 2017", icon: "🏢" },
                  { label: "Kontakt", href: "/kontakt", sub: "030 208 475 040 · 24/7", icon: "📞" },
                ].map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 group transition-colors">
                    <span className="text-lg w-8 text-center shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-heading font-semibold text-slate-800 group-hover:text-sky-700 leading-none">{item.label}</p>
                      <p className="text-[11px] font-body text-slate-400 mt-0.5">{item.sub}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-sky-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* ── Bottom trust bar ── */}
          <div className="border-t border-slate-100 px-4 py-3 flex items-center justify-center gap-6 bg-white">
            {["4,9 ★ Google", "Seit 2017", "24/7"].map(t => (
              <span key={t} className="text-slate-400 text-[11px] font-heading">{t}</span>
            ))}
          </div>
        </div>
      )}
      <style>{`
        @keyframes slideInMobile {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default Header;
