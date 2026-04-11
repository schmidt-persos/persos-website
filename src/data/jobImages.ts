// Mapping aller Job-Slugs zu lokalen Hero-Fotos
import einzelbetreuerSeniorImg from "@/assets/jobs/einzelbetreuer-senior.webp";
import stationSchreibtImg from "@/assets/jobs/station-schreibt.webp";
import pflegekraefteOutdoorImg from "@/assets/jobs/pflegekraefte-outdoor.webp";
import pflegekraftMappeImg from "@/assets/jobs/pflegekraft-mappe.webp";
import fachkraefteStationImg from "@/assets/jobs/fachkraefte-station.webp";
import krankenpflegerImg from "@/assets/jobs/krankenpfleger.webp";
import altenpflegeImg from "@/assets/jobs/altenpflege.webp";
import pflegerBlauKlemmbrettImg from "@/assets/jobs/pfleger-blau-klemmbrett.webp";
import fachkraefteGkpImg from "@/assets/jobs/fachkraefte-gkp.webp";
import opChirurgieImg from "@/assets/jobs/op-chirurgie.webp";
import intensivpflegeImg from "@/assets/jobs/intensivpflege.webp";
import intensivBeatmungImg from "@/assets/jobs/intensiv-beatmung.webp";
import intensivPflegeFrauImg from "@/assets/jobs/intensiv-pflege-frau.webp";
import kinderkrankenpflegeHeroImg from "@/assets/jobs/kinderkrankenpflege-hero.webp";
import officeAdminImg from "@/assets/jobs/office-admin.webp";
import bewerbungPersosImg from "@/assets/jobs/bewerbung-persos.webp";

// FGKP-Fotos (Fachweiterbildung)
import fgkpGeriatrieImg from "@/assets/jobs/fgkp-geriatrie.webp";
import fgkpGerontopsychiatrieImg from "@/assets/jobs/fgkp-gerontopsychiatrie.webp";
import fgkpImcImg from "@/assets/jobs/fgkp-imc.webp";
import fgkpItsImg from "@/assets/jobs/fgkp-its.webp";
import fgkpNeurologieRehabilitationImg from "@/assets/jobs/fgkp-neurologie-rehabilitation.webp";
import fgkpNotfallpflegeImg from "@/assets/jobs/fgkp-notfallpflege.webp";
import fgkpOnkologieImg from "@/assets/jobs/fgkp-onkologie.webp";
import fgkpOpPflegeImg from "@/assets/jobs/fgkp-op-pflege.webp";
import fgkpPalliativHospizImg from "@/assets/jobs/fgkp-palliativ-hospiz.webp";
import fgkpPsychiatrieImg from "@/assets/jobs/fgkp-psychiatrie.webp";
import fgkpRehabilitationLangzeitImg from "@/assets/jobs/fgkp-rehabilitation-langzeit.webp";
import fgkpStrokeUnitImg from "@/assets/jobs/fgkp-stroke-unit.webp";

// GKKP-Fotos (Kinderkrankenpflege-Spezialisierung)
import gkkpAnaesthesieImg from "@/assets/jobs/gkkp-anaesthesie.webp";
import gkkpImcImg from "@/assets/jobs/gkkp-imc.webp";
import gkkpItsErwachseneImg from "@/assets/jobs/gkkp-its-erwachsene.webp";

export const jobHeroImages: Record<string, string> = {
  // Hilfskräfte
  "job-als-einzelbetreuer-in-sitzwache": einzelbetreuerSeniorImg,
  "job-als-stationsassistent-in-stat": stationSchreibtImg,
  "job-als-pflegehelfer-in-ph": pflegekraefteOutdoorImg,
  "job-als-alten-und-krankenpflegehelfer-in-aph-kph": pflegekraftMappeImg,
  "job-als-pflegefachassistent-in": pflegekraftMappeImg,

  // Sozialassistenz
  "job-als-sozialassistent-in": pflegekraftMappeImg,

  // Rettungskräfte
  "job-als-rettungssanitaeter-in": fachkraefteStationImg,
  "job-als-rettungsassistent-in-bzw-notfallsanitaeter-in": krankenpflegerImg,

  // Fachkräfte
  "job-als-examinierte-altenpfleger-in-ap": altenpflegeImg,
  "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp": pflegerBlauKlemmbrettImg,
  "job-als-krankenschwester-und-krankenpfleger": fachkraefteGkpImg,

  // Fachkräfte mit Weiterbildung
  "job-als-ota-op-schwester": opChirurgieImg,
  "job-als-imc-intensiv-kraft": intensivpflegeImg,
  "job-in-wachkoma-beatmung": intensivBeatmungImg,
  "job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp": kinderkrankenpflegeHeroImg,

  // MFA
  "medizinische-fachangestellte-mfa": stationSchreibtImg,

  // Administrative
  "buchhaltung-sachbearbeitung": officeAdminImg,

  // Intern
  "intern-bei-persos-personalmanagement": bewerbungPersosImg,

  // FGKP (Fachweiterbildung)
  "fgkp-geriatrie": fgkpGeriatrieImg,
  "fgkp-gerontopsychiatrie": fgkpGerontopsychiatrieImg,
  "fgkp-imc": fgkpImcImg,
  "fgkp-its": fgkpItsImg,
  "fgkp-neurologie-rehabilitation": fgkpNeurologieRehabilitationImg,
  "fgkp-notfallpflege": fgkpNotfallpflegeImg,
  "fgkp-onkologie": fgkpOnkologieImg,
  "fgkp-op-pflege": fgkpOpPflegeImg,
  "fgkp-palliativ-hospiz": fgkpPalliativHospizImg,
  "fgkp-psychiatrie": fgkpPsychiatrieImg,
  "fgkp-rehabilitation-langzeit": fgkpRehabilitationLangzeitImg,
  "fgkp-stroke-unit": fgkpStrokeUnitImg,

  // GKKP (Kinderkrankenpflege-Spezialisierung)
  "gkkp-anaesthesie": gkkpAnaesthesieImg,
  "gkkp-imc": gkkpImcImg,
  "gkkp-its-erwachsene": gkkpItsErwachseneImg,
};
