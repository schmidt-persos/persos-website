import { bisZu, WERT } from "@/data/gehaelter";
import fachkraefteGkpImg from "@/assets/jobs/fachkraefte-gkp.webp";
import pflegekraefteOutdoorImg from "@/assets/jobs/pflegekraefte-outdoor.webp";
import intensivBeatmungImg from "@/assets/jobs/intensiv-beatmung.webp";
import pflegerBlauKlemmbrettImg from "@/assets/jobs/pfleger-blau-klemmbrett.webp";
import einzelbetreuerSeniorImg from "@/assets/jobs/einzelbetreuer-senior.webp";
import altenpflegeImg from "@/assets/jobs/altenpflege.webp";
import krankenpflegerImg from "@/assets/jobs/krankenpfleger.webp";
import opChirurgieImg from "@/assets/jobs/op-chirurgie.webp";
import intensivPflegeFrauImg from "@/assets/jobs/intensiv-pflege-frau.webp";
import stationSchreibtImg from "@/assets/jobs/station-schreibt.webp";
import fachkraefteStationImg from "@/assets/jobs/fachkraefte-station.webp";
import pflegekraftMappeImg from "@/assets/jobs/pflegekraft-mappe.webp";
import intensivpflegeImg from "@/assets/jobs/intensivpflege.webp";

// GKP Task-Illustrationen
import taskPatientenversorgungImg from "@/assets/tasks/patientenversorgung.webp";
import taskMedikamentenImg from "@/assets/tasks/medikamentenmanagement.webp";
import taskDokumentationImg from "@/assets/tasks/pflegedokumentation.webp";
import taskVitalzeichenImg from "@/assets/tasks/vitalzeichen.webp";
import taskTeamarbeitImg from "@/assets/tasks/teamarbeit.webp";
import taskHygieneImg from "@/assets/tasks/hygiene.webp";
// Altenpflege Task Images
import taskGrundpflegeImg from "@/assets/tasks/grundpflege-betreuung.webp";
import taskMedikamenteAltenpflegeImg from "@/assets/tasks/medikamente-altenpflege.webp";
import taskPflegeplanungImg from "@/assets/tasks/pflegeplanung-dokumentation.webp";
import taskAngehoerigenImg from "@/assets/tasks/angehoerigenkommunikation.webp";
import taskAktivierungImg from "@/assets/tasks/aktivierung-alltag.webp";
import taskHygieneProphylaxeImg from "@/assets/tasks/hygiene-prophylaxe.webp";
// Rettung Task Images
import taskNotfalleinsatzImg from "@/assets/tasks/notfalleinsatz.webp";
import taskKrankentransportImg from "@/assets/tasks/krankentransport.webp";
import taskVitalzeichenRettungImg from "@/assets/tasks/vitalzeichen-rettung.webp";
import taskEinsatzdokumentationImg from "@/assets/tasks/einsatzdokumentation.webp";
import taskFahrzeugPflegeImg from "@/assets/tasks/fahrzeug-geraetepflege.webp";
import taskTeamarbeitRettungImg from "@/assets/tasks/teamarbeit-rettung.webp";

