import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Layers, Heart } from "lucide-react";
import { motion } from "framer-motion";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import ThankYouModal from "@/components/ui/ThankYouModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TempWorkIcon, PermanentIcon } from "@/components/icons/UtilityIcons";
import { trackEvent } from "@/lib/analytics";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import { BERUFSGRUPPEN } from "@/lib/berufsgruppen";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { HoneypotField, isBot } from "@/components/shared/HoneypotField";

const karriereBewerbungSchema = z.object({
  vorname: z.string().trim().min(1, "Vorname ist erforderlich").max(50),
  nachname: z.string().trim().min(1, "Nachname ist erforderlich").max(50),
  telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  berufsgruppe: z.string().min(1, "Bitte Berufsgruppe wählen"),
  arbeitsmodell: z.enum(["zeitarbeit", "vermittlung", "beides"]),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz akzeptieren" }) }),
});

type KarriereBewerbungData = z.infer<typeof karriereBewerbungSchema>;



const arbeitsmodelle = [
  { value: "zeitarbeit", label: "Leasing (Zeitarbeit)", icon: TempWorkIcon, isCustom: true },
  { value: "vermittlung", label: "Vermittlung", icon: PermanentIcon, isCustom: true },
  { value: "beides", label: "Beides", icon: Layers, isCustom: false },
] as const;

const progressSteps = [
  { label: "Basis", active: true, color: "hsl(27,96%,61%)" },
  { label: "Beruf", active: true, color: "hsl(213,72%,39%)" },
  { label: "Wünsche", active: false, color: "" },
];

interface KarriereBewerbungProps {
  className?: string;
  /** Vorbelegung aus Job-Slug oder Anzeigen-Keyword. */
  defaultBerufsgruppe?: string;
  /**
   * Nur Darstellung. "landing" (Seite Pflegefachkraft Berlin) laesst die
   * Schrittanzeige und die eigene Ueberschrift weg, weil die Sektion drumherum
   * beides schon sagt, und nimmt den schweren Schatten zurueck. Felder,
   * Pruefung und Sendeweg sind in beiden Varianten identisch.
   */
  variante?: "standard" | "landing";
}

