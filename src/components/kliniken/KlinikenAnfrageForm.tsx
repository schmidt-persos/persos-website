import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Phone, Layers } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { TempWorkIcon, PermanentIcon, CareerIcon } from "@/components/icons/UtilityIcons";
import { trackEvent } from "@/lib/analytics";
import ThankYouModal from "@/components/ui/ThankYouModal";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { meldeSendefehler } from "@/lib/hubspot";
import { HoneypotField, isBot } from "@/components/shared/HoneypotField";

const klinikenFormSchema = z.object({
  anrede: z.enum(["frau", "herr", "divers"]),
  vorname: z.string().trim().min(1, "Vorname ist erforderlich").max(50),
  nachname: z.string().trim().min(1, "Nachname ist erforderlich").max(50),
  position: z.string().trim().min(1, "Position ist erforderlich").max(100),
  einrichtung: z.string().trim().min(1, "Einrichtungsname ist erforderlich").max(200),
  einrichtungstyp: z.string().min(1, "Bitte Einrichtungstyp wählen"),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30),
  service: z.enum(["zeitarbeit", "vermittlung", "coaching", "beratung"]),
  bedarf: z.string().trim().min(1, "Bitte beschreiben Sie Ihren Bedarf").max(1000),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz akzeptieren" }) }),
});

type KlinikenFormData = z.infer<typeof klinikenFormSchema>;

const anredeOptions = [
  { value: "frau", label: "Frau" },
  { value: "herr", label: "Herr" },
  { value: "divers", label: "Divers" },
] as const;

const einrichtungstypen = [
  "Krankenhaus / Klinik",
  "Pflegeheim / Seniorenresidenz",
  "Ambulanter Pflegedienst",
  "Rehabilitationsklinik",
  "Arztpraxis / MVZ",
  "Sonstiges",
];

const serviceOptions = [
  { value: "zeitarbeit", label: "Zeitarbeit", icon: TempWorkIcon, isCustom: true },
  { value: "vermittlung", label: "Vermittlung", icon: PermanentIcon, isCustom: true },
  { value: "coaching", label: "Coaching", icon: CareerIcon, isCustom: true },
  { value: "beratung", label: "Erstberatung", icon: Phone, isCustom: false },
] as const;