export interface BenefitItem {
  icon: "money" | "sun" | "user" | "briefcase" | "car";
  title: string;
  subtitle: string;
  description: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface TaskItem {
  icon: string;
  title: string;
  description: string;
  image: string;
}

export interface RecruitingPageData {
  profession: string;
  displayName: string;
  heroH1: string;
  heroSub: string;
  heroIntro: string;
  heroImages: string[];
  salary: string;
  salaryDetail: string;
  jobIntroText: string;
  tasks: TaskItem[];
  requirements: string[];
  benefits: BenefitItem[];
  faqs: FAQItem[];
}

export const recruitingPages: RecruitingPageData[] = [
  {
    profession: "gesundheits-und-krankenpfleger",
    displayName: "Gesundheits- & Krankenpfleger/in",
    heroH1: "Dein Talent verdient mehr als Durchschnitt.",
    heroSub: "Gesundheits- und Krankenpflege in Berlin – mit außertariflicher Bezahlung, echten Benefits und einem Team, das dich kennt.",
    heroIntro: "Wir suchen dich: eine examinierte Pflegefachkraft mit Herz, Verstand und dem Wunsch nach fairen Bedingungen.",
    heroImages: [intensivBeatmungImg],
    salary: `${bisZu(WERT.gkp)} pro Stunde`,
    salaryDetail: "zzgl. Nacht-, Sonn- & Feiertagszuschläge",
    salaryNote: "Im Bereich ITS/OP sogar noch mehr",
    jobIntroText: "Als Gesundheits- und Krankenpfleger/in bei Persos übernimmst du verantwortungsvolle Aufgaben in renommierten Berliner Kliniken und Einrichtungen. Du arbeitest auf Station, in der Notaufnahme oder im OP-Bereich – je nach deiner Erfahrung und deinen Wünschen. Wir matchen dich mit dem Einsatzort, der zu dir passt. Kein Blindflug, kein Zufall.",
    tasks: [
      { icon: "Stethoscope", title: "Patientenversorgung", description: "Du übernimmst die ganzheitliche pflegerische Versorgung deiner Patienten auf Station – von der Aufnahme bis zur Entlassung. Dazu gehören die Grundpflege, Wundversorgung, Infusionstherapie und die enge Abstimmung mit dem ärztlichen Team. Dein Einsatzbereich richtet sich nach deiner Erfahrung und deinen Wünschen.", image: taskPatientenversorgungImg },
      { icon: "Pill", title: "Medikamentenmanagement", description: "Du bereitest Medikamente nach ärztlicher Anordnung vor, überprüfst Dosierungen und dokumentierst die Verabreichung lückenlos. Du bist die letzte Kontrollinstanz vor dem Patienten – Sorgfalt und Fachwissen sind hier dein tägliches Werkzeug.", image: taskMedikamentenImg },
      { icon: "ClipboardList", title: "Pflegedokumentation", description: "Alle pflegerischen Maßnahmen dokumentierst du digital und nach aktuellem pflegewissenschaftlichem Standard. Du arbeitest mit modernen Dokumentationssystemen und sorgst dafür, dass Übergaben reibungslos funktionieren.", image: taskDokumentationImg },
      { icon: "HeartPulse", title: "Vitalzeichen & Monitoring", description: "Blutdruck, Puls, Sauerstoffsättigung, Temperatur – du erfasst und bewertest alle relevanten Vitalparameter. Bei Auffälligkeiten reagierst du eigenständig und informierst das ärztliche Team.", image: taskVitalzeichenImg },
      { icon: "Users", title: "Interdisziplinäre Zusammenarbeit", description: "Pflege ist Teamarbeit: Du stimmst dich täglich mit Ärztinnen und Ärzten, Physiotherapeuten, Logopädinnen und dem Sozialdienst ab. Gemeinsam sorgt ihr für die bestmögliche Versorgung eurer Patienten.", image: taskTeamarbeitImg },
      { icon: "ShieldPlus", title: "Hygiene & Qualität", description: "Du setzt Hygienerichtlinien konsequent um – von der Händedesinfektion bis zur Aufbereitung von Medizinprodukten. Darüber hinaus bringst du dich aktiv in die Qualitätssicherung und interne Audits ein.", image: taskHygieneImg },
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Gesundheits- und Krankenpfleger/in oder Pflegefachfrau/-mann",
      "Berufserlaubnis in Deutschland",
      "Teamfähigkeit und Empathie im Umgang mit Patienten",
      "Bereitschaft zur Schichtarbeit (flexible Modelle möglich)",
      "Gute Deutschkenntnisse (mind. B2)",
    ],
    benefits: [
      { icon: "money", title: `${bisZu(WERT.gkp)}* + Zuschläge`, subtitle: "Im Bereich ITS/OP sogar noch mehr.", description: "Außertarifliche Bezahlung ab dem ersten Tag. Dazu Nacht-, Sonn- und Feiertagszuschläge, die sich wirklich lohnen. *Je nach Qualifikation, Erfahrung und Einsatzbereich." },
      { icon: "sun", title: "Bis zu 32 Urlaubstage", subtitle: "Erholung ist kein Luxus.", description: "Mehr Urlaub als im Tarifvertrag – damit du wirklich abschalten kannst, bevor der nächste Einsatz beginnt." },
      { icon: "user", title: "Dein Dienstplan, deine Regeln", subtitle: "Maximale Flexibilität, null Zwang.", description: "Du sagst uns, wann du arbeiten willst. Wir finden den Einsatz, der dazu passt. Kein aufgezwungener Dienstplan, kein schlechtes Gewissen." },
      { icon: "briefcase", title: "Festanstellung möglich", subtitle: "Perspektive von Anfang an.", description: "Eine Übernahme in eine Festanstellung ist möglich und wird aktiv angestrebt – nach einer erfolgreichen Zusammenarbeit." },
      { icon: "car", title: "Fahrtkostenübernahme*", subtitle: "BVG-Abo bei Vollzeit.", description: "Bei Vollzeit (151,67 Std./Monat) übernehmen wir das BVG-Abo vollständig. Bei weniger Stunden anteilig." },
    ],
    faqs: [
      { q: "Was verdiene ich als GKP bei Persos?", a: "Außertarifliche Bezahlung plus alle Zuschläge für Nacht-, Sonn- und Feiertagsarbeit. Die Höhe richtet sich nach Qualifikation, Erfahrung und Einsatzbereich; den Höchstwert nennt jede Stellenseite." },
      { q: "Kann ich meinen Dienstplan selbst bestimmen?", a: "Du gibst uns deinen Wunschdienstplan – wir kümmern uns um passende Einsätze." },
      { q: "Wie schnell kann ich anfangen?", a: "In der Regel innerhalb von 48 Stunden nach deinem persönlichen Gespräch mit Lara. Wir kümmern uns um alles." },
      { q: "In welchen Einrichtungen werde ich eingesetzt?", a: "Wir arbeiten mit Berlins führenden Kliniken, Krankenhäusern und Pflegeeinrichtungen zusammen. Du kannst mitentscheiden, wo du arbeiten möchtest." },
      { q: "Was kostet mich die Vermittlung?", a: "Für dich als Pflegekraft ist unser gesamter Service komplett kostenlos – immer." },
      { q: "Brauche ich bestimmte Qualifikationen?", a: "Du brauchst eine abgeschlossene Ausbildung als GKP oder Pflegefachfrau/-mann und eine Berufserlaubnis in Deutschland. Berufserfahrung ist ein Plus, aber kein Muss." },
      { q: "Bekomme ich einen unbefristeten Vertrag?", a: "Ein unbefristeter Vertrag ab Tag 1 ist möglich. Sprich einfach unser Team bei Persos darauf an." },
    ],
  },
  {
    profession: "altenpfleger",
    displayName: "Altenpfleger/in",
    heroH1: "Du gibst alles für deine Bewohner – wir geben alles für dich.",
    heroSub: "Altenpflege mit Wertschätzung: außertarifliches Gehalt, maximal flexible Dienstpläne und ein Team, das zuhört.",
    heroIntro: "Wir suchen examinierte Altenpfleger/innen, die mehr wollen als den Standard.",
    heroImages: [pflegekraefteOutdoorImg],
    salary: `${bisZu(WERT.ap)} pro Stunde`,
    salaryDetail: "zzgl. Nacht-, Sonn- & Feiertagszuschläge",
    jobIntroText: "Als Altenpfleger/in bei Persos betreust du Seniorinnen und Senioren in Berliner Pflegeheimen, Seniorenresidenzen und in der ambulanten Pflege. Du bist ihre Vertrauensperson, ihr Anker im Alltag. Ob Grundpflege, Medikamentengabe oder einfach ein gutes Gespräch – bei uns stehst du im Mittelpunkt, nicht die Bürokratie.",
    tasks: [
      { icon: "Heart", title: "Grundpflege & Betreuung", description: "Du unterstützt Seniorinnen und Senioren bei der täglichen Körperpflege, Ernährung und Mobilität – immer mit Würde, Geduld und Empathie. Jeder Mensch ist anders, und du gehst individuell auf die Bedürfnisse deiner Bewohner ein.", image: taskGrundpflegeImg },
      { icon: "Pill", title: "Medikamentenmanagement", description: "Du bereitest Medikamente nach ärztlicher Verordnung vor und verabreichst sie zuverlässig. Die korrekte Dokumentation und das Monitoring von Wechselwirkungen gehören zu deinem Alltag.", image: taskMedikamenteAltenpflegeImg },
      { icon: "ClipboardList", title: "Pflegeplanung & Dokumentation", description: "Du erstellst und aktualisierst individuelle Pflegepläne, die auf die Bedürfnisse jedes einzelnen Bewohners zugeschnitten sind. Alle Maßnahmen dokumentierst du digital und transparent.", image: taskPflegeplanungImg },
      { icon: "MessageCircle", title: "Angehörigenkommunikation", description: "Du führst einfühlsame Gespräche mit Angehörigen, berätst sie zu Pflegeverläufen und bist eine verlässliche Ansprechperson. Dein Kommunikationsgeschick schafft Vertrauen und Sicherheit.", image: taskAngehoerigenImg },
      { icon: "Activity", title: "Aktivierung & Alltagsgestaltung", description: "Du planst und führst Beschäftigungsangebote durch, die die kognitive und körperliche Fitness fördern. Von Gedächtnistraining über Spaziergänge bis hin zu gemeinsamen Aktivitäten – du bereicherst den Alltag deiner Bewohner.", image: taskAktivierungImg },
      { icon: "ShieldPlus", title: "Hygiene & Prophylaxe", description: "Du setzt prophylaktische Maßnahmen wie Dekubitusprophylaxe und Sturzprävention konsequent um. Hygienestandards werden von dir zuverlässig eingehalten und aktiv weiterentwickelt.", image: taskHygieneProphylaxeImg },
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Altenpfleger/in oder Pflegefachfrau/-mann",
      "Berufserlaubnis in Deutschland",
      "Einfühlungsvermögen und Geduld im Umgang mit älteren Menschen",
      "Bereitschaft zur Schichtarbeit (flexible Modelle möglich)",
      "Gute Deutschkenntnisse (mind. B2)",
    ],
    benefits: [
      { icon: "money", title: `${bisZu(WERT.ap)}* + Zuschläge`, subtitle: "Top-Verdienst in der Altenpflege.", description: "Außertarifliche Bezahlung ab dem ersten Tag. Dazu Nacht-, Sonn- und Feiertagszuschläge, die sich wirklich lohnen." },
      { icon: "sun", title: "Bis zu 32 Urlaubstage", subtitle: "Erholung ist kein Luxus.", description: "Mehr Urlaub als im Tarifvertrag – damit du wirklich abschalten kannst, bevor der nächste Einsatz beginnt." },
      { icon: "user", title: "Dein Dienstplan, deine Regeln", subtitle: "Maximale Flexibilität, null Zwang.", description: "Du sagst uns, wann du arbeiten willst. Wir finden den Einsatz, der dazu passt. Kein aufgezwungener Dienstplan." },
      { icon: "briefcase", title: "Festanstellung möglich", subtitle: "Perspektive von Anfang an.", description: "Eine Übernahme in eine Festanstellung ist möglich und wird aktiv angestrebt – nach einer erfolgreichen Zusammenarbeit." },
      { icon: "car", title: "Fahrtkostenübernahme*", subtitle: "BVG-Abo bei Vollzeit.", description: "Bei Vollzeit (151,67 Std./Monat) übernehmen wir das BVG-Abo vollständig. Bei weniger Stunden anteilig." },
    ],
    faqs: [
      { q: "Was verdiene ich in der Altenpflege bei Persos?", a: "Außertarifliche Bezahlung plus alle Zuschläge für Nacht-, Sonn- und Feiertagsarbeit. Die Höhe richtet sich nach Qualifikation, Erfahrung und Einsatzbereich; den Höchstwert nennt jede Stellenseite." },
      { q: "Kann ich meinen Dienstplan selbst bestimmen?", a: "Du gibst uns deinen Wunschdienstplan – wir kümmern uns um passende Einsätze." },
      { q: "Wie schnell kann ich anfangen?", a: "In der Regel innerhalb von 48 Stunden nach deinem persönlichen Gespräch mit Lara." },
      { q: "In welchen Einrichtungen werde ich eingesetzt?", a: "Berliner Pflegeheime, Seniorenresidenzen und ambulante Pflegedienste. Du kannst mitentscheiden." },
      { q: "Was kostet mich die Vermittlung?", a: "Für dich ist unser gesamter Service komplett kostenlos – immer." },
      { q: "Brauche ich bestimmte Qualifikationen?", a: "Du brauchst eine abgeschlossene Ausbildung in der Altenpflege und eine Berufserlaubnis in Deutschland. Berufserfahrung ist ein Plus, aber kein Muss." },
      { q: "Bekomme ich einen unbefristeten Vertrag?", a: "Ein unbefristeter Vertrag ab Tag 1 ist möglich. Sprich einfach unser Team bei Persos darauf an." },
    ],
  },
  {
    profession: "rettungssanitaeter",
    displayName: "Rettungssanitäter/in",
    heroH1: "Jede Sekunde zählt – und jede Pflegekraft verdient Respekt.",
    heroSub: "Rettungsdienst in Berlin mit außertariflicher Bezahlung, planbaren Schichten und einem Arbeitgeber, der deine Leistung wertschätzt.",
    heroIntro: "Wir suchen Rettungssanitäter/innen mit Nervenstärke, Teamgeist und dem Willen, Leben zu retten.",
    heroImages: [opChirurgieImg],
    salary: `${bisZu(WERT.rettung)} pro Stunde`,
    salaryDetail: "zzgl. Nacht-, Sonn- & Feiertagszuschläge",
    jobIntroText: "Als Rettungssanitäter/in bei Persos bist du im Einsatz, wenn es zählt: auf dem RTW, im KTW oder in der Notaufnahme. Du sicherst die präklinische Versorgung, unterstützt Notärzte und bist die erste Anlaufstelle für Patienten in Notsituationen. Bei uns bekommst du planbare Schichten und Top Bezahlung – damit du dich voll auf deinen Job konzentrieren kannst.",
    tasks: [
      { icon: "Siren", title: "Notfalleinsätze", description: "Du fährst zu Notfällen in ganz Berlin und versorgst Patienten professionell und schnell am Einsatzort. Ob Verkehrsunfall, Herzinfarkt oder Sturz – du behältst die Ruhe und handelst entschlossen.", image: taskNotfalleinsatzImg },
      { icon: "Ambulance", title: "Krankentransport", description: "Du beförderst Patienten sicher und einfühlsam im qualifizierten Krankentransport. Dabei überwachst du den Gesundheitszustand während der gesamten Fahrt und reagierst bei Veränderungen sofort.", image: taskKrankentransportImg },
      { icon: "HeartPulse", title: "Vitalzeichen & Erstversorgung", description: "Blutdruck, Puls, Sauerstoffsättigung – du erfasst alle relevanten Vitalparameter und führst lebensrettende Sofortmaßnahmen durch. Dein schnelles Handeln kann den Unterschied machen.", image: taskVitalzeichenRettungImg },
      { icon: "ClipboardList", title: "Einsatzdokumentation", description: "Jeden Einsatz dokumentierst du lückenlos nach aktuellen Standards. Deine Protokolle sind die Grundlage für die Weiterbehandlung in der Klinik und die interne Qualitätssicherung.", image: taskEinsatzdokumentationImg },
      { icon: "Wrench", title: "Fahrzeug & Gerätepflege", description: "Du überprüfst und pflegst Einsatzfahrzeuge, Defibrillatoren, Beatmungsgeräte und das gesamte medizinische Material. Ein einsatzbereites Fahrzeug kann Leben retten – dafür sorgst du.", image: taskFahrzeugPflegeImg },
      { icon: "Users", title: "Teamarbeit im Rettungsteam", description: "Du arbeitest eng mit Notärzten, der Leitstelle und dem Klinikpersonal zusammen. Klare Kommunikation und eingespieltes Teamwork sind im Rettungsdienst unverzichtbar.", image: taskTeamarbeitRettungImg },
    ],
    requirements: [
      "Abgeschlossene Ausbildung als Rettungssanitäter/in (mind. 520h)",
      "Führerschein Klasse C1 (wünschenswert)",
      "Belastbarkeit und Entscheidungsstärke unter Druck",
      "Teamfähigkeit und klare Kommunikation",
      "Gute Deutschkenntnisse (mind. B2)",
    ],
    benefits: [
      { icon: "money", title: `${bisZu(WERT.rettung)}* + Zuschläge`, subtitle: "Top Bezahlung für Lebensretter.", description: "Außertarifliche Bezahlung ab dem ersten Tag. Dazu Nacht-, Sonn- und Feiertagszuschläge, die sich wirklich lohnen." },
      { icon: "sun", title: "Bis zu 32 Urlaubstage", subtitle: "Erholung ist kein Luxus.", description: "Mehr Urlaub als im Tarifvertrag – damit du wirklich abschalten kannst." },
      { icon: "user", title: "Planbare Schichten", subtitle: "Maximale Flexibilität, null Zwang.", description: "Du sagst uns, wann du arbeiten willst. Wir finden den Einsatz, der dazu passt." },
      { icon: "briefcase", title: "Festanstellung möglich", subtitle: "Perspektive von Anfang an.", description: "Eine Übernahme in eine Festanstellung ist möglich und wird aktiv angestrebt – nach einer erfolgreichen Zusammenarbeit." },
      { icon: "car", title: "Fahrtkostenübernahme*", subtitle: "BVG-Abo bei Vollzeit.", description: "Bei Vollzeit (151,67 Std./Monat) übernehmen wir das BVG-Abo vollständig. Bei weniger Stunden anteilig." },
    ],
    faqs: [
      { q: "Was verdiene ich als Rettungssanitäter bei Persos?", a: "Außertarifliche Bezahlung plus alle Zuschläge für Nacht-, Sonn- und Feiertagsarbeit. Die Höhe richtet sich nach Qualifikation, Erfahrung und Einsatzbereich; den Höchstwert nennt jede Stellenseite." },
      { q: "Kann ich meine Schichten selbst planen?", a: "Ja. Du gibst uns deine Verfügbarkeiten und wir finden passende Einsätze. Keine aufgezwungenen Schichten." },
      { q: "Wie schnell kann ich anfangen?", a: "In der Regel innerhalb von 48 Stunden nach deinem persönlichen Gespräch mit Lara." },
      { q: "Was kostet mich die Vermittlung?", a: "Für dich ist unser gesamter Service komplett kostenlos – immer." },
      { q: "Brauche ich bestimmte Qualifikationen?", a: "Du brauchst eine abgeschlossene Ausbildung als Rettungssanitäter (mind. 520h). Ein Führerschein Klasse C1 ist wünschenswert." },
      { q: "Bekomme ich einen unbefristeten Vertrag?", a: "Ein unbefristeter Vertrag ab Tag 1 ist möglich. Sprich einfach unser Team bei Persos darauf an." },
      { q: "Wo werde ich eingesetzt?", a: "In Berliner Rettungswachen, auf RTW und KTW, sowie in Notaufnahmen. Du kannst mitentscheiden." },
    ],
  },
];

export function getRecruitingData(profession: string): RecruitingPageData | null {
  return recruitingPages.find((p) => p.profession === profession) || null;
}