const KarriereBewerbung = ({ className, defaultBerufsgruppe, variante = "standard" }: KarriereBewerbungProps = {}) => {
  const landing = variante === "landing";
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const tracking = useTrackingParams();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<KarriereBewerbungData>({
    resolver: zodResolver(karriereBewerbungSchema),
    defaultValues: { arbeitsmodell: "zeitarbeit", berufsgruppe: defaultBerufsgruppe || "" },
  });

  const arbeitsmodell = watch("arbeitsmodell");

  useEffect(() => {
    if (defaultBerufsgruppe) {
      setValue("berufsgruppe", defaultBerufsgruppe);
    }
  }, [defaultBerufsgruppe, setValue]);

  // Ratgeber-Artikel (Konzept 28.09.2026): Die Person waehlt ihre Qualifikation vor dem Formular per Knopf.
  // Das ist eine ausdrueckliche Wahl, keine Vorbelegung. Nur Werte aus BERUFSGRUPPEN werden uebernommen,
  // ein unbekannter Wert wuerde von HubSpot still verworfen (Form C, feste Auswahlliste).
  useEffect(() => {
    const uebernehmen = (e: Event) => {
      const wert = (e as CustomEvent<string>).detail;
      if ((BERUFSGRUPPEN as readonly string[]).includes(wert)) setValue("berufsgruppe", wert, { shouldValidate: true });
    };
    window.addEventListener("persos:berufsgruppe", uebernehmen);
    return () => window.removeEventListener("persos:berufsgruppe", uebernehmen);
  }, [setValue]);
  const datenschutz = watch("datenschutz");

  const onSubmit = async (data: KarriereBewerbungData) => {
    trackEvent("form_submit", { source: "karriere_bewerbung", ...tracking });
    let gesendet = true;
    try {
      const res = await fetch("https://api.hsforms.com/submissions/v3/integration/submit/26928242/d071da07-8431-47a8-a70a-176478604cd4", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname", value: data.vorname },
            { name: "lastname",  value: data.nachname },
            { name: "phone",     value: data.telefon },
            { name: "email",     value: data.email },
            { name: "berufsgruppe",  value: data.berufsgruppe || "" },
            { name: "message",   value: berufsgruppeNote(data.berufsgruppe, `Arbeitsmodell: ${data.arbeitsmodell || "k.A."}`) },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("karriere_bewerbung"); return; }
    reset();
    pushFormSubmitSuccess({ form_id: "karriere_bewerbung", berufsgruppe: data.berufsgruppe });
    window.location.href = "/bewerbung_gesendet";
  };

  return (
    <>
      <div
        className="relative bg-white overflow-hidden"
        style={{
          borderRadius: "24px",
          boxShadow: landing
            ? "0 24px 60px -24px rgba(27,95,173,0.28), 0 0 0 1px rgba(15,23,42,0.04)"
            : "0 32px 80px rgba(0,0,0,0.50)",
        }}
      >
        <div className="p-5 md:p-9">
        {/* Orange accent line */}
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            height: "4px",
            background: "linear-gradient(90deg, hsl(27,96%,61%) 0%, hsl(25,95%,53%) 100%)",
            borderRadius: "24px 24px 0 0",
          }}
        />

        {/* Progress indicator */}
        {!landing && (
        <div className="hidden md:flex items-center gap-2 mb-6">
          {progressSteps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2 flex-1">
              <div className="flex flex-col items-center">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-heading font-bold"
                  style={step.active
                    ? { background: step.color, color: "white" }
                    : { background: "white", border: "2px solid hsl(214,32%,91%)", color: "hsl(215,20%,65%)" }
                  }
                >
                  {step.active ? "✓" : i + 1}
                </div>
                <span
                  className="text-[11px] font-heading font-semibold mt-1"
                  style={{ color: step.active ? step.color : "hsl(214,32%,70%)" }}
                >
                  {step.label}
                </span>
              </div>
              {i < progressSteps.length - 1 && (
                <div
                  className="h-[2px] flex-1 mb-4"
                  style={{
                    background: i === 0
                      ? "linear-gradient(90deg, hsl(27,96%,61%), hsl(213,72%,39%))"
                      : "hsl(214,32%,91%)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        )}

        {/* Heading + Subtext */}
        {!landing && (
        <div className="mb-6">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 mb-1">
            Bereit durchzustarten?
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Ohne Lebenslauf. Ohne Anschreiben. 100% unverbindlich.
          </p>
        </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-5">
          {/* Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="k-vorname" className="persos-form-label">Vorname *</label>
              <Input
                id="k-vorname"
                {...register("vorname")}
                placeholder="Dein Vorname"
                className="mt-1 h-12 rounded-xl border-slate-200 text-[15px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.vorname && <p className="text-sm text-red-500 mt-1">{errors.vorname.message}</p>}
            </div>
            <div>
              <label htmlFor="k-nachname" className="persos-form-label">Nachname *</label>
              <Input
                id="k-nachname"
                {...register("nachname")}
                placeholder="Dein Nachname"
                className="mt-1 h-12 rounded-xl border-slate-200 text-[15px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.nachname && <p className="text-sm text-red-500 mt-1">{errors.nachname.message}</p>}
            </div>
          </div>

          {/* Telefon */}
          <div>
            <label htmlFor="k-telefon" className="persos-form-label">Telefon *</label>
            <Input
              id="k-telefon"
              type="tel"
              {...register("telefon")}
              placeholder="+49 ..."
              className="mt-1 h-12 rounded-xl border-slate-200 text-[15px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
            />
            {errors.telefon && <p className="text-sm text-red-500 mt-1">{errors.telefon.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="k-email" className="persos-form-label">E-Mail *</label>
            <Input
              id="k-email"
              type="email"
              {...register("email")}
              placeholder="deine@email.de"
              className="mt-1 h-12 rounded-xl border-slate-200 text-[15px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
            />
            {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
            <p className="text-xs text-slate-500 mt-1.5 italic">
              Deutschkenntnisse erforderlich / German language required
            </p>
          </div>

          {/* Berufsgruppe */}
          <div>
            <label className="persos-form-label">Berufsgruppe *</label>
            <Select value={watch("berufsgruppe") || ""} onValueChange={(v) => setValue("berufsgruppe", v)}>
              <SelectTrigger aria-label="Berufsgruppe" className="mt-1 h-12 rounded-xl border-slate-200 text-[15px]">
                <SelectValue placeholder="Berufsgruppe wählen" />
              </SelectTrigger>
              <SelectContent>
                {BERUFSGRUPPEN.map((bg) => (
                  <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.berufsgruppe && <p className="text-sm text-red-500 mt-1">{errors.berufsgruppe.message}</p>}
          </div>

          {/* Arbeitsmodell */}
          <div>
            <label className="persos-form-label mb-2">Arbeitsmodell *</label>
            <div className="grid grid-cols-3 gap-3">
              {arbeitsmodelle.map((mod) => {
                const Icon = mod.icon;
                const isActive = arbeitsmodell === mod.value;
                return (
                  <button
                    key={mod.value}
                    type="button"
                    onClick={() => setValue("arbeitsmodell", mod.value)}
                    className={`p-3 md:p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                      isActive
                        ? "ring-2 ring-sky-400 bg-sky-50 border-sky-300"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex justify-center mb-1.5 md:mb-2">
                      {mod.isCustom ? <Icon size={22} /> : <Icon className="w-[22px] h-[22px] text-sky-500" />}
                    </div>
                    <span className="text-xs md:text-sm font-heading font-semibold text-slate-700">{mod.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Zustimmung */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-sm text-slate-800">Zustimmung</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Wir verwenden deine Angaben ausschließlich zur Bearbeitung deiner Bewerbung und zur Kontaktaufnahme durch Persos Personal GmbH. Deine Daten werden vertraulich behandelt. Weitere Informationen findest du in unserer{" "}
              <a href="/datenschutz" className="text-sky-500 hover:text-sky-600 underline">Datenschutzerklärung</a>.
            </p>
            <div className="flex items-start gap-3">
              <Checkbox
                id="k-datenschutz"
                checked={datenschutz === true}
                onCheckedChange={(checked) => setValue("datenschutz", checked === true ? true : false as any)}
                className="mt-0.5"
              />
              <Label htmlFor="k-datenschutz" className="text-[13px] text-slate-500 leading-relaxed cursor-pointer">
                Ich habe die{" "}
                <a href="/datenschutz" className="text-sky-500 hover:text-sky-600 underline">Datenschutzerklärung</a>{" "}
                gelesen und akzeptiere sie. *
              </Label>
            </div>
            {errors.datenschutz && <p className="text-sm text-red-500">{errors.datenschutz.message}</p>}
          </div>

          {/* Submit */}
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <GradientButton
              variant="accent"
              className="w-full !h-14 !text-[16px] mt-2"
              type="submit"
            >
              <Heart className="w-5 h-5" />
              Bewerbung jetzt absenden
              <ArrowRight className="w-[18px] h-[18px]" />
            </GradientButton>
          </motion.div>
        </form>
        </div>
      </div>

      <ThankYouModal isOpen={thankYouOpen} onClose={() => setThankYouOpen(false)} />
    </>
  );
};

export default KarriereBewerbung;
