import { useState, useEffect, useRef } from "react";
import logoPersos from "@/assets/persos-logo.webp";
import { Menu, X, Phone, ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { jobCategories } from "@/data/jobsData";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { navLinks, einrichtungsLeistungen, ueberLinks } from "./headerData";

const pflegeCategories = jobCategories.filter(
  (c) => !["administrative", "intern"].includes(c.slug)
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  // pathname ohne useLocation – liest window.location direkt
  const [pathname, setPathname] = useState("/");
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout>>();

  const heroRoutes = ["/", "/einrichtungen", "/ueber-uns", "/prop-ed-med"];
  const hasHero =
    heroRoutes.includes(pathname) ||
    pathname.startsWith("/jobs/") ||
    pathname.startsWith("/recruiting/");

  useEffect(() => {
    // Initialer Pfad
    setPathname(window.location.pathname);
    // Bei Browser-Navigation aktualisieren
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile-Menü bei Navigation schließen
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isTransparent = !scrolled && hasHero;

  const openDrop = (id: string) => {
    clearTimeout(dropdownTimeout.current);
    setOpenDropdown(id);
  };
  const closeDrop = () => {
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  const isActive = (link: (typeof navLinks)[0]) => {
    if (link.href === "/pflegekraefte")
      return pathname.startsWith("/pflegekraefte") || pathname.startsWith("/jobs/") || pathname.startsWith("/recruiting/");
    if (link.href === "/einrichtungen") return pathname.startsWith("/einrichtungen");
    if (link.href === "/ueber-uns") return pathname === "/ueber-uns" || pathname === "/prop-ed-med";
    return pathname === link.href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-[0_1px_12px_-4px_rgba(0,0,0,0.06)]"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img src={(logoPersos as any).src ?? logoPersos} alt="Persos Personal Logo" className="h-10 object-contain" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={link.hasDropdown ? () => openDrop(link.hasDropdown!) : undefined}
              onMouseLeave={link.hasDropdown ? closeDrop : undefined}
            >
              <a
                href={link.href}
                className={`relative px-3 py-2 text-[15px] font-medium transition-colors group inline-flex items-center gap-1 ${
                  isActive(link)
                    ? isTransparent ? "text-white" : "text-sky-600"
                    : isTransparent ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === link.hasDropdown ? "rotate-180" : ""}`} />
                )}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-sky-400 to-blue-500 transition-transform duration-300 origin-left ${
                    isActive(link) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>

              {/* Dropdown: Pflegekräfte */}
              {link.hasDropdown === "pflege" && openDropdown === "pflege" && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                  onMouseEnter={() => openDrop("pflege")}
                  onMouseLeave={closeDrop}
                >
                  <div
                    className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden w-[720px]"
                    style={{ animation: "dropdownIn 200ms cubic-bezier(0.16, 1, 0.3, 1) both" }}
                  >
                    <div className="p-6 max-h-[70vh] overflow-y-auto">
                      <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-4">
                        Jobs nach Qualifikation
                      </p>
                      <div className="grid grid-cols-3 gap-x-6">
                        <div className="space-y-4">
                          {pflegeCategories
                            .filter((c) => ["fachkraefte","fachkraefte-wb","hilfskraefte-ohne","hilfskraefte","mfa","sozialassistenz"].includes(c.slug))
                            .map((cat) => (
                              <div key={cat.slug}>
                                <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-1.5 block">{cat.name}</span>
                                {cat.jobs.map((job) => (
                                  <a key={`${cat.slug}-${job.shortTitle}`} href={`/jobs/${job.slug}`}
                                    className="block text-[13px] text-slate-600 transition-all duration-150 py-0.5 px-2 -mx-2 rounded-lg hover:bg-sky-50 hover:text-sky-600">
                                    {job.shortTitle}
                                  </a>
                                ))}
                              </div>
                            ))}
                        </div>
                        <div>
                          {pflegeCategories.filter((c) => c.slug === "fgkp").map((cat) => (
                            <div key={cat.slug}>
                              <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-1.5 block">{cat.name}</span>
                              {cat.jobs.map((job) => (
                                <a key={job.slug} href={`/jobs/${job.slug}`}
                                  className="block text-[13px] text-slate-600 transition-all duration-150 py-0.5 px-2 -mx-2 rounded-lg hover:bg-sky-50 hover:text-sky-600">
                                  {job.shortTitle}
                                </a>
                              ))}
                            </div>
                          ))}
                        </div>
                        <div className="space-y-4">
                          {pflegeCategories
                            .filter((c) => ["fachkraefte-erfahrung","gkkp-spezialisierung","rettungskraefte"].includes(c.slug))
                            .map((cat) => (
                              <div key={cat.slug}>
                                <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-1.5 block">{cat.name}</span>
                                {cat.jobs.map((job) => (
                                  <a key={`${cat.slug}-${job.shortTitle}`} href={`/jobs/${job.slug}`}
                                    className="block text-[13px] text-slate-600 transition-all duration-150 py-0.5 px-2 -mx-2 rounded-lg hover:bg-sky-50 hover:text-sky-600">
                                    {job.shortTitle}
                                  </a>
                                ))}
                              </div>
                            ))}
                        </div>
                      </div>
                      <div className="border-t border-slate-100 pt-3 mt-4">
                        <a href="/pflegekraefte#jobs" className="inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-sky-500 hover:text-sky-600 transition-colors">
                          Alle Jobs ansehen <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Dropdown: Einrichtungen */}
              {link.hasDropdown === "einrichtungen" && openDropdown === "einrichtungen" && (
                <div className="absolute top-full left-0 pt-2" onMouseEnter={() => openDrop("einrichtungen")} onMouseLeave={closeDrop}>
                  <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden w-[280px]"
                    style={{ animation: "dropdownIn 200ms cubic-bezier(0.16, 1, 0.3, 1) both" }}>
                    <div className="p-5">
                      <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">Unsere Leistungen</p>
                      {einrichtungsLeistungen.map((item) => (
                        <a key={item.label} href={(item as any).href ?? `/einrichtungen${(item as any).anchor}`}
                          className="block text-[13px] text-slate-600 transition-all duration-150 py-1 px-2 -mx-2 rounded-lg hover:bg-sky-50 hover:text-sky-600">
                          {item.label}
                        </a>
                      ))}
                      <div className="border-t border-slate-100 pt-3 mt-2">
                        <a href="/einrichtungen#anfrage" className="inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-orange-500 hover:text-orange-600 transition-colors">
                          Personal anfragen <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Dropdown: Über uns */}
              {link.hasDropdown === "ueber" && openDropdown === "ueber" && (
                <div className="absolute top-full left-0 pt-2" onMouseEnter={() => openDrop("ueber")} onMouseLeave={closeDrop}>
                  <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden w-[280px]"
                    style={{ animation: "dropdownIn 200ms cubic-bezier(0.16, 1, 0.3, 1) both" }}>
                    <div className="p-5">
                      <p className="text-[10px] font-heading font-bold uppercase tracking-[0.12em] text-slate-400 mb-3">Über uns</p>
                      {ueberLinks.map((item) => (
                        <a key={item.href} href={item.href}
                          className="block text-[13px] text-slate-600 transition-all duration-150 py-1 px-2 -mx-2 rounded-lg hover:bg-sky-50 hover:text-sky-600">
                          {item.label}
                        </a>
                      ))}
                      <div className="border-t border-slate-100 pt-3 mt-2">
                        <a href="/kontakt" className="inline-flex items-center gap-1.5 text-[13px] font-heading font-semibold text-sky-500 hover:text-sky-600 transition-colors">
                          Kontakt aufnehmen <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:+4930208475040"
            className={`flex items-center gap-1.5 text-sm font-medium ${isTransparent ? "text-white/80" : "text-slate-600"}`}>
            <Phone className="w-4 h-4" />
            +49 30 208475040
          </a>
          <a href="/pflegekraefte#bewerbung"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-xl px-5 h-10 text-sm font-heading font-semibold transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(249,115,22,0.4)]">
            Jetzt bewerben <ArrowRight className="w-4 h-4" />
          </a>
          <a href="https://wa.me/4930208475040" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl px-5 h-10 text-sm font-heading font-semibold transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(34,197,94,0.4)]">
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden p-2 ${isTransparent ? "text-white" : "text-slate-800"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü öffnen"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0 overflow-y-auto bg-white border-l border-slate-200">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <a href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
              <img src={(logoPersos as any).src ?? logoPersos} alt="Persos" className="w-9 h-9 object-contain" />
            </a>
          </div>

          <nav className="px-5 py-4 flex flex-col gap-1">
            <Accordion type="multiple" className="w-full">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <AccordionItem key={link.href} value={link.href} className="border-0">
                    <div className="flex items-center">
                      <a href={link.href} onClick={() => setMobileOpen(false)}
                        className={`flex-1 py-3 px-3 text-[16px] font-heading font-semibold transition-colors rounded-xl ${isActive(link) ? "text-sky-600" : "text-slate-800"}`}>
                        {link.label}
                      </a>
                      <AccordionTrigger className="py-3 px-3 hover:no-underline [&>svg]:w-5 [&>svg]:h-5 [&>svg]:text-slate-400" />
                    </div>
                    <AccordionContent className="pb-3 pt-0">
                      {link.hasDropdown === "pflege" && (
                        <div className="pl-3 flex flex-col gap-3">
                          {pflegeCategories.map((cat) => (
                            <div key={cat.slug}>
                              <p className="text-[11px] font-heading font-bold uppercase tracking-widest text-slate-400 mb-1">{cat.name}</p>
                              {cat.jobs.map((job) => (
                                <a key={job.slug} href={`/jobs/${job.slug}`} onClick={() => setMobileOpen(false)}
                                  className="block text-[14px] text-slate-600 py-1.5 px-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-colors">
                                  {job.shortTitle}
                                </a>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                      {link.hasDropdown === "einrichtungen" && (
                        <div className="pl-3 flex flex-col gap-1">
                          {einrichtungsLeistungen.map((item) => (
                            <a key={item.label} href={(item as any).href ?? `/einrichtungen${(item as any).anchor}`} onClick={() => setMobileOpen(false)}
                              className="block text-[14px] text-slate-600 py-1.5 px-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-colors">
                              {item.label}
                            </a>
                          ))}
                          <a href="/einrichtungen#anfrage" onClick={() => setMobileOpen(false)}
                            className="inline-flex items-center gap-1.5 mt-1 text-[14px] font-heading font-semibold text-orange-500 px-2">
                            Personal anfragen <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                      {link.hasDropdown === "ueber" && (
                        <div className="pl-3 flex flex-col gap-1">
                          {ueberLinks.map((item) => (
                            <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                              className="block text-[14px] text-slate-600 py-1.5 px-2 rounded-lg hover:bg-sky-50 hover:text-sky-600 transition-colors">
                              {item.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                ) : (
                  <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                    className={`block py-3 px-3 text-[16px] font-heading font-semibold rounded-xl transition-colors ${pathname === link.href ? "text-sky-600 bg-sky-50" : "text-slate-800 hover:bg-slate-50"}`}>
                    {link.label}
                  </a>
                )
              )}
            </Accordion>
          </nav>

          <div className="px-5 pb-6 mt-auto pt-4 border-t border-slate-100 flex flex-col gap-3">
            <a href="tel:+4930208475040" className="flex items-center gap-2 px-3 py-2.5 text-slate-700 font-medium text-[15px]">
              <Phone className="w-5 h-5 text-sky-500" /> +49 30 208475040
            </a>
            <a href="/pflegekraefte#bewerbung" onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-xl h-12 font-heading font-semibold text-[15px]">
              Jetzt bewerben <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://wa.me/4930208475040" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl h-12 font-heading font-semibold text-[15px]">
              <MessageCircle className="w-4 h-4" /> Per WhatsApp bewerben
            </a>
          </div>
        </SheetContent>
      </Sheet>

      <style>{`
        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  );
};

export default Header;
