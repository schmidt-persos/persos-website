// Seiten, die am 14.10.2026 auf Wunsch der Geschaeftsfuehrung entfernt wurden.
// Der vollstaendige alte Stand liegt auf dem Zweig `old-pages/alte-seiten` (8ff85ab).
// Jede Adresse hier braucht eine 308-Weiterleitung in vercel.json (mit und ohne
// Schraegstrich am Ende); gate-seo Punkt 10 prueft das und dass nichts mehr auf sie verlinkt.
export const ENTFERNT: Record<string, string> = {
  "/recruiting/gesundheits-und-krankenpfleger": "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp/",
  "/recruiting/altenpfleger": "/jobs/job-als-examinierte-altenpfleger-in-ap/",
  "/recruiting/rettungssanitaeter": "/jobs/job-als-rettungssanitaeter-in/",
  "/jobs/job-als-imc-intensiv-kraft": "/jobs/fgkp-imc/",
  "/jobs/gkkp-imc": "/jobs/fgkp-imc/",
  "/jobs/gkkp-its-erwachsene": "/jobs/fgkp-its/",
  "/jobs/gkkp-anaesthesie": "/pflegekraefte/",
  "/jobs/job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp": "/pflegekraefte/",
  "/jobs/job-in-wachkoma-beatmung": "/pflegekraefte/",
  "/jobs/job-als-rettungsassistent-in-bzw-notfallsanitaeter-in": "/jobs/job-als-rettungssanitaeter-in/",
  "/jobs/buchhaltung-sachbearbeitung": "/ueber-uns/",
  "/jobs/intern-bei-persos-personalmanagement": "/ueber-uns/",
};
