import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Phone, Mail, MapPin, Clock, MessageCircle, Send, Check } from "lucide-react";
import { imgSrc } from "@/lib/imageHelper";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import bjoernImg from "@/assets/team/bjoern.webp";
import laraImg from "@/assets/team/lara.webp";
import GradientText from "@/components/ui/GradientText";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GradientButton from "@/components/ui/GradientButton";
import GlassCard from "@/components/ui/GlassCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trackEvent } from "@/lib/analytics";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { HoneypotField, isBot } from "@/components/shared/HoneypotField";
import {
  Hotline247Icon, FastResponseIcon, AlwaysAvailableIcon,
  QualifiedShieldIcon, RegionalExpertIcon, PartnershipIcon,
} from "@/components/kliniken/KlinikenTrustIcons";

/* ── Custom Kontakt-Icons ── */
const WhatsAppIcon = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="wa-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <circle cx="20" cy="20" r="16" fill="url(#wa-sky)" fillOpacity="0.1" stroke="url(#wa-sky)" strokeWidth="2" />
    <path d="M20 8c-6.6 0-12 5.4-12 12 0 2.1.6 4.1 1.6 5.8L8 32l6.4-1.6c1.7.9 3.6 1.4 5.6 1.4 6.6 0 12-5.4 12-12S26.6 8 20 8z" fill="url(#wa-sky)" fillOpacity="0.15" stroke="url(#wa-sky)" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M16 16.5c.3-.7.6-.7.9-.7.2 0 .4 0 .6.1.2 0 .4.1.5.6.2.5.7 1.7.7 1.8.1.2.1.3 0 .5-.1.1-.2.3-.3.4-.1.1-.3.3-.4.4-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.3.1.5-.1.1-.2.5-.6.7-.8.2-.2.3-.2.6-.1l1.7.8c.2.1.3.1.4.2.1.1.1.5-.1 1-.2.5-.9 1-1.4 1-1.2.1-2.4-.4-4.4-2.2-2-1.8-2.4-3-2.3-4.1z" fill="url(#wa-sky)" opacity="0.85"/>
  </svg>
);

const MailIcon = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="mail-og" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(27,96%,61%)" />
        <stop offset="100%" stopColor="hsl(25,95%,53%)" />
      </linearGradient>
    </defs>
    <rect x="4" y="10" width="32" height="22" rx="4" stroke="url(#mail-og)" strokeWidth="2" fill="url(#mail-og)" fillOpacity="0.08"/>
    <path d="M4 14l16 10 16-10" stroke="url(#mail-og)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="32" cy="9" r="1.2" fill="url(#mail-og)" opacity="0.4"/>
    <line x1="6" y1="7" x2="8" y2="9" stroke="url(#mail-og)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35"/>
  </svg>
);

const LocationIcon = ({ size = 36 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="loc-sky" x1="0" y1="40" x2="40" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="hsl(213,72%,39%)" />
        <stop offset="100%" stopColor="hsl(215,70%,45%)" />
      </linearGradient>
    </defs>
    <path d="M20 4C14 4 9 9 9 15c0 9 11 21 11 21s11-12 11-21c0-6-5-11-11-11z" stroke="url(#loc-sky)" strokeWidth="2" fill="url(#loc-sky)" fillOpacity="0.12"/>
    <circle cx="20" cy="15" r="4" fill="url(#loc-sky)" opacity="0.7"/>
    <circle cx="32" cy="8" r="1.2" fill="url(#loc-sky)" opacity="0.4"/>
    <line x1="7" y1="6" x2="9" y2="8" stroke="url(#loc-sky)" strokeWidth="1.2" strokeLinecap="round" opacity="0.35"/>
  </svg>
);

/* ── Schemas ── */
const baseSchema = {
  vorname: z.string().trim().min(1, "Vorname erforderlich").max(50),
  nachname: z.string().trim().min(1, "Nachname erforderlich").max(50),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30),
  nachricht: z.string().trim().min(1, "Bitte beschreibe dein Anliegen").max(2000),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz akzeptieren" }) }),
};

const fachkraftSchema = z.object({
  ...baseSchema,
  berufsgruppe: z.string().min(1, "Berufsgruppe wählen"),
});

const einrichtungSchema = z.object({
  ...baseSchema,
  einrichtung: z.string().trim().min(1, "Einrichtungsname erforderlich"),
  service: z.string().min(1, "Bitte Service wählen"),
});

type FachkraftData = z.infer<typeof fachkraftSchema>;
type EinrichtungData = z.infer<typeof einrichtungSchema>;

/* ── Track selector ── */
const TrackSelector = ({ onSelect }: { onSelect: (t: "fachkraft" | "einrichtung") => void }) => (
  <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
    {[
      {
        track: "fachkraft" as const,
        label: "Ich bin Pflegefachkraft",
        sub: "Bewerbung, Jobfragen, Gehaltsangebot",
        Icon: QualifiedShieldIcon,
        gradient: "from-sky-500 to-blue-600",
        bg: "bg-sky-50",
      },
      {
        track: "einrichtung" as const,
        label: "Ich vertrete eine Einrichtung",
        sub: "Personalanfrage, Vermittlung, Coaching",
        Icon: PartnershipIcon,
        gradient: "from-orange-400 to-orange-500",
        bg: "bg-orange-50",
      },
    ].map((t) => (
      <button
        key={t.track}
        onClick={() => onSelect(t.track)}
        className="group w-full text-left"
      >
        <div className="persos-gradient-border h-full transition-all duration-300 group-hover:scale-[1.02]">
          <div className="persos-gradient-border-overlay group-hover:opacity-0 transition-opacity duration-300" />
          <div className="persos-gradient-border-inner flex items-start gap-4 !p-6">
            <div className={`w-14 h-14 rounded-2xl ${t.bg} flex items-center justify-center shrink-0`}>
              <t.Icon size={32} />
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-bold text-[18px] text-slate-900 mb-1 group-hover:text-sky-600 transition-colors">{t.label}</h3>
              <p className="text-[13px] text-slate-500">{t.sub}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-sky-500 group-hover:translate-x-1 transition-all duration-200 shrink-0 mt-1" />
          </div>
        </div>
      </button>
    ))}
  </div>
);

/* ── Fachkraft Form ── */
const FachkraftForm = ({ onBack }: { onBack: () => void }) => {
  const tracking = useTrackingParams();
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FachkraftData>({
    resolver: zodResolver(fachkraftSchema),
  });

  const onSubmit = async (data: FachkraftData) => {
    trackEvent("form_submit", { source: "kontakt_fachkraft", ...tracking });
    let gesendet = true;
    try {
      const res = await fetch("https://api.hsforms.com/submissions/v3/integration/submit/26928242/d071da07-8431-47a8-a70a-176478604cd4", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname", value: data.vorname },
            { name: "lastname",  value: data.nachname },
            { name: "email",     value: data.email },
            { name: "phone",     value: data.telefon },
            { name: "berufsgruppe",  value: data.berufsgruppe || "" },
            { name: "message",   value: berufsgruppeNote(data.berufsgruppe, data.nachricht) },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("kontakt"); return; }
    pushFormSubmitSuccess({ form_id: "kontakt_pflegekraft" });
    window.location.href = "/bewerbung_gesendet";
  };

  if (submitted) return <SuccessState name={watch("vorname")} onReset={() => { reset(); setSubmitted(false); onBack(); }} />;

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-[13px] text-slate-400 hover:text-sky-500 transition-colors mb-6 font-heading font-semibold">
        ← Zurück zur Auswahl
      </button>
      <div className="persos-gradient-border">
        <div className="persos-gradient-border-overlay" />
        <div className="persos-gradient-border-inner !p-8">
          <div className="flex items-center gap-4 mb-7 pb-6 border-b border-slate-100">
            <img src={imgSrc(laraImg)} alt="Lara" className="w-14 h-14 rounded-2xl object-cover border-2 border-sky-100 shadow" />
            <div>
              <p className="font-heading font-bold text-[17px] text-slate-900">Schreib Lara direkt</p>
              <p className="text-[13px] text-slate-500">Deine Ansprechpartnerin für Karrierefragen</p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[11px] font-heading font-semibold text-green-600">Antwortet heute noch</span>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fk-vorname" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Vorname *</Label>
                <Input id="fk-vorname" {...register("vorname")} placeholder="Dein Vorname" />
                {errors.vorname && <p className="text-xs text-red-500 mt-1">{errors.vorname.message}</p>}
              </div>
              <div>
                <Label htmlFor="fk-nachname" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Nachname *</Label>
                <Input id="fk-nachname" {...register("nachname")} placeholder="Dein Nachname" />
                {errors.nachname && <p className="text-xs text-red-500 mt-1">{errors.nachname.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fk-email" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">E-Mail *</Label>
                <Input id="fk-email" {...register("email")} type="email" placeholder="deine@email.de" />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <Label htmlFor="fk-telefon" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Telefon</Label>
                <Input id="fk-telefon" {...register("telefon")} type="tel" placeholder="+49 ..." />
              </div>
            </div>
            <div>
              <Label className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Berufsgruppe *</Label>
              <Select onValueChange={(v) => setValue("berufsgruppe", v)}>
                <SelectTrigger aria-label="Berufsgruppe"><SelectValue placeholder="Berufsgruppe wählen" /></SelectTrigger>
                <SelectContent>
                  {["GKP / Pflegefachkraft", "Altenpfleger/in", "FGKP mit Spezialisierung", "Pflegehelfer/in", "Rettungssanitäter/in", "MFA / Arzthelfer/in", "Sonstiges"].map((o) => (
                    <SelectItem key={o} value={o}>{o}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.berufsgruppe && <p className="text-xs text-red-500 mt-1">{errors.berufsgruppe.message}</p>}
            </div>
            <div>
              <Label htmlFor="fk-nachricht" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Deine Frage oder Nachricht *</Label>
              <Textarea id="fk-nachricht" {...register("nachricht")} rows={4} placeholder="Was möchtest du wissen? Gehaltsvorstellung, Einstieg, offene Fragen – schreib einfach alles rein." />
              {errors.nachricht && <p className="text-xs text-red-500 mt-1">{errors.nachricht.message}</p>}
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="ds-fk" onCheckedChange={(v) => setValue("datenschutz", v === true as any)} />
              <Label htmlFor="ds-fk" className="text-[13px] text-slate-500 leading-relaxed cursor-pointer">
                Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                <a href="/datenschutz" className="text-sky-700 hover:underline">Datenschutzerklärung</a> zu. *
              </Label>
            </div>
            {errors.datenschutz && <p className="text-xs text-red-500">{errors.datenschutz.message}</p>}
            <GradientButton variant="primary" className="w-full" onClick={handleSubmit(onSubmit)}>
              <Send className="w-4 h-4" /> Nachricht senden
            </GradientButton>
            <p className="text-[12px] text-slate-400 text-center">Kostenlos · Unverbindlich · Antwort heute noch</p>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ── Einrichtung Form ── */
const EinrichtungForm = ({ onBack }: { onBack: () => void }) => {
  const tracking = useTrackingParams();
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<EinrichtungData>({
    resolver: zodResolver(einrichtungSchema),
  });

  const onSubmit = async (data: EinrichtungData) => {
    trackEvent("form_submit", { source: "kontakt_einrichtung", ...tracking });
    let gesendet = true;
    try {
      const res = await fetch("https://api.hsforms.com/submissions/v3/integration/submit/26928242/fad830ff-ff58-476b-a8e1-d1ea87babf3d", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname",  value: data.vorname },
            { name: "lastname",   value: data.nachname },
            { name: "company",    value: data.einrichtung },
            { name: "phone",      value: data.telefon },
            { name: "email",      value: data.email },
            { name: "message",    value: data.nachricht || "" },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("kontakt"); return; }
    pushFormSubmitSuccess({ form_id: "kontakt_einrichtung" });
    window.location.href = "/bewerbung_gesendet";
  };

  if (submitted) return <SuccessState name={watch("vorname")} onReset={() => { reset(); setSubmitted(false); onBack(); }} />;

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-[13px] text-slate-400 hover:text-sky-500 transition-colors mb-6 font-heading font-semibold">
        ← Zurück zur Auswahl
      </button>
      <div className="persos-gradient-border">
        <div className="persos-gradient-border-overlay" />
        <div className="persos-gradient-border-inner !p-8">
          <div className="flex items-center gap-4 mb-7 pb-6 border-b border-slate-100">
            <img src={imgSrc(bjoernImg)} alt="Björn" className="w-14 h-14 rounded-2xl object-cover border-2 border-sky-100 shadow" />
            <div>
              <p className="font-heading font-bold text-[17px] text-slate-900">Schreiben Sie Björn direkt</p>
              <p className="text-[13px] text-slate-500">Niederlassungsleitung & B2B-Ansprechpartner</p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[11px] font-heading font-semibold text-green-600">Antwortet innerhalb von 2h</span>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="er-vorname" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Vorname *</Label>
                <Input id="er-vorname" {...register("vorname")} placeholder="Ihr Vorname" />
                {errors.vorname && <p className="text-xs text-red-500 mt-1">{errors.vorname.message}</p>}
              </div>
              <div>
                <Label htmlFor="er-nachname" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Nachname *</Label>
                <Input id="er-nachname" {...register("nachname")} placeholder="Ihr Nachname" />
                {errors.nachname && <p className="text-xs text-red-500 mt-1">{errors.nachname.message}</p>}
              </div>
            </div>
            <div>
              <Label htmlFor="er-einrichtung" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Einrichtung *</Label>
              <Input id="er-einrichtung" {...register("einrichtung")} placeholder="Name Ihrer Einrichtung" />
              {errors.einrichtung && <p className="text-xs text-red-500 mt-1">{errors.einrichtung.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="er-telefon" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Telefon *</Label>
                <Input id="er-telefon" {...register("telefon")} type="tel" placeholder="+49 ..." />
                {errors.telefon && <p className="text-xs text-red-500 mt-1">{errors.telefon.message}</p>}
              </div>
              <div>
                <Label htmlFor="er-email" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">E-Mail *</Label>
                <Input id="er-email" {...register("email")} type="email" placeholder="ihre@email.de" />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <Label className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Gewünschter Service *</Label>
              <Select onValueChange={(v) => setValue("service", v)}>
                <SelectTrigger aria-label="Ihr Anliegen"><SelectValue placeholder="Was brauchen Sie?" /></SelectTrigger>
                <SelectContent>
                  {["Arbeitnehmerüberlassung (kurzfristig)", "Direktvermittlung (Festanstellung)", "Team-Coaching", "Kombination / Beratungsgespräch"].map((o) => (
                    <SelectItem key={o} value={o}>{o}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service.message}</p>}
            </div>
            <div>
              <Label htmlFor="er-nachricht" className="text-sm font-heading font-semibold text-slate-700 mb-1.5 block">Ihr Bedarf *</Label>
              <Textarea id="er-nachricht" {...register("nachricht")} rows={4} placeholder="Welche Qualifikation, wann, wie viele Kräfte? Je mehr Details, desto schneller können wir helfen." />
              {errors.nachricht && <p className="text-xs text-red-500 mt-1">{errors.nachricht.message}</p>}
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="ds-er" onCheckedChange={(v) => setValue("datenschutz", v === true as any)} />
              <Label htmlFor="ds-er" className="text-[13px] text-slate-500 leading-relaxed cursor-pointer">
                Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                <a href="/datenschutz" className="text-sky-700 hover:underline">Datenschutzerklärung</a> zu. *
              </Label>
            </div>
            {errors.datenschutz && <p className="text-xs text-red-500">{errors.datenschutz.message}</p>}
            <GradientButton variant="accent" className="w-full" onClick={handleSubmit(onSubmit)}>
              <Send className="w-4 h-4" /> Anfrage senden
            </GradientButton>
            <p className="text-[12px] text-slate-400 text-center">Unverbindlich · Kostenlos · Antwort in 2h</p>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ── Success State ── */
const SuccessState = ({ name, onReset }: { name: string; onReset: () => void }) => (
  <div className="max-w-2xl mx-auto">
    <div className="persos-gradient-border">
      <div className="persos-gradient-border-overlay" />
      <div className="persos-gradient-border-inner !p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-sky-50 flex items-center justify-center mx-auto mb-5">
          <Check className="w-8 h-8 text-sky-700" />
        </div>
        <h3 className="font-heading font-extrabold text-[24px] text-slate-900 mb-2">
          Danke, {name || ""}!
        </h3>
        <p className="text-[15px] text-slate-500 mb-6 leading-relaxed">
          Deine Nachricht ist bei uns eingegangen. Wir melden uns schnellstmöglich – in der Regel noch heute.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="tel:+4930208475040">
            <GradientButton variant="primary">
              <Phone className="w-4 h-4" /> Direkt anrufen
            </GradientButton>
          </a>
          <button onClick={onReset} className="text-[13px] text-slate-400 hover:text-sky-500 transition-colors font-heading font-semibold">
            Neue Anfrage stellen
          </button>
        </div>
      </div>
    </div>
  </div>
);

/* ── Main Component ── */
const KontaktPage = () => {
  const [track, setTrack] = useState<"fachkraft" | "einrichtung" | null>(null);

  return (
    <main>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: "var(--gradient-brand)" }}>
        <div className="absolute top-[-80px] left-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.15) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(27,96%,61%,0.12) 0%, transparent 70%)" }} />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-[3px] h-5 rounded-full bg-white/60" />
              <span className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/85">PERSOS Personal Services GmbH</span>
              <div className="w-[3px] h-5 rounded-full bg-white/60" />
            </div>
            <h1 className="font-heading font-extrabold text-[32px] md:text-[56px] leading-[1.1] tracking-[-0.03em] text-white mb-4">
              Sprechen wir miteinander –<br />
              <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                wir sind 24/7 für Sie da.
              </span>
            </h1>
            <p className="text-[17px] text-white/70 max-w-xl mx-auto leading-relaxed mb-8">
              Ob Pflegekraft auf Jobsuche oder Einrichtungsleiter mit Personalbedarf – wählen Sie Ihren Weg und wir kümmern uns.
            </p>
            {/* Live indicator */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full" style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.2)" }}>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[13px] font-heading font-semibold text-white">Gerade online – Antwort heute noch garantiert</span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Contact Channels – floating over hero */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-5 -mt-12 md:-mt-16 relative z-10">
          {[
            { Icon: Hotline247Icon, title: "24/7 Hotline", sub: "+49 30 208 475 040", href: "tel:+4930208475040", bg: "bg-sky-50" },
            { Icon: WhatsAppIcon, title: "WhatsApp", sub: "Direkt schreiben", href: "https://wa.me/4930208475040", bg: "bg-sky-50" },
            { Icon: MailIcon, title: "E-Mail", sub: "persos@persos-personal.de", href: "mailto:persos@persos-personal.de", bg: "bg-orange-50" },
          ].map((c, i) => (
            <AnimatedSection key={c.title} delay={i * 80}>
              <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block group">
                <div className="persos-gradient-border h-full transition-all duration-300 group-hover:scale-[1.02]">
                  <div className="persos-gradient-border-overlay group-hover:opacity-0 transition-opacity duration-300" />
                  <div className="persos-gradient-border-inner flex items-center gap-4 !p-5">
                    <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center shrink-0`}>
                      <c.Icon size={32} />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-[16px] text-slate-900 group-hover:text-sky-600 transition-colors">{c.title}</p>
                      <p className="text-[13px] text-slate-500">{c.sub}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-sky-500 group-hover:translate-x-1 transition-all ml-auto shrink-0" />
                  </div>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <SectionLabel className="justify-center">Nachricht schreiben</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900 mb-3">
              {track ? (
                track === "fachkraft" ? <>Deine Nachricht an <GradientText>Lara</GradientText></> : <>Ihre Anfrage an <GradientText>Björn</GradientText></>
              ) : (
                <>Wer sind Sie? <GradientText>Wir richten uns nach Ihnen.</GradientText></>
              )}
            </h2>
            {!track && (
              <p className="text-[16px] text-slate-500 max-w-lg mx-auto">
                Wählen Sie Ihren Weg – je nach Auswahl bekommen Sie das passende Formular und den richtigen Ansprechpartner.
              </p>
            )}
          </AnimatedSection>

          <AnimatedSection delay={100}>
            {!track && <TrackSelector onSelect={setTrack} />}
            {track === "fachkraft" && <FachkraftForm onBack={() => setTrack(null)} />}
            {track === "einrichtung" && <EinrichtungForm onBack={() => setTrack(null)} />}
          </AnimatedSection>
        </div>
      </section>

      {/* Standort & Team */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-14">
            <SectionLabel className="justify-center">Unser Standort</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-slate-900">
              Mitten in Berlin –<br /><GradientText>seit 8 Jahren für Sie da</GradientText>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
            {/* Kontaktinfos */}
            <AnimatedSection delay={100}>
              <div className="space-y-4">
                {[
                  { Icon: Hotline247Icon, bg: "bg-sky-50", title: "Telefon & Rufbereitschaft", lines: ["+49 30 208 475 040 (Büro)", "+49 176 42038893 (24/7 Notfall)"] },
                  { Icon: MailIcon, bg: "bg-orange-50", title: "E-Mail-Adressen", lines: ["persos@persos-personal.de", "bewerbung@persos-personal.de", "partner@persos-personal.de"] },
                  { Icon: LocationIcon, bg: "bg-sky-50", title: "Adresse & Bürozeiten", lines: ["Joachimsthaler Str. 17, 10719 Berlin", "Mo – Fr: 09:00 – 17:00 Uhr", "Wilmersdorf, direkt am Ku'damm"] },
                ].map((item, i) => (
                  <AnimatedSection key={item.title} delay={i * 80}>
                    <div className="persos-gradient-border">
                      <div className="persos-gradient-border-overlay" />
                      <div className="persos-gradient-border-inner flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}>
                          <item.Icon size={28} />
                        </div>
                        <div>
                          <p className="font-heading font-bold text-[15px] text-slate-900 mb-1">{item.title}</p>
                          {item.lines.map((l) => (
                            <p key={l} className="text-[13px] text-slate-500">{l}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Map */}
            <AnimatedSection delay={200}>
              <div className="persos-gradient-border h-full">
                <div className="persos-gradient-border-overlay" />
                <div className="persos-gradient-border-inner !p-2 overflow-hidden" style={{ minHeight: 380 }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.4!2d13.327!3d52.5045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a850fda3b7c5e7%3A0x0!2sJoachimsthaler+Str.+17%2C+10719+Berlin!5e0!3m2!1sde!2sde!4v1"
                    className="w-full rounded-xl"
                    style={{ border: 0, height: 380 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Persos Personal Berlin"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 md:py-24 overflow-hidden" style={{ background: "var(--gradient-brand)" }}>
        <div className="absolute top-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, hsla(198,93%,60%,0.12) 0%, transparent 70%)" }} />
        <div className="container mx-auto px-4 text-center relative z-10">
          <AnimatedSection>
            <p className="text-[12px] font-heading font-semibold uppercase tracking-[0.15em] text-white/60 mb-3">Lieber direkt?</p>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[40px] tracking-[-0.02em] text-white mb-4">
              Ruf uns einfach an.<br />
              <span style={{ background: "linear-gradient(90deg, hsl(27,96%,97%), hsl(27,96%,75%))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Wir sind 24/7 da.
              </span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+4930208475040">
                <GradientButton variant="accent">
                  <Phone className="w-4 h-4" /> +49 30 208 475 040
                </GradientButton>
              </a>
              <a href="https://wa.me/4930208475040" target="_blank" rel="noopener noreferrer">
                <GradientButton variant="primary">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </GradientButton>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default KontaktPage;
