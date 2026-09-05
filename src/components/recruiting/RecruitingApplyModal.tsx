import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";
import PersosModal from "@/components/ui/PersosModal";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import ThankYouModal from "@/components/ui/ThankYouModal";
import { trackEvent } from "@/lib/analytics";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import { BERUF_SLUG_ZU_BERUFSGRUPPE } from "@/lib/berufsgruppen";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import laraImg from "@/assets/team/lara.webp";
import { imgSrc } from "@/lib/imageHelper";

const schema = z.object({
  vorname: z.string().trim().min(1, "Vorname ist erforderlich").max(50),
  nachname: z.string().trim().min(1, "Nachname ist erforderlich").max(50),
  telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  datenschutz: z.literal(true, { errorMap: () => ({ message: "Bitte akzeptieren" }) }),
});

type FormData = z.infer<typeof schema>;

interface RecruitingApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  profession: string;
  displayName: string;
}

const RecruitingApplyModal = ({ isOpen, onClose, profession, displayName }: RecruitingApplyModalProps) => {
  const [thankYouOpen, setThankYouOpen] = useState(false);
  const tracking = useTrackingParams();

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const datenschutz = watch("datenschutz");

  const onSubmit = async (data: FormData) => {
    trackEvent("form_submit", { source: "recruiting_apply_modal", profession, ...tracking });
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
            { name: "berufsgruppe",  value: BERUF_SLUG_ZU_BERUFSGRUPPE[profession] || "" },
            { name: "message",   value: berufsgruppeNote(BERUF_SLUG_ZU_BERUFSGRUPPE[profession], `Von der Recruiting-Seite: ${profession}`) },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : "" },
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("recruiting_apply_modal"); return; }
    reset();
    onClose();
    pushFormSubmitSuccess({ form_id: "recruiting_apply" });
    window.location.href = "/bewerbung_gesendet";
  };

  return (
    <>
      <PersosModal
        isOpen={isOpen}
        onClose={onClose}
        title="Starte jetzt deine Karriere bei Persos"
        subtitle="3 Felder. 30 Sekunden. Fertig."
        accentColor="orange"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Hidden profession field */}
          <input type="hidden" value={profession} name="profession" />

          <div>
            <label htmlFor="ra-vorname" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
              Dein Vorname *
            </label>
            <Input
              id="ra-vorname"
              {...register("vorname")}
              placeholder="Dein Vorname"
              className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
            />
            {errors.vorname && <p className="text-xs text-red-500 mt-1">{errors.vorname.message}</p>}
          </div>

          <div>
            <label htmlFor="ra-nachname" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
              Dein Nachname *
            </label>
            <Input
              id="ra-nachname"
              {...register("nachname")}
              placeholder="Dein Nachname"
              className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
            />
            {errors.nachname && <p className="text-xs text-red-500 mt-1">{errors.nachname.message}</p>}
          </div>

          <div>
            <label htmlFor="ra-telefon" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
              Deine Telefonnummer *
            </label>
            <Input
              id="ra-telefon"
              type="tel"
              {...register("telefon")}
              placeholder="+49 ..."
              className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
            />
            {errors.telefon && <p className="text-xs text-red-500 mt-1">{errors.telefon.message}</p>}
          </div>

          <div>
            <label htmlFor="ra-email" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
              Deine E-Mail *
            </label>
            <Input
              id="ra-email"
              type="email"
              {...register("email")}
              placeholder="deine@email.de"
              className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
          </div>

          <div className="flex items-start gap-2.5">
            <Checkbox
              checked={datenschutz === true}
              onCheckedChange={(checked) => setValue("datenschutz", checked === true ? true : false as any)}
              className="mt-0.5"
            />
            <Label className="text-xs text-slate-500 leading-relaxed cursor-pointer">
              Ich akzeptiere die{" "}
              <a href="/datenschutz" className="text-sky-500 underline">Datenschutzerklärung</a> *
            </Label>
          </div>
          {errors.datenschutz && <p className="text-xs text-red-500">{errors.datenschutz.message}</p>}

          {/* Trust elements */}
          <div
            className="flex items-center gap-4 mt-4 mb-2 p-3 rounded-xl"
            style={{ background: "hsl(210,40%,98%)" }}
          >
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-orange-400" />
              <span className="text-[12px] font-heading font-semibold text-slate-600">30-Sekunden-Bewerbung</span>
            </div>
            <div className="flex items-center gap-1.5">
              <img src={imgSrc(laraImg)} alt="Lara" className="w-7 h-7 rounded-full object-cover border border-sky-200" loading="lazy" decoding="async" />
              <span className="text-[12px] font-heading font-semibold text-slate-600">Lara meldet sich persönlich</span>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <GradientButton variant="accent" className="w-full !h-12 !text-sm" type="submit">
              <Heart className="w-4 h-4" />
              Bewerbung jetzt absenden <ArrowRight className="w-4 h-4" />
            </GradientButton>
          </motion.div>
        </form>
      </PersosModal>

      <ThankYouModal
        isOpen={thankYouOpen}
        onClose={() => setThankYouOpen(false)}
        redirectTo={`/recruiting/${profession}`}
        redirectLabel="Zurück zur Seite"
      />
    </>
  );
};

export default RecruitingApplyModal;
