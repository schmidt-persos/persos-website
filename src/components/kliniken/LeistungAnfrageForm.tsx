import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Phone } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trackEvent } from "@/lib/analytics";
import ThankYouModal from "@/components/ui/ThankYouModal";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { meldeSendefehler } from "@/lib/hubspot";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionLabel from "@/components/ui/SectionLabel";
import GradientText from "@/components/ui/GradientText";
import { HoneypotField, isBot } from "@/components/shared/HoneypotField";

const schema = z.object({
  vorname: z.string().trim().min(1, "Vorname erforderlich"),
  nachname: z.string().trim().min(1, "Nachname erforderlich"),
  position: z.string().trim().min(1, "Position erforderlich"),
  einrichtung: z.string().trim().min(1, "Einrichtung erforderlich"),
  email: z.string().email("Bitte gültige E-Mail eingeben"),
  telefon: z.string().trim().min(1, "Telefonnummer erforderlich"),
  bedarf: z.string().trim().min(1, "Bitte beschreiben Sie Ihren Bedarf"),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz akzeptieren" }) }),
});

type FormData = z.infer<typeof schema>;

interface LeistungAnfrageFormProps {
  service: string;
  bedarfPlaceholder: string;
}

const LeistungAnfrageForm = ({ service, bedarfPlaceholder }: LeistungAnfrageFormProps) => {
  const tracking = useTrackingParams();
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    trackEvent("form_submit", { source: `leistung_anfrage_${service}`, ...tracking });
    let gesendet = true;
    try {
      const res = await fetch("https://api.hsforms.com/submissions/v3/integration/submit/26928242/fad830ff-ff58-476b-a8e1-d1ea87babf3d", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname",  value: data.vorname },
            { name: "lastname",   value: data.nachname },
            // Kein "berufsgruppe": eine Einrichtung hat keine. Die Position des
            // Ansprechpartners gehoert in den Freitext, nicht in ein Auswahlfeld
            // fuer Pflegeberufe — dort wird sie ohnehin still verworfen.
            { name: "name",       value: data.einrichtung },
            { name: "jobtitle",   value: data.position || "" },
            { name: "phone",      value: data.telefon },
            { name: "email",      value: data.email },
            { name: "message",    value: [data.bedarf || "",
              data.position ? `Position: ${data.position}` : "",
              data.einrichtung ? `Haus: ${data.einrichtung}` : ""].filter(Boolean).join(" | ") },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : "" },
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("leistung_anfrage"); return; }
    reset();
    pushFormSubmitSuccess({ form_id: "leistung_anfrage" });
    window.location.href = "/bewerbung_gesendet/";
  };

  return (
    <>
    <section id="anfrage" className="relative py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start max-w-5xl mx-auto">
          {/* Left – Text */}
          <AnimatedSection>
            <SectionLabel>Anfrage stellen</SectionLabel>
            <h2 className="font-heading font-extrabold text-[28px] md:text-[38px] tracking-[-0.02em] text-slate-900 mb-4 leading-[1.2]">
              Sprechen wir über<br />
              <GradientText>Ihren Personalbedarf</GradientText>
            </h2>
            <p className="text-[16px] text-slate-500 leading-relaxed mb-8">
              Unverbindlich, kostenlos, diskret. Björn und sein Team antworten innerhalb von 2 Stunden – auch am Wochenende.
            </p>
            <div className="space-y-4">
              {[
                { icon: "✓", text: "Antwort innerhalb von 2 Stunden" },
                { icon: "✓", text: "Unverbindlich & kostenlos" },
                { icon: "✓", text: "24/7 erreichbar – auch am Wochenende" },
                { icon: "✓", text: "100 % diskret" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                    <span className="text-sky-700 font-bold text-xs">{item.icon}</span>
                  </div>
                  <span className="text-[15px] text-slate-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100">
              <p className="text-[13px] text-slate-400 mb-3">Oder direkt anrufen:</p>
              <a href="tel:+4930208475040" className="flex items-center gap-2 text-sky-700 font-heading font-bold text-[18px] hover:text-sky-600 transition-colors">
                <Phone className="w-5 h-5" /> +49 30 208 475 040
              </a>
            </div>
          </AnimatedSection>

          {/* Right – Form */}
          <AnimatedSection delay={150}>
            <GlassCard hover={false} className="p-7">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lf-vorname" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Vorname *</Label>
                    <Input id="lf-vorname" {...register("vorname")} placeholder="Vorname" />
                    {errors.vorname && <p className="text-xs text-red-500 mt-1">{errors.vorname.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="lf-nachname" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Nachname *</Label>
                    <Input id="lf-nachname" {...register("nachname")} placeholder="Nachname" />
                    {errors.nachname && <p className="text-xs text-red-500 mt-1">{errors.nachname.message}</p>}
                  </div>
                </div>
                <div>
                  <Label htmlFor="lf-position" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Position *</Label>
                  <Input id="lf-position" {...register("position")} placeholder="z.B. Pflegedienstleitung, Geschäftsführung" />
                  {errors.position && <p className="text-xs text-red-500 mt-1">{errors.position.message}</p>}
                </div>
                <div>
                  <Label htmlFor="lf-einrichtung" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Einrichtung *</Label>
                  <Input id="lf-einrichtung" {...register("einrichtung")} placeholder="Name Ihrer Einrichtung" />
                  {errors.einrichtung && <p className="text-xs text-red-500 mt-1">{errors.einrichtung.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lf-telefon" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Telefon *</Label>
                    <Input id="lf-telefon" {...register("telefon")} type="tel" placeholder="+49 ..." />
                    {errors.telefon && <p className="text-xs text-red-500 mt-1">{errors.telefon.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="lf-email" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">E-Mail *</Label>
                    <Input id="lf-email" {...register("email")} type="email" placeholder="ihre@email.de" />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                  </div>
                </div>
                <div>
                  <Label htmlFor="lf-bedarf" className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Ihr Bedarf *</Label>
                  <Textarea id="lf-bedarf" {...register("bedarf")} placeholder={bedarfPlaceholder} rows={4} />
                  {errors.bedarf && <p className="text-xs text-red-500 mt-1">{errors.bedarf.message}</p>}
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="datenschutz"
                    onCheckedChange={(v) => setValue("datenschutz", v === true as any)}
                  />
                  <Label htmlFor="datenschutz" className="text-[13px] text-slate-500 leading-relaxed cursor-pointer">
                    Ich stimme der Verarbeitung meiner Daten gemäß der{" "}
                    <a href="/datenschutz/" className="text-sky-700 hover:underline">Datenschutzerklärung</a> zu. *
                  </Label>
                </div>
                {errors.datenschutz && <p className="text-xs text-red-500">{errors.datenschutz.message}</p>}
                <GradientButton variant="accent" className="w-full" onClick={handleSubmit(onSubmit)}>
                  Anfrage senden <ArrowRight className="w-4 h-4" />
                </GradientButton>
                <p className="text-[12px] text-slate-400 text-center">Unverbindlich · Kostenlos · Antwort in 2h</p>
              </form>
            </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
      <ThankYouModal
        isOpen={thankYouOpen}
        onClose={() => setThankYouOpen(false)}
        redirectTo="/einrichtungen/"
        redirectLabel="Zurück zu unseren Leistungen"
      />
    </>
  );
};

export default LeistungAnfrageForm;
