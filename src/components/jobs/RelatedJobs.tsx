import { jobsData, jobCategories } from "@/data/jobsData";
import { KiHinweis } from "@/components/shared/ImageVariants";
import { brauchtKiHinweis } from "@/data/bildherkunft";
import { jobHeroImages } from "@/data/jobImages";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import { MitSternen } from "@/components/shared/PayDisclaimerProvider";

interface RelatedJobsProps {
  currentSlug: string;
  categorySlug: string;
  category: string;
}

const RelatedJobs = ({ currentSlug, categorySlug, category }: RelatedJobsProps) => {
  const related = jobsData
    .filter((j) => j.categorySlug === categorySlug && j.slug !== currentSlug)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-slate-50/50">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <SectionLabel>Ähnliche Stellen</SectionLabel>
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-slate-900 mb-10">
            Weitere Jobs in {category}
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((job, i) => {
            // Fallback auf Unsplash entfallen: alle 33 Slugs haben ein lokales Bild.
            const img = jobHeroImages[job.slug];
            const imgSrc = typeof img === "string" ? img : (img as any)?.src;
            return (
              <AnimatedSection key={job.slug} delay={i * 80}>
                {/* Ganze Karte klickbar ueber den Titel-Link (::after); das Sternchen im Untertitel liegt darueber und oeffnet
                    das Hinweis-Fenster — nie ein Knopf im Link (Owner 19.10.2026, Muster /links). */}
                <div className="relative block persos-card overflow-hidden group h-full">
                  <div className="relative h-[180px] overflow-hidden">
                    <img
                      src={imgSrc}
                      alt={job.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    {brauchtKiHinweis(imgSrc) && <KiHinweis />}
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-heading font-semibold uppercase tracking-widest text-sky-500 mb-1">
                      {job.category}
                    </p>
                    <h3 className="font-heading font-bold text-[16px] text-slate-900 mb-2 leading-snug">
                      <a href={`/jobs/${job.slug}/`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                        {job.title}
                      </a>
                    </h3>
                    <p className="text-[13px] text-slate-500 line-clamp-2 leading-relaxed">
                      <MitSternen text={job.heroTagline ?? ""} />
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RelatedJobs;
