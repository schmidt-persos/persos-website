import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Phone, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import ThankYouModal from "@/components/ui/ThankYouModal";
import { trackEvent } from "@/lib/analytics";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import { HoneypotField, isBot } from "@/components/shared/HoneypotField";

const sidebarSchema = z.object({
  vorname: z.string().trim().min(1, "Vorname ist erforderlich").max(50),
  nachname: z.string().trim().max(50).optional().or(z.literal("")),
  telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte akzeptieren" }) }),
});

type SidebarFormData = z.infer<typeof sidebarSchema>;

interface JobSidebarFormProps {
  jobTitle: string;
  category: string;
}


const mapJobTitleToQualifikation = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes("its") || t.includes("intensiv")) return "FGKP ITS";
  if (t.includes("anästhesie") || t.includes("anaesthesie")) return "FGKP Anästhesie";
  if (t.includes("op-pflege") || t.includes("op pflege") || t.includes("ota")) return "OTA";
  if (t.includes("imc")) return "IMC";
  if (t.includes("gkkp") || t.includes("kinderkrank") || t.includes("kinderpflege")) return "GKKP";
  if (t.includes("fgkp") || t.includes("fachpfleger") || t.includes("fachpflegerin")) return "FGKP";
  if (t.includes("altenpflege") || t.includes("altenpfleger")) return "AP";
  if (t.includes("rettung") || t.includes("notfall") || t.includes("rettungssanitäter")) return "Rettungsdienst";
  if (t.includes("mfa") || t.includes("fachangestellte") || t.includes("medizinische")) return "MFA";
  if (t.includes("pflegehelfer") || t.includes("hilfskraft")) return "Pflegehelfer/in";
  if (t.includes("krankenpfleger") || t.includes("krankenschwester") || t.includes("gkp") || t.includes("gesundheits")) return "GKP";
  return title.replace(" (m/w/d)", "").trim();
};

const SLUG_TO_QUAL: Record<string, string> = {
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": "GKP",
  "job-als-examinierte-altenpfleger-in-ap": "AP",
  "job-als-krankenschwester-und-krankenpfleger": "GKP",
  "job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp": "GKKP",
  "job-als-ota-op-schwester": "OTA",
  "job-als-imc-intensiv-kraft": "FGKP IMC / ITS",
  "fgkp-geriatrie": "FGKP Geriatrie",
  "fgkp-gerontopsychiatrie": "FGKP Gerontopsychiatrie",
  "fgkp-imc": "FGKP IMC",
  "fgkp-its": "FGKP ITS",
  "fgkp-neurologie-rehabilitation": "FGKP Neurologie & Reha",
  "fgkp-notfallpflege": "FGKP Notfallpflege",
  "fgkp-onkologie": "FGKP Onkologie",
  "fgkp-op-pflege": "FGKP OP-Pflege",
  "fgkp-palliativ-hospiz": "FGKP Palliativ & Hospiz",
  "fgkp-psychiatrie": "FGKP Psychiatrie",
  "fgkp-rehabilitation-langzeit": "FGKP Reha / Langzeit",
  "fgkp-stroke-unit": "FGKP Stroke Unit",
  "gkkp-anaesthesie": "GKKP Anästhesie",
  "gkkp-imc": "GKKP IMC",
  "gkkp-its-erwachsene": "GKKP ITS",
  "job-als-einzelbetreuer-in-sitzwache": "Einzelbetreuer/in",
  "job-als-stationsassistent-in-stat": "Stationsassistent/in",
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": "APH / KPH",
  "job-als-pflegefachassistent-in": "Pflegefachassistent/in",
  "job-als-pflegehelfer-in-ph": "Pflegehelfer/in",
  "job-als-rettungssanitaeter-in": "Rettungssanitäter/in",
  "job-als-rettungsassistent-in-bzw-notfallsanitaeter-in": "Notfallsanitäter/in",
  "medizinische-fachangestellte-mfa": "MFA",
  "job-als-sozialassistent-in": "Sozialassistent/in",
  "job-in-wachkoma-beatmung": "Wachkoma & Beatmung",
  "buchhaltung-sachbearbeitung": "Buchhaltung",
  "intern-bei-persos-personalmanagement": "HR & Officemanagement",
};

const getQualifikation = (title: string): string => {
  if (typeof window !== "undefined") {
    const parts = window.location.pathname.split("/jobs/");
    const slug = parts[1] ? parts[1].replace(/\/$/, "") : "";
    if (slug && SLUG_TO_QUAL[slug]) return SLUG_TO_QUAL[slug];
  }
  return title.replace(" (m/w/d)", "").trim();
};