const KlinikenAnfrageForm = () => {
  const tracking = useTrackingParams();
  const formStarted = useRef(false);
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const {
    register, handleSubmit, setValue, watch, reset, formState: { errors },
  } = useForm<KlinikenFormData>({
    resolver: zodResolver(klinikenFormSchema),
    defaultValues: { anrede: "frau", service: "zeitarbeit" },
  });

  const anrede = watch("anrede");
  const service = watch("service");
  const datenschutz = watch("datenschutz");

  const handleFormStart = () => {
    if (!formStarted.current) {
      formStarted.current = true;
      trackEvent("form_start", { category: "b2b_anfrage" });
    }
  };

  const onSubmit = async (data: KlinikenFormData) => {
    trackEvent("form_submit", { category: "b2b_anfrage", ...tracking });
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
            { name: "email",      value: data.email },
            { name: "phone",      value: data.telefon },
            { name: "message",    value: [data.bedarf || "",
              data.position ? `Position: ${data.position}` : "",
              data.einrichtung ? `Haus: ${data.einrichtung}` : ""].filter(Boolean).join(" | ") },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("kliniken_anfrage"); return; }
    reset();
    formStarted.current = false;
    pushFormSubmitSuccess({ form_id: "kliniken_anfrage" });
    window.location.href = "/bewerbung_gesendet/";
  };

  const onError = () => {
    trackEvent("form_error", { category: "b2b_anfrage" });
  };

  return (
    <>
    <GlassCard className="p-8" hover={false}>
      <form onSubmit={handleSubmit(onSubmit, onError)} onChange={handleFormStart} className="space-y-5">
        {/* Anrede */}
        <div>
          <Label className="text-sm font-heading font-semibold text-slate-700 mb-2 block">Anrede</Label>
          <div className="grid grid-cols-3 gap-3">
            {anredeOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setValue("anrede", opt.value)}
                className={`p-3 rounded-xl border text-center text-sm font-heading font-semibold transition-all cursor-pointer ${
                  anrede === opt.value
                    ? "ring-2 ring-sky-400 bg-sky-50/50 border-sky-300 text-slate-800"
                    : "border-slate-200/50 text-slate-500 opacity-60 hover:opacity-80"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vorname + Nachname */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="kl-vorname" className="text-sm font-heading font-semibold text-slate-700">Vorname *</Label>
            <Input id="kl-vorname" {...register("vorname")} placeholder="Ihr Vorname" className="mt-1" />
            {errors.vorname && <p className="text-sm text-red-500 mt-1">{errors.vorname.message}</p>}
          </div>
          <div>
            <Label htmlFor="kl-nachname" className="text-sm font-heading font-semibold text-slate-700">Nachname *</Label>
            <Input id="kl-nachname" {...register("nachname")} placeholder="Ihr Nachname" className="mt-1" />
            {errors.nachname && <p className="text-sm text-red-500 mt-1">{errors.nachname.message}</p>}
          </div>
        </div>

        {/* Position */}
        <div>
          <Label htmlFor="kl-position" className="text-sm font-heading font-semibold text-slate-700">Position / Funktion *</Label>
          <Input id="kl-position" {...register("position")} placeholder="z.B. Pflegedienstleitung, Geschäftsführung..." className="mt-1" />
          {errors.position && <p className="text-sm text-red-500 mt-1">{errors.position.message}</p>}
        </div>

        {/* Einrichtungsname */}
        <div>
          <Label htmlFor="kl-einrichtung" className="text-sm font-heading font-semibold text-slate-700">Einrichtungsname *</Label>
          <Input id="kl-einrichtung" {...register("einrichtung")} placeholder="Name Ihrer Einrichtung" className="mt-1" />
          {errors.einrichtung && <p className="text-sm text-red-500 mt-1">{errors.einrichtung.message}</p>}
        </div>

        {/* Einrichtungstyp */}
        <div>
          <Label className="text-sm font-heading font-semibold text-slate-700 mb-1 block">Einrichtungstyp *</Label>
          <Select onValueChange={(v) => setValue("einrichtungstyp", v)}>
            <SelectTrigger aria-label="Anliegen" className="mt-1">
              <SelectValue placeholder="Einrichtungstyp wählen" />
            </SelectTrigger>
            <SelectContent>
              {einrichtungstypen.map((t) => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.einrichtungstyp && <p className="text-sm text-red-500 mt-1">{errors.einrichtungstyp.message}</p>}
        </div>

        {/* E-Mail */}
        <div>
          <Label htmlFor="kl-email" className="text-sm font-heading font-semibold text-slate-700">E-Mail *</Label>
          <Input id="kl-email" type="email" {...register("email")} placeholder="ihre@email.de" className="mt-1" />
          {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        {/* Telefon */}
        <div>
          <Label htmlFor="kl-telefon" className="text-sm font-heading font-semibold text-slate-700">Telefon *</Label>
          <Input id="kl-telefon" type="tel" {...register("telefon")} placeholder="+49 ..." className="mt-1" />
          {errors.telefon && <p className="text-sm text-red-500 mt-1">{errors.telefon.message}</p>}
        </div>

        {/* Gewünschter Service */}
        <div>
          <Label className="text-sm font-heading font-semibold text-slate-700 mb-2 block">Gewünschter Service *</Label>
          <div className="grid grid-cols-2 gap-3">
            {serviceOptions.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setValue("service", opt.value)}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    service === opt.value
                      ? "ring-2 ring-sky-400 bg-sky-50/50 border-sky-300"
                      : "border-slate-200/50 opacity-60 hover:opacity-80"
                  }`}
                >
                  <div className="flex justify-center mb-2">
                    {opt.isCustom ? <Icon size={24} /> : <Icon className="w-6 h-6 text-sky-500" />}
                  </div>
                  <span className="text-sm font-heading font-semibold text-slate-700">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bedarf */}
        <div>
          <Label htmlFor="kl-bedarf" className="text-sm font-heading font-semibold text-slate-700">Bedarf beschreiben *</Label>
          <Textarea
            id="kl-bedarf"
            {...register("bedarf")}
            rows={4}
            placeholder="Welche Positionen suchen Sie? Wie viele Fachkräfte? Ab wann? Besondere Anforderungen?"
            className="mt-1"
          />
          {errors.bedarf && <p className="text-sm text-red-500 mt-1">{errors.bedarf.message}</p>}
        </div>

        {/* Datenschutz */}
        <div className="flex items-start gap-3">
          <Checkbox
            id="kl-datenschutz"
            checked={datenschutz === true}
            onCheckedChange={(checked) => setValue("datenschutz", checked === true ? true : false as any)}
            className="mt-0.5"
          />
          <Label htmlFor="kl-datenschutz" className="text-sm text-slate-600 leading-relaxed cursor-pointer">
            Ich habe die{" "}
            <a href="/datenschutz/" className="text-sky-500 hover:text-sky-600 underline">
              Datenschutzerklärung
            </a>{" "}
            gelesen und akzeptiert. *
          </Label>
        </div>
        {errors.datenschutz && <p className="text-sm text-red-500">{errors.datenschutz.message}</p>}

        {/* Submit */}
        <GradientButton variant="accent" className="w-full mt-2" onClick={handleSubmit(onSubmit, onError)}>
          Anfrage absenden <ArrowRight className="w-4 h-4" />
        </GradientButton>
      </form>
    </GlassCard>
    <ThankYouModal
      isOpen={thankYouOpen}
      onClose={() => setThankYouOpen(false)}
      redirectTo="/einrichtungen/"
      redirectLabel="Zurück zu unseren Leistungen"
    />
    </>
  );
};

export default KlinikenAnfrageForm;
