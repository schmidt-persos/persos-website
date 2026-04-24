import { imgSrc } from "@/lib/imageHelper";
import { useEffect, useState, useCallback } from "react";


import { ArrowRight, MapPin, Clock, Mail, Phone, Linkedin } from "lucide-react";
import benjaminImg from "@/assets/team/benjamin-haas.webp";
import maikeImg from "@/assets/team/maike.webp";
import bjoernImg from "@/assets/team/bjoern.webp";
import jacquelineImg from "@/assets/team/jacqueline.webp";
import marinaImg from "@/assets/team/marina.webp";
import angelinaImg from "@/assets/team/angelina.webp";
import dariusImg from "@/assets/team/darius.webp";
import laraImg from "@/assets/team/lara.webp";
import personaldispositionImg from "@/assets/jobs/personaldisposition-office.webp";
import personalmanagementImg from "@/assets/jobs/personalmanagement-vertrag.webp";

import GradientText from "@/components/ui/GradientText";
import GradientButton from "@/components/ui/GradientButton";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedSection from "@/components/ui/AnimatedSection";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import StickyCardStack from "@/components/ui/StickyCardStack";
import { CheckmarkIcon, HeartHandsIcon, HandshakeStarIcon, DiamondCheckIcon } from "@/components/icons/UtilityIcons";

interface TeamMember {
  name: string;
  role: string;
  image: string | { src: string };
  featured?: boolean;
  email?: string;
  phone?: string;
  linkedin?: string;
  imagePosition?: string;
}

