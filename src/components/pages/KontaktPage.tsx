
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight } from "lucide-react";
import { toast } from "sonner";

import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { trackEvent } from "@/lib/analytics";
import { useTrackingParams } from "@/hooks/useTrackingParams";

const kontaktSchema = z.object({
  vorname: z.string().trim().min(1, "Vorname ist erforderlich").max(50),
  nachname: z.string().trim().min(1, "Nachname ist erforderlich").max(50),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  telefon: z.string().trim().max(30).optional(),
  betreff: z.string().min(1, "Bitte Betreff wählen"),
  nachricht: z.string().trim().min(1, "Nachricht ist erforderlich").max(2000),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz akzeptieren" }) }),
});

type KontaktFormData = z.infer<typeof kontaktSchema>;

const contactCards = [
  {
    icon: Phone,
    title: "24/7 Hotline",
    body: "Sofort mit einem Ansprechpartner sprechen – auch nachts und am Wochenende.",
    cta: "+49 30 208475040",
    href: "tel:+4930208475040",
  },
  {
    icon: Mail,
    title: "E-Mail",
    body: "Schreiben Sie uns – wir antworten innerhalb von 24 Stunden.",
    cta: "E-Mail senden",
    href: "mailto:persos@persos-personal.de",
  },
  {
    icon: MapPin,
    title: "Unser Büro",
    body: "Joachimsthaler Str. 17, 10719 Berlin",
    sub: "Mo–Fr: 09:00 – 17:00 Uhr",
    cta: "Route planen",
    href: "https://maps.google.com/?q=Joachimsthaler+Str+17+10719+Berlin",
    external: true,
  },
];

const betreffOptionen = [
  "Allgemeine Anfrage",
  "Bewerbung als Fachkraft",
  "Personal anfragen (Einrichtung)",
  "Coaching & Weiterbildung",
  "Kooperation / Partnerschaft",
  "Sonstiges",
];

