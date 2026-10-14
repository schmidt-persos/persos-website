import { pushFormSubmitSuccess } from "@/lib/conversion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Heart, Check, Phone, Clock, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PersosModal from "@/components/ui/PersosModal";
import GradientButton from "@/components/ui/GradientButton";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trackEvent } from "@/lib/analytics";
import { berufsgruppeNote, meldeSendefehler } from "@/lib/hubspot";
import { BERUFSGRUPPEN } from "@/lib/berufsgruppen";
import { useTrackingParams } from "@/hooks/useTrackingParams";
import persosLogo from "@/assets/persos-logo.webp";
import { imgSrc } from "@/lib/imageHelper";

const quickApplySchema = z.object({
  vorname: z.string().trim().min(1, "Vorname ist erforderlich").max(50),
  nachname: z.string().trim().min(1, "Nachname ist erforderlich").max(50),
  telefon: z.string().trim().min(1, "Telefonnummer ist erforderlich").max(30),
  email: z.string().trim().email("Bitte gültige E-Mail eingeben").max(255),
  berufsgruppe: z.string().min(1, "Bitte Berufsgruppe wählen"),
  datenschutz: z.literal(true, {
    errorMap: () => ({ message: "Bitte akzeptieren" }),
  }),
});

type QuickApplyData = z.infer<typeof quickApplySchema>;



interface QuickApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const stepVariants = {
  enter: { opacity: 0, x: 30 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

const QuickApplyModal = ({ isOpen, onClose }: QuickApplyModalProps) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const tracking = useTrackingParams();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    trigger,
    formState: { errors },
  } = useForm<QuickApplyData>({
    resolver: zodResolver(quickApplySchema),
    defaultValues: { vorname: "", nachname: "", telefon: "", email: "", berufsgruppe: "", datenschutz: false as any },
  });

  const datenschutz = watch("datenschutz");

  const handleNext = async () => {
    const valid = await trigger(["vorname", "nachname", "telefon"]);
    if (valid) {
      trackEvent("form_start", { source: "quick_apply_modal", step: 1, ...tracking });
      setStep(2);
    }
  };