const TeamCard = ({ member, delay }: { member: TeamMember; delay: number }) => (
  <AnimatedSection delay={delay}>
    <div className="group bg-slate-900/90 border border-white/10 rounded-[20px] overflow-hidden hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300">
      <div className="relative h-[220px] md:h-[280px] overflow-hidden">
        <img
          src={imgSrc(member.image as any)}
          alt={member.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          style={{ objectPosition: member.imagePosition || "top" }}
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/90 to-transparent" />
        {member.featured && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold bg-gradient-to-r from-sky-400 to-blue-500 text-white px-2.5 py-1 rounded-full">
            Inhaber &amp; GF
          </span>
        )}
      </div>
      <div className="p-4 min-h-[90px]">
        <p className="font-heading font-bold text-[15px] text-white">{member.name}</p>
        <p className="text-[12px] text-white/50 mt-0.5">{member.role}</p>
        {(member.email || member.phone || member.linkedin) && (
          <div className="flex items-center gap-2.5 mt-3">
            {member.email && (
              <a href={`mailto:${member.email}`} aria-label={`E-Mail an ${member.name}`} className="text-white/50 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            )}
            {member.phone && (
              <a href={`tel:${member.phone}`} aria-label={`${member.name} anrufen`} className="text-white/50 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
              </a>
            )}
            {member.linkedin && (
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn von ${member.name}`} className="text-white/50 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  </AnimatedSection>
);

const heroImages = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=1920&q=80&auto=format&fit=crop",
];

const values = [
  {
    Icon: HeartHandsIcon,
    title: "Menschlich",
    body: "Wir sehen in jedem Bewerber und jeder Einrichtung einen Menschen, nicht eine Nummer. Pflege ist mehr als ein Job – sie ist Berufung.",
  },
  {
    Icon: HandshakeStarIcon,
    title: "Partnerschaftlich",
    body: "Langfristige Beziehungen statt Einmal-Deals. Wir investieren in Vertrauen – mit Fachkräften und Einrichtungen gleichermaßen.",
  },
  {
    Icon: DiamondCheckIcon,
    title: "Exzellent",
    body: "Höchste Standards bei der Auswahl unserer Fachkräfte, transparente Konditionen und ein Service, der keine Wünsche offen lässt.",
  },
];

const teamMembers: TeamMember[] = [
  { name: "Benjamin Haas", role: "Inhaber / Geschäftsführung", image: benjaminImg, featured: true, email: "haas@persos-personal.de", phone: "+4930208475040", linkedin: "https://www.linkedin.com/in/benjamin-haas-persos/" },
  { name: "Björn", role: "Niederlassungsleitung", image: bjoernImg, email: "bjoern@persos-personal.de", phone: "+4930208475040" },
  { name: "Jacqueline", role: "Buchhaltung / Lohnbuchhaltung", image: jacquelineImg },
  { name: "Marina", role: "Personaldisposition / Buchhaltung", image: marinaImg, imagePosition: "center 25%" },
  { name: "Angelina", role: "Disposition / Personalmanagement", image: angelinaImg, imagePosition: "top" },
  { name: "Darius", role: "Sachbearbeitung", image: dariusImg, imagePosition: "top" },
  { name: "Lara", role: "Recruiting / Personalbeschaffung", image: laraImg, email: "lara@persos-personal.de", phone: "+4930208475040", imagePosition: "center 20%" },
  { name: "Maike Neimann", role: "Junior Personalmanagerin", image: maikeImg, imagePosition: "center 20%" },
];

const openPositions = [
  { title: "Personaldisposition", image: personaldispositionImg, description: "Du koordinierst gerne und behältst den Überblick? Perfekt." },
  { title: "Personalmanagement", image: personalmanagementImg, description: "Du willst im Personalwesen mitgestalten? Werde Teil unseres Teams." },
];

const OpenPositionCard = ({ position, delay }: { position: typeof openPositions[number]; delay: number }) => (
  <AnimatedSection delay={delay}>
    <a href="/kontakt" className="block h-full">
      <div className="group bg-slate-900/90 border border-white/10 rounded-[20px] overflow-hidden hover:-translate-y-1 hover:border-sky-400/30 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300 h-full flex flex-col">
        <div className="relative h-[220px] md:h-[280px] overflow-hidden">
          <img
            src={imgSrc(position.image as any)}
            alt={position.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/90 to-transparent" />
        </div>
        <div className="p-4 min-h-[90px] flex flex-col justify-between flex-1">
          <div>
            <p className="font-heading font-bold text-[15px] text-white">{position.title}</p>
            <p className="text-[12px] text-white/50 mt-0.5 leading-relaxed">{position.description}</p>
          </div>
          <p className="text-[13px] font-semibold text-sky-400 mt-3 group-hover:text-sky-300 transition-colors flex items-center gap-1">
            Jetzt bewerben <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </p>
        </div>
      </div>
    </a>
  </AnimatedSection>
);

const usps = [
  "100% spezialisiert auf Pflege & Medizin",
  "Persönlicher Kontakt statt Callcenter",
  "24/7 erreichbar – auch am Wochenende",
  "Gegründet und verwurzelt in Berlin",
];

const stats = [
  { end: 120, suffix: "k+", label: "Besetzte Schichten" },
  { end: 100, suffix: "+", label: "Partner-Einrichtungen" },
  { end: 48, prefix: "<", suffix: "h", label: "Besetzungszeit" },
  { end: 24, suffix: "/7", label: "Erreichbarkeit" },
];

const UeberUns = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  }, []);
useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <main>
      {/* Hero Slideshow */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={img}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === currentSlide ? 1 : 0 }}
          >
            <img
              src={imgSrc(img as any)}
              alt="" role="presentation"
              className="w-full h-full object-cover"
              style={{ transform: i === currentSlide ? "scale(1.05)" : "scale(1)", transition: "transform 6s ease-out" }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/65 to-slate-900/45" />
        

        <div className="relative z-10 container mx-auto px-4 py-32">
          <div className="max-w-2xl">
            <SectionLabel className="mb-4">
              <span className="text-white/80">ÜBER PERSOS</span>
            </SectionLabel>
            <h1 className="font-heading font-extrabold text-[40px] md:text-[56px] lg:text-[64px] leading-[1.1] text-white mb-5">
              Wir sind <GradientText>Persos</GradientText>
            </h1>
            <p className="font-heading font-medium text-xl md:text-[22px] text-white/90 mb-4">
              Menschen verbinden. Pflege stärken. Seit Tag 1 in Berlin.
            </p>
            <p className="text-[17px] text-white/70 max-w-[540px] leading-relaxed">
              Wir haben Persos gegründet, weil wir gesehen haben, wie Pflegekräfte behandelt werden – und fanden: Das geht besser.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden shadow-sky">
                <img
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop"
                  alt="Pflege-Team im Einsatz"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={150}>
              <SectionLabel>UNSERE MISSION</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3 mb-4">
                Unsere <GradientText>Mission</GradientText>
              </h2>
              <p className="text-[17px] text-slate-600 leading-relaxed mb-6">
                Persos Personal wurde gegründet, weil wir erlebt haben, wie Pflegekräfte behandelt werden – unterbezahlt, überlastet, ohne Wertschätzung. Wir fanden: Das geht besser. Heute haben wir über 120.000 Schichten in den besten Einrichtungen Berlins besetzt. Persönlich. Zuverlässig. Mit Herz.
              </p>
              <div className="space-y-3">
                {usps.map((usp) => (
                  <div key={usp} className="flex items-center gap-3">
                    <CheckmarkIcon className="text-sky-500 shrink-0" />
                    <span className="text-[15px] text-slate-700 font-medium">{usp}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-12">
              <SectionLabel className="justify-center">UNSERE WERTE</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3">
                Wofür wir <GradientText>stehen</GradientText>
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((val, i) => (
              <AnimatedSection key={val.title} delay={i * 100}>
                <div className="persos-gradient-border group hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="persos-gradient-border-overlay" />
                  <div className="persos-gradient-border-inner p-7 text-center h-full">
                    <div className="icon-pill-md mx-auto mb-4">
                      <val.Icon size={40} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">{val.title}</h3>
                    <p className="text-[15px] text-slate-500 leading-relaxed">{val.body}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-gradient-brand relative overflow-x-clip">
        {/* Radial glow for depth */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-12">
              <SectionLabel className="justify-center">
                <span className="text-white/85">DAS TEAM</span>
              </SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mt-3">
                Die Menschen hinter <span className="font-extrabold">Persos</span>
              </h2>
              <p className="text-white/50 mt-3 max-w-lg mx-auto text-[15px]">
                Erfahrene Personalexperten, die die Pflegebranche aus eigener Erfahrung kennen – und immer ein offenes Ohr haben.
              </p>
            </div>
          </AnimatedSection>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {teamMembers.map((member, i) => (
              <TeamCard key={member.name} member={member} delay={i * 80} />
            ))}
          </div>

          {/* Mobile: Sticky Overlapping Stack */}
          <div className="md:hidden">
            <StickyCardStack stickyTop={72} stickyIncrement={12} variant="dark">
              {teamMembers.map((member) => (
                <TeamCard key={member.name} member={member} delay={0} />
              ))}
            </StickyCardStack>
          </div>

          {/* Open Positions */}
          <AnimatedSection delay={200}>
            <p className="text-center text-white/60 font-heading font-semibold text-sm tracking-widest uppercase mt-14 mb-6">
              Werde Teil unseres Teams
            </p>
          </AnimatedSection>

          {/* Desktop */}
          <div className="hidden md:grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {openPositions.map((pos, i) => (
              <OpenPositionCard key={pos.title} position={pos} delay={i * 80} />
            ))}
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <StickyCardStack stickyTop={72} stickyIncrement={12} variant="dark">
              {openPositions.map((pos) => (
                <OpenPositionCard key={pos.title} position={pos} delay={0} />
              ))}
            </StickyCardStack>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <AnimatedSection>
              <SectionLabel>UNSER STANDORT</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3 mb-6">
                Berlin-<GradientText>Wilmersdorf</GradientText>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-slate-900">Joachimsthaler Str. 17</p>
                    <p className="text-[15px] text-slate-500">10719 Berlin</p>
                    <p className="text-sm text-slate-400 mt-1">Im Herzen von Berlin-Wilmersdorf, direkt am Kurfürstendamm.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-heading font-semibold text-slate-900">Öffnungszeiten</p>
                    <p className="text-[15px] text-slate-500">Mo – Fr: 09:00 – 17:00 Uhr</p>
                    <p className="text-sm text-slate-400">Rufbereitschaft 24/7</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={150}>
              <div className="rounded-2xl overflow-hidden shadow-sky">
                <img
                  src="https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800&q=80&auto=format&fit=crop"
                  alt="Berlin Wilmersdorf"
                  className="w-full h-[350px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-sky-900 relative overflow-hidden">
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 100}>
                <AnimatedCounter end={stat.end} suffix={stat.suffix} prefix={stat.prefix} />
                <p className="text-white/50 text-sm mt-2 font-medium">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center max-w-xl mx-auto">
              <h2 className="font-heading font-bold text-3xl text-slate-900 mb-6">
                Bereit für den nächsten Schritt?
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/pflegekraefte#bewerbung">
                  <GradientButton variant="accent">
                    Teil unseres Teams werden
                    <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </a>
                <a href="/einrichtungen#anfrage">
                  <GradientButton variant="primary">
                    Personal anfragen
                    <ArrowRight className="w-4 h-4" />
                  </GradientButton>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default UeberUns;
