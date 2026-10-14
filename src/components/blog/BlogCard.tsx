import { ArrowRight, Clock } from "lucide-react";

interface BlogCardProps {
  slug: string;
  title: string;
  description: string;
  category: string;
  pubDate: string;
  readingTime?: string;
  heroImage?: string;
  featured?: boolean;
}

const BlogCard = ({ slug, title, description, category, pubDate, readingTime, heroImage, featured }: BlogCardProps) => {
  const date = new Date(pubDate).toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });

  if (featured) {
    return (
      <a href={`/blog/${slug}/`} className="group block">
        <div className="persos-gradient-border transition-all duration-300 group-hover:scale-[1.01]">
          <div className="persos-gradient-border-overlay group-hover:opacity-0 transition-opacity duration-300" />
          <div className="persos-gradient-border-inner !p-0 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-64 md:h-full min-h-[280px] overflow-hidden">
                {heroImage ? (
                  <img src={heroImage} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full" style={{ background: "var(--gradient-brand)" }} />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/10" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-heading font-bold uppercase tracking-widest bg-white/90 text-sky-700 shadow-sm">
                    {category}
                  </span>
                </div>
              </div>
              {/* Content */}
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 text-[12px] text-slate-500">
                  <span>{date}</span>
                  {readingTime && (
                    <>
                      <span>·</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{readingTime}</span>
                    </>
                  )}
                </div>
                <h2 className="font-heading font-extrabold text-[24px] md:text-[28px] tracking-[-0.02em] text-slate-900 mb-3 leading-tight group-hover:text-sky-600 transition-colors">
                  {title}
                </h2>
                <p className="text-[15px] text-slate-500 leading-relaxed mb-6 line-clamp-3">{description}</p>
                <div className="flex items-center gap-2 font-heading font-bold text-[14px] text-sky-700">
                  Artikel lesen <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a href={`/blog/${slug}/`} className="group block h-full">
      <div className="persos-gradient-border h-full transition-all duration-300 group-hover:scale-[1.02]">
        <div className="persos-gradient-border-overlay group-hover:opacity-0 transition-opacity duration-300" />
        <div className="persos-gradient-border-inner !p-0 overflow-hidden flex flex-col h-full">
          {/* Image */}
          <div className="relative h-48 overflow-hidden shrink-0">
            {heroImage ? (
              <img src={heroImage} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            ) : (
              <div className="w-full h-full" style={{ background: "var(--gradient-brand)" }} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-heading font-bold uppercase tracking-widest bg-white/90 text-sky-700 shadow-sm">
                {category}
              </span>
            </div>
          </div>
          {/* Content */}
          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-3">
              <span>{date}</span>
              {readingTime && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{readingTime}</span>
                </>
              )}
            </div>
            <h2 className="font-heading font-bold text-[18px] tracking-[-0.01em] text-slate-900 mb-2 leading-snug flex-1 group-hover:text-sky-600 transition-colors line-clamp-3">
              {title}
            </h2>
            <p className="text-[13px] text-slate-500 leading-relaxed mb-4 line-clamp-2">{description}</p>
            <div className="flex items-center gap-1.5 font-heading font-bold text-[13px] text-sky-700 mt-auto">
              Lesen <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

export default BlogCard;