  const onSubmit = async (data: QuickApplyData) => {
    trackEvent("form_submit", { source: "quick_apply_modal", ...tracking });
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
            { name: "message",   value: berufsgruppeNote(data.berufsgruppe) },
            ...(tracking.gclid ? [{ name: "hs_google_click_id", value: tracking.gclid }] : []),

          ],
          context: { pageUri: typeof window !== "undefined" ? window.location.href : "", pageName: typeof window !== "undefined" ? window.location.href : ""},
        }),
      });
        if (!res.ok) throw new Error("HubSpot " + res.status);
    } catch (_) {
      gesendet = false;
    }
    if (!gesendet) { meldeSendefehler("quick_apply_modal"); return; }
    pushFormSubmitSuccess({ form_id: "quick_apply_modal", berufsgruppe: data.berufsgruppe });
    window.location.href = "/bewerbung_gesendet/";
  };

  const handleClose = () => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      reset();
      setStep(1);
    }, 300);
  };

  const handleViewJobs = () => {
    handleClose();
    window.location.href = "/pflegekraefte/#jobs";
  };

  const titles: Record<1 | 2 | 3, string> = {
    1: "Jetzt in 30 Sekunden bewerben",
    2: "Fast geschafft",
    3: "",
  };

  const subtitles: Record<1 | 2 | 3, string | undefined> = {
    1: "Nur zwei kurze Angaben.",
    2: "Nur noch zwei Angaben.",
    3: undefined,
  };

  return (
    <PersosModal
      isOpen={isOpen}
      onClose={handleClose}
      title={titles[step]}
      subtitle={subtitles[step]}
      accentColor="brand"
    >
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="qa-vorname" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
                Dein Vorname *
              </label>
              <Input
                id="qa-vorname"
                {...register("vorname")}
                placeholder="Dein Vorname"
                className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.vorname && (
                <p className="text-xs text-destructive mt-1">{errors.vorname.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="qa-nachname" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
                Dein Nachname *
              </label>
              <Input
                id="qa-nachname"
                {...register("nachname")}
                placeholder="Dein Nachname"
                className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.nachname && (
                <p className="text-xs text-destructive mt-1">{errors.nachname.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="qa-telefon" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
                Deine Telefonnummer *
              </label>
              <Input
                id="qa-telefon"
                type="tel"
                {...register("telefon")}
                placeholder="+49 ..."
                className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
              />
              {errors.telefon && (
                <p className="text-xs text-destructive mt-1">{errors.telefon.message}</p>
              )}
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">Für eine schnelle Rückmeldung gib bitte deine Telefonnummer an.</p>
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <GradientButton
                variant="primary"
                className="w-full !h-12 !text-sm"
                type="button"
                onClick={handleNext}
              >
                Weiter <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </motion.div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label htmlFor="qa-email" className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
                  Deine E-Mail *
                </label>
                <Input
                  id="qa-email"
                  type="email"
                  {...register("email")}
                  placeholder="deine@email.de"
                  className="mt-1 h-11 rounded-xl border-slate-200 text-[14px] focus:border-sky-400 focus:ring-[3px] focus:ring-sky-400/10 transition-all"
                />
              </div>

              <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2 leading-relaxed">
                Deutschkenntnisse mindestens B2 erforderlich / German language level B2 required
              </p>

              <div>
                <label className="text-[13px] font-heading font-semibold text-slate-700 mb-1 block">
                  Berufsgruppe auswählen
                </label>
                <Select value={watch("berufsgruppe") || ""} onValueChange={(val) => setValue("berufsgruppe", val)}>
                  <SelectTrigger aria-label="Berufsgruppe" className="h-11 rounded-xl border-slate-200 text-[14px]">
                    <SelectValue placeholder="Bitte auswählen" />
                  </SelectTrigger>
                  <SelectContent>
                    {BERUFSGRUPPEN.map((bg) => (
                      <SelectItem key={bg} value={bg}>
                        {bg}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.berufsgruppe && <p className="text-xs text-red-500 mt-1">{errors.berufsgruppe.message}</p>}
              </div>

              <div className="flex items-start gap-2.5">
                <Checkbox
                  checked={datenschutz === true}
                  onCheckedChange={(checked) =>
                    setValue("datenschutz", checked === true ? true : (false as any))
                  }
                  className="mt-0.5"
                />
                <Label className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                  Ich stimme der Verarbeitung meiner Daten zur Kontaktaufnahme gemäß{" "}
                  <a href="/datenschutz/" className="text-sky-500 underline">
                    Datenschutzerklärung
                  </a>{" "}
                  zu. *
                </Label>
              </div>
              {errors.datenschutz && (
                <p className="text-xs text-destructive">{errors.datenschutz.message}</p>
              )}

              <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <GradientButton variant="primary" className="w-full !h-12 !text-sm" type="submit">
                  <Heart className="w-4 h-4" />
                  Bewerbung absenden <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </motion.div>
            </form>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2 }}
            className="text-center space-y-5"
          >
            <img src={imgSrc(persosLogo)} alt="Persos Personal" className="h-10 mx-auto" />

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.15 }}
              className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto"
            >
              <Check className="w-7 h-7 text-green-600" strokeWidth={3} />
            </motion.div>

            <div>
              <h3 className="font-heading font-bold text-xl text-foreground">
                Bewerbung eingegangen
              </h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Du hast die richtige Entscheidung getroffen.
                <br />
                Du bist deiner Karriere bei Persos Personal einen Schritt näher.
              </p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Wir melden uns persönlich innerhalb von 24 Stunden.
              <br />
              Kurzes Telefonat, ca. 5 Minuten. Wir besprechen Einsatzorte und deine Wünsche.
            </p>

            <div className="bg-muted/50 rounded-xl p-4 space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3 h-3 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Warte auf unseren Anruf, WhatsApp oder unsere E-Mail.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-3 h-3 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Halte kurz deine Wunsch-Arbeitszeiten und Einsatzorte bereit.
                </p>
              </div>
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <GradientButton
                variant="primary"
                className="w-full !h-12 !text-sm"
                type="button"
                onClick={handleViewJobs}
              >
                Weitere Jobs ansehen <ArrowRight className="w-4 h-4" />
              </GradientButton>
            </motion.div>

            <p className="text-sm text-muted-foreground">
              Oder ruf uns direkt an:{" "}
              <a
                href="tel:+4930208475040"
                className="font-semibold text-primary underline"
              >
                +49 30 208 475 040
              </a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </PersosModal>
  );
};

export default QuickApplyModal;