const Kontakt = () => {
const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<KontaktFormData>({
    resolver: zodResolver(kontaktSchema),
    defaultValues: { datenschutz: undefined as unknown as true },
  });

  const tracking = useTrackingParams();

  const onSubmit = (_data: KontaktFormData) => {
    trackEvent("form_submit", { source: "kontakt", ...tracking });
    toast.success("Ihre Nachricht wurde erfolgreich gesendet! Wir melden uns innerhalb von 24 Stunden.");
    reset();
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end justify-center pb-20 md:pb-24 bg-gradient-to-br from-slate-900 to-sky-900 overflow-hidden">
        
        {/* Decorative orbs */}
        <div className="absolute top-20 right-[15%] w-72 h-72 bg-sky-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-[10%] w-56 h-56 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-extrabold text-[40px] md:text-[56px] text-white leading-tight">
            Sprechen Sie <GradientText>mit uns</GradientText>
          </h1>
          <p className="text-white/60 text-lg mt-3 max-w-xl mx-auto">
            Ob Fachkraft oder Einrichtungsleiter – wir sind für Sie da. 24/7.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6 -mt-14 md:-mt-20 relative z-10">
          {contactCards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 100}>
              <div className="persos-gradient-border h-full">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner text-center flex flex-col items-center !p-7">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-50 to-sky-100 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-sky-500" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-[15px] text-slate-500 leading-relaxed mb-1">{card.body}</p>
                  {card.sub && <p className="text-sm text-slate-400 mb-3">{card.sub}</p>}
                  <div className="mt-auto pt-4">
                    <a
                      href={card.href}
                      {...(card.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <GradientButton variant="primary" className="text-sm h-10 px-5">
                        {card.cta}
                        <ArrowRight className="w-4 h-4" />
                      </GradientButton>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-10">
              <SectionLabel className="justify-center">SCHREIBEN SIE UNS</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3">
                Ihre <GradientText>Nachricht</GradientText>
              </h2>
              <p className="text-slate-500 mt-3 max-w-lg mx-auto">
                Füllen Sie das Formular aus – wir melden uns schnellstmöglich.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="max-w-2xl mx-auto">
              <div className="persos-gradient-border">
                <div className="persos-gradient-border-overlay !opacity-100" />
                <div className="persos-gradient-border-inner !p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="vorname">Vorname *</Label>
                      <Input id="vorname" {...register("vorname")} className="mt-1.5" />
                      {errors.vorname && <p className="text-sm text-red-500 mt-1">{errors.vorname.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="nachname">Nachname *</Label>
                      <Input id="nachname" {...register("nachname")} className="mt-1.5" />
                      {errors.nachname && <p className="text-sm text-red-500 mt-1">{errors.nachname.message}</p>}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <Label htmlFor="email">E-Mail *</Label>
                    <Input id="email" type="email" {...register("email")} className="mt-1.5" />
                    {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="telefon">Telefon (optional)</Label>
                    <Input id="telefon" {...register("telefon")} className="mt-1.5" />
                  </div>

                  {/* Subject */}
                  <div>
                    <Label>Betreff *</Label>
                    <Select onValueChange={(val) => setValue("betreff", val)}>
                      <SelectTrigger className="mt-1.5">
                        <SelectValue placeholder="Bitte wählen..." />
                      </SelectTrigger>
                      <SelectContent>
                        {betreffOptionen.map((opt) => (
                          <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.betreff && <p className="text-sm text-red-500 mt-1">{errors.betreff.message}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="nachricht">Nachricht *</Label>
                    <Textarea id="nachricht" rows={5} {...register("nachricht")} className="mt-1.5" />
                    {errors.nachricht && <p className="text-sm text-red-500 mt-1">{errors.nachricht.message}</p>}
                  </div>

                  {/* Privacy */}
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="datenschutz"
                      checked={watch("datenschutz") === true}
                      onCheckedChange={(checked) => setValue("datenschutz", checked === true ? true : undefined as unknown as true)}
                      className="mt-1"
                    />
                    <Label htmlFor="datenschutz" className="text-sm text-slate-500 leading-relaxed cursor-pointer">
                      Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                      <a href="/datenschutz" className="text-sky-500 hover:underline">Datenschutzerklärung</a>{" "}
                      zu. *
                    </Label>
                  </div>
                  {errors.datenschutz && <p className="text-sm text-red-500">{errors.datenschutz.message}</p>}

                  <GradientButton variant="accent" className="w-full" onClick={handleSubmit(onSubmit)}>
                    <Send className="w-4 h-4" />
                    Nachricht senden
                  </GradientButton>
                </form>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 md:py-24 bg-slate-50/50">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <div className="text-center mb-10">
              <SectionLabel className="justify-center">UNSER STANDORT</SectionLabel>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-slate-900 mt-3">
                Besuchen Sie uns in <GradientText>Berlin</GradientText>
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <AnimatedSection delay={100}>
              <div className="persos-gradient-border">
                <div className="persos-gradient-border-overlay !opacity-100" />
                <div className="persos-gradient-border-inner !p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-heading font-semibold text-slate-900 mb-1">Bürozeiten</p>
                      <p className="text-[15px] text-slate-500">Mo – Fr: 09:00 – 17:00 Uhr</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-heading font-semibold text-slate-900 mb-1">Rufbereitschaft 24/7</p>
                      <a href="tel:+4917642038893" className="text-[15px] text-sky-500 hover:underline">+49 176 42038893</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-heading font-semibold text-slate-900 mb-1">E-Mail-Adressen</p>
                      <div className="text-[15px] text-slate-500 space-y-0.5">
                        <p>persos@persos-personal.de</p>
                        <p>bewerbung@persos-personal.de</p>
                        <p>partner@persos-personal.de</p>
                        <p>karriere@persos-personal.de</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-heading font-semibold text-slate-900 mb-1">Adresse</p>
                      <p className="text-[15px] text-slate-500">Joachimsthaler Str. 17<br />10719 Berlin</p>
                      <p className="text-sm text-slate-400 mt-1">Im Herzen von Berlin-Charlottenburg</p>
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="rounded-2xl overflow-hidden border border-slate-200/50 shadow-sky h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.4!2d13.327!3d52.5045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a850fda3b7c5e7%3A0x0!2sJoachimsthaler+Str.+17%2C+10719+Berlin!5e0!3m2!1sde!2sde!4v1"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Persos Personal Berlin Standort"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-slate-900 to-sky-900 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4">
            Lieber direkt anrufen?
          </h2>
          <p className="text-white/60 mb-6">Wir sind 24/7 für Sie erreichbar.</p>
          <a href="tel:+4930208475040">
            <GradientButton variant="accent">
              <Phone className="w-5 h-5" />
              +49 30 208475040
            </GradientButton>
          </a>
        </div>
      </section>
    </main>
  );
};

export default Kontakt;
