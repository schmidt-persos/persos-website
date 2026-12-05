import { useState, useEffect } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

const BlogTableOfContents = () => {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const els = Array.from(document.querySelectorAll("#article-content .blog-prose h2, #article-content .blog-prose h3"));
    const extracted: Heading[] = els.map((el, i) => {
      if (!el.id) el.id = `section-${i}`;
      return { id: el.id, text: el.textContent || "", level: el.tagName === "H2" ? 2 : 3 };
    });
    setHeadings(extracted);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (headings.length < 2) return null;

  return (
    <div className="persos-gradient-border">
      <div className="persos-gradient-border-overlay" />
      <div className="persos-gradient-border-inner !p-5">
        <p className="text-[11px] font-heading font-bold uppercase tracking-[0.12em] text-slate-500 mb-4">
          Inhalt
        </p>
        <nav className="space-y-1">
          {headings.map((h) => (
            <a
              key={h.id}
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`block text-[13px] leading-snug transition-all duration-200 py-1 rounded-lg px-2 ${
                h.level === 3 ? "ml-3" : ""
              } ${
                activeId === h.id
                  ? "font-heading font-bold text-sky-600 bg-sky-50"
                  : "text-slate-500 hover:text-sky-600 hover:bg-slate-50 font-heading font-medium"
              }`}
            >
              {h.level === 3 && <span className="text-slate-300 mr-1">↳</span>}
              {h.text}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default BlogTableOfContents;