const JobSidebarForm = ({ jobTitle, category }: JobSidebarFormProps) => {
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const tracking = useTrackingParams();
  const formStarted = useRef(false);

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<SidebarFormData>({
    resolver: zodResolver(sidebarSchema),
  });

  const datenschutz = watch("datenschutz");

  const handleFormStart = () => {
    if (!formStarted.current) {
      formStarted.current = true;
      trackEvent("form_start", { label: jobTitle, category: "job_application" });
    }
  };

  const onSubmit = async (data: SidebarFormData) => {
    trackEvent("form_submit", { label: jobTitle, category: "job_application", ...tracking });
    let gesendet = true;
    try {
      const res = await fetch("https://api.hsforms.com/submissions/v3/integration/submit/26928242/d071da07-8431-47a8-a70a-176478604cd4", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "firstname", value: data.vorname },
            { name: "phone",     value: data.telefon },
            { name: "email",     value: data.email },
            { name: "berufsgruppe",  value: mapJobTitleToQualifikation(jobTitle) },
            { name: "message",   value: berufsgruppeNote(mapJobTitleToQualifikation(jobTitle), `Job: ${jobTitle}`) },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : "" },
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("job_sidebar_form"); return; }
    reset();
    formStarted.current = false;
    pushFormSubmitSuccess({ form_id: "job_sidebar_form", berufsgruppe: mapJobTitleToQualifikation(jobTitle), job_slug: typeof window !== "undefined" ? window.location.pathname.split("/jobs/")[1]?.replace(/\/$/, "") : undefined });
    window.location.href = "/bewerbung_gesendet";
  };

  const onError = () => {
    trackEvent("form_error", { label: jobTitle, category: "job_application" });
  };

  return (
    <>
      <div className="md:sticky md:top-28">
        <div
          className="relative bg-white overflow-hidden"
          style={{
            borderRadius: "20px",
            padding: "28px",
            boxShadow: "0 16px 48px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.05)",
          }}
        >
          {/* Brand accent line */}
          <div
            className="absolute top-0 left-0 right-0"
            style={{
              height: "4px",
              background: "linear-gradient(90deg, hsl(198,93%,60%) 0%, hsl(217,91%,60%) 50%, hsl(27,96%,61%) 100%)",
              borderRadius: "20px 20px 0 0",
            }}
          />

          <div className="mb-5">
            <span className="badge-orange mb-2 inline-flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              30-Sekunden-Bewerbung
            </span>
            <h3 className="font-heading font-bold text-xl text-slate-900 mt-2">
              Jetzt in 30 Sekunden bewerben
            </h3>
            <p className="text-[13px] text-slate-500 mt-1">{jobTitle.replace(" (m/w/d)", "")} • {category}</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit, onError)} onChange={handleFormStart} className="space-y-4">
            <div>
              <label htmlFor="sb-vorname" className="persos-form-label">Dein Vorname *</label>
              <Input
                id="sb-vorname"
                aria-describedby="sb-vorname-err"
                {...register("vorname")}
                placeholder="Dein Vorname"
                className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.vorname && <p id="sb-vorname-err" className="text-xs text-red-500 mt-1">{errors.vorname.message}</p>}
            </div>
            <div>
              <label htmlFor="sb-telefon" className="persos-form-label">Deine Telefonnummer *</label>
              <Input
                id="sb-telefon"
                type="tel"
                aria-describedby="sb-telefon-err"
                {...register("telefon")}
                placeholder="+49 ..."
                className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.telefon && <p id="sb-telefon-err" className="text-xs text-red-500 mt-1">{errors.telefon.message}</p>}
            </div>
            <div>
              <label htmlFor="sb-email" className="persos-form-label">Deine E-Mail *</label>
              <Input
                id="sb-email"
                type="email"
                aria-describedby="sb-email-err"
                {...register("email")}
                placeholder="deine@email.de"
                className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.email && <p id="sb-email-err" className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div className="flex items-start gap-2.5">
              <Checkbox
                id="sb-datenschutz"
                checked={datenschutz === true}
                onCheckedChange={(checked) => setValue("datenschutz", checked === true ? true : false as any)}
                className="mt-0.5"
              />
              <Label htmlFor="sb-datenschutz" className="text-xs text-slate-500 leading-relaxed cursor-pointer">
                Ich akzeptiere die{" "}
                <a href="/datenschutz" className="text-sky-500 underline">Datenschutzerklärung</a> *
              </Label>
            </div>
            {errors.datenschutz && <p className="text-xs text-red-500">{errors.datenschutz.message}</p>}

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <GradientButton variant="primary" className="w-full !h-12 !text-sm" type="submit">
                <Heart className="w-4 h-4" />
                Auf diese Stelle bewerben <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </motion.div>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 text-center">
            <span className="text-xs text-slate-500">Oder direkt anrufen:</span>
            <a href="tel:+4930208475040" className="flex items-center justify-center gap-1.5 mt-1 text-sky-500 font-heading font-semibold text-sm hover:text-sky-600 transition-colors">
              <Phone className="w-3.5 h-3.5" /> +49 30 208 475 040
            </a>
          </div>

          {/* Quiz-Link */}
          <a href="/quiz"
            className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-[13px] font-heading font-semibold text-slate-500 border border-slate-200 hover:border-sky-300 hover:text-sky-600 hover:bg-sky-50/50 transition-all duration-200 group">
            <span className="text-base">💡</span>
            Erst Vorteilsprofil berechnen
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
          </a>
        </div>
      </div>

      <ThankYouModal isOpen={thankYouOpen} onClose={() => setThankYouOpen(false)} redirectTo="/pflegekraefte#jobs" redirectLabel="Ähnliche Jobs ansehen →" />
    </>
  );
};

export default JobSidebarForm;
