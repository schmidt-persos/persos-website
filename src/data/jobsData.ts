import {
  googleRatingClaim,
  googleRatingClaimShort,
  googleRatingClaimTeam,
  googleRatingClaimYou,
} from './reviewStats';

// Type definitions and categories (lines 1-105)

export type JobSkill = {
  icon: string;
  name: string;
  percentage: number;
  hint: string;
  priority: "required" | "important" | "bonus";
};

export type JobAufgabe = {
  icon: string;
  title: string;
  description: string;
};

export type JobData = {
  slug: string;
  title: string;
  shortTitle?: string;
  category: string;
  categorySlug: string;
  heroTagline: string;
  heroStats: string;
  introText: string;
  highlights: string[];
  expandableBenefits: string[];
  ctaText: string;
  benefitsIntro: string;
  aufgaben: JobAufgabe[];
  skills: JobSkill[];
  /** Beruf im Seitentitel (Google), wenn die gekuerzte Titel-Form unbrauchbar ist, z. B. "Notfallsanitäter/in". Fehlt: shortenJobTitle(title). */
  seoBeruf?: string;
  /** Beruf in der Meta-Description, wortwoertlich VOR " in Berlin" (inkl. "(m/w/d)", wo gewollt). Fehlt: title. */
  seoBerufLang?: string;
  /** Titel in Google Jobs (JobPosting.title), wenn seoBerufLang + "(m/w/d)" ueber 60 Zeichen laege. */
  jobsTitel?: string;
  /** Zusatz direkt nach "in Berlin" in der Meta-Description, z. B. ", mit oder ohne Basiskurs". */
  seoZusatz?: string;
  /** 2-4 kurze Vorteile (Kleinschreibung) fuer die Meta-Description. Jeder muss in highlights/expandableBenefits stehen. Fehlt: alte Description. */
  seoVorteile?: string[];
  /**
   * Veroeffentlichungsdatum der Stelle (ISO, YYYY-MM-DD). Wird im JobPosting-
   * Schema ausgegeben. BEWUSST als Datenfeld und nicht als new Date() beim
   * Build: ein mitwanderndes datePosted laesst alle Stellen bei jedem Deploy
   * taufrisch wirken — fuer Google for Jobs ein Manipulationssignal.
   * Nur anfassen, wenn eine Stelle tatsaechlich neu ausgeschrieben wird.
   */
  datePosted?: string;
  /**
   * Optionales Ablaufdatum. Bewusst meist leer: Persos schreibt die Berufsbilder
   * dauerhaft aus. Ein rollierendes validThrough waere schlicht falsch.
   */
  validThrough?: string;
  /**
   * false = Stelle ist besetzt oder pausiert. Die Seite bleibt erreichbar (nie 404,
   * sonst gehen Links und Rankings verloren), traegt aber kein JobPosting mehr.
   * Google verlangt, dass nicht mehr offene Stellen so verschwinden, sonst droht
   * eine manuelle Massnahme. Fehlt das Feld, gilt die Stelle als offen.
   */
  offen?: boolean;
  // Lohn je Stelle: NICHT hier, sondern in src/data/gehaelter.ts (eine Quelle fuer Seite und Schema).
  /**
   * Link auf die ausfuehrliche Berufsseite (Landingpage), unter dem Verguetungsblock.
   * Nur dort, wo es die Seite gibt; nie auf allen Stellen (sonst Vorlagen-Muster).
   * Auftrag 2026-10-08 Bereich 7: Hierarchie Pflegekraefte -> Beruf -> Stelle.
   */
  landingpage?: { href: string; text: string };
};

export type JobCategory = {
  slug: string;
  name: string;
  jobs: { slug: string; shortTitle: string }[];
};

export const jobCategories: JobCategory[] = [
  { slug: "fachkraefte", name: "Pflegefachkräfte (3-jährig examiniert)", jobs: [
    { slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", shortTitle: "Pflegefachmann/-frau" },
    { slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", shortTitle: "Gesundheits- & Krankenpfleger/in (GKP)" },
    { slug: "job-als-examinierte-altenpfleger-in-ap", shortTitle: "Altenpfleger/in (AP)" },
    { slug: "job-als-krankenschwester-und-krankenpfleger", shortTitle: "Krankenschwester/-pfleger (KS/KP)" },
  ]},
  { slug: "fachkraefte-wb", name: "Fachkräfte mit Spezialisierung", jobs: [
    { slug: "job-als-ota-op-schwester", shortTitle: "OTA / OP-Schwester/-pfleger" },
    { slug: "fgkp-its", shortTitle: "Fachkraft mit A&I Schein" },
  ]},
  { slug: "fgkp", name: "Fachweiterbildung (FGKP)", jobs: [
    { slug: "fgkp-geriatrie", shortTitle: "Geriatrie" },
    { slug: "fgkp-gerontopsychiatrie", shortTitle: "Gerontopsychiatrie" },
    { slug: "fgkp-imc", shortTitle: "IMC" },
    { slug: "fgkp-its", shortTitle: "ITS" },
    { slug: "fgkp-neurologie-rehabilitation", shortTitle: "Neurologie & Reha" },
    { slug: "fgkp-notfallpflege", shortTitle: "Notfallpflege (ZNA)" },
    { slug: "fgkp-onkologie", shortTitle: "Onkologie" },
    { slug: "fgkp-op-pflege", shortTitle: "OP-Pflege" },
    { slug: "fgkp-palliativ-hospiz", shortTitle: "Palliativ & Hospiz" },
    { slug: "fgkp-psychiatrie", shortTitle: "Psychiatrie" },
    { slug: "fgkp-rehabilitation-langzeit", shortTitle: "Reha / Langzeitpflege" },
    { slug: "fgkp-stroke-unit", shortTitle: "Stroke Unit" },
  ]},
  { slug: "fachkraefte-erfahrung", name: "Fachkräfte mit Erfahrung in:", jobs: [
    { slug: "job-als-ota-op-schwester", shortTitle: "Operationsdienst (OP)" },
    { slug: "fgkp-its", shortTitle: "Intensivstation (ITS)" },
    { slug: "job-als-rettungssanitaeter-in", shortTitle: "Zentrale Notaufnahme / Rettungsstelle (ZNA/RS)" },
    { slug: "fgkp-onkologie", shortTitle: "Fachpfleger/in für Onkologie" },
  ]},
  { slug: "hilfskraefte-ohne", name: "Pflegehilfskräfte", jobs: [
    { slug: "job-als-einzelbetreuer-in-sitzwache", shortTitle: "Einzelbetreuer/in – Sitzwache" },
    { slug: "job-als-stationsassistent-in-stat", shortTitle: "Stationsassistent/in" },
    { slug: "job-als-pflegehelfer-in-ph", shortTitle: "Pflegehilfskraft mit Basiskurs" },
    { slug: "job-als-pflegehelfer-in-ph", shortTitle: "Pflegehilfskraft ohne Basiskurs" },
  ]},
  { slug: "hilfskraefte", name: "Pflegehilfskräfte (1–1,5 jährig examiniert)", jobs: [
    { slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph", shortTitle: "APH / KPH" },
    { slug: "job-als-pflegefachassistent-in", shortTitle: "Pflegefachassistent/in" },
  ]},
  { slug: "rettungskraefte", name: "Rettungskräfte", jobs: [
    { slug: "job-als-rettungssanitaeter-in", shortTitle: "Rettungssanitäter/in (RS)" },
  ]},
  { slug: "mfa", name: "Medizinische Fachangestellte", jobs: [
    { slug: "medizinische-fachangestellte-mfa", shortTitle: "MFA / Arzthelfer/in" },
  ]},
  { slug: "sozialassistenz", name: "Soziale Berufe", jobs: [
    { slug: "job-als-sozialassistent-in", shortTitle: "Sozialassistent/in" },
  ]},
];

// Jobs data (lines 106-791)

export const jobsData: JobData[] = [
  // 1. Sozialassistent/in
  {
    slug: "job-als-sozialassistent-in",
    title: "Sozialassistent/in (m/w/d)",
    seoVorteile: ["überdurchschnittliche Bezahlung", "flexible Schichtplanung", "Urlaubs- und Weihnachtsgeld"],
    category: "Sozialassistenz",
    categorySlug: "sozialassistenz",
    heroTagline: "Menschen begleiten • Kreativ gestalten • Sinnvoll arbeiten",
    heroStats: "150+ Mitarbeiter bei Persos • Ø 4.7/5 Zufriedenheit",
    introText: "Als Sozialassistent/in bei Persos bist du mehr als nur Betreuer/in – du bist Ansprechpartner, Vertrauensperson und Alltagsbegleiter für Menschen, die deine Unterstützung brauchen. Besonders Kinder und Jugendliche profitieren von deiner Empathie und Kreativität.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Sozialassistent/in bei Persos!",
    benefitsIntro: "Du begleitest Menschen mit Herz, gestaltest den Alltag kreativ und willst eine Arbeit, die wirklich Sinn macht?",
    aufgaben: [
      { icon: "💬", title: "Vertrauensperson", description: "Du stehst Patienten, Bewohnern und insbesondere Kindern & Jugendlichen jederzeit als kompetenter Ansprechpartner zur Seite" },
      { icon: "🤝", title: "Ganzheitliche Betreuung", description: "Du betreust Menschen jeden Alters in ihren Grundbedürfnissen – pädagogisch, sozial und menschlich auf höchstem Niveau" },
      { icon: "🎨", title: "Kreative Tagesgestaltung", description: "Du gestaltest Tagesabläufe und Freizeitaktivitäten abwechslungsreich, fördernd und mit viel Kreativität" },
      { icon: "👥", title: "Professionelles Teamwork", description: "Du unterstützt Fachkräfte in Krankenhäusern, Pflegeheimen und Kinder-/Jugendeinrichtungen als wertvolles Teammitglied" },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "Abgeschlossene Ausbildung als Sozialassistent/in – Gesetzliche Voraussetzung", priority: "required" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 100, hint: "Du arbeitest eng mit Kollegen, Patienten und Angehörigen zusammen", priority: "required" },
      { icon: "❤️", name: "EMPATHIE", percentage: 100, hint: "Das Herzstück deiner Arbeit – Menschen in schwierigen Situationen verstehen und unterstützen", priority: "required" },
      { icon: "💬", name: "KOMMUNIKATION", percentage: 80, hint: "Klar und verständlich kommunizieren – mit Kindern, Senioren, Angehörigen und im Team", priority: "important" },
      { icon: "🕐", name: "FLEXIBEL", percentage: 80, hint: "Der Alltag ist abwechslungsreich und manchmal herausfordernd – du bleibst souverän", priority: "important" },
      { icon: "😊", name: "FREUDE", percentage: 100, hint: "Das Wichtigste überhaupt – ohne Spaß an der Sache geht nichts!", priority: "required" },
    ],
  },
  // 2. Einzelbetreuer/in – Sitzwache
  {
    slug: "job-als-einzelbetreuer-in-sitzwache",
    title: "Einzelbetreuer/in – Sitzwache (m/w/d)",
    category: "Hilfskräfte & Pflegehilfskräfte",
    categorySlug: "hilfskraefte",
    heroTagline: "Aufmerksam da sein • Leben schützen • Sicherheit geben",
    heroStats: "Über 200 Einsätze pro Monat • Höchste Flexibilität • Sofortiger Einsatz möglich",
    introText: "Als Einzelbetreuer/in (Sitzwache) übernimmst du eine verantwortungsvolle Aufgabe: Du bist die konstante, schützende Präsenz für Patienten, die besondere Aufmerksamkeit benötigen. Deine Wachsamkeit kann Leben retten – täglich.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Einzelbetreuer/in bei Persos!",
    benefitsIntro: "Du bist aufmerksam, ruhig und willst Menschen schützen, die besondere Betreuung brauchen?",
    aufgaben: [
      { icon: "👁️", title: "Ständige Begleitung", description: "Du bist durchgängig an der Seite des Patienten und hältst aufmerksam Sichtkontakt – keine Sekunde der Unachtsamkeit" },
      { icon: "🛡️", title: "Aktiver Schutz", description: "Du schützt den Patienten vor Selbst- oder Fremdgefährdung durch aufmerksame Beobachtung und schnelles Handeln" },
      { icon: "🚨", title: "Frühzeitige Notfallerkennung", description: "Du erkennst kritische Situationen rechtzeitig und holst umgehend professionelle Hilfe – deine Aufmerksamkeit rettet Leben" },
      { icon: "🤲", title: "Einfühlsame Grundversorgung", description: "Du unterstützt bei Grundbedürfnissen wie Essen anreichen, Lagerung oder beruhigendem Zuspruch" },
    ],
    skills: [
      { icon: "📋", name: "QUALIFIKATION", percentage: 100, hint: "Pflegebasiskurs erforderlich", priority: "required" },
      { icon: "👁️", name: "AUFMERKSAMKEIT", percentage: 100, hint: "Du musst über Stunden hochkonzentriert bleiben – Menschenleben hängen davon ab", priority: "required" },
      { icon: "🧘", name: "GELASSENHEIT", percentage: 100, hint: "Auch in stressigen Situationen bewahrst du einen kühlen Kopf und beruhigst andere", priority: "required" },
      { icon: "💬", name: "KOMMUNIKATION", percentage: 80, hint: "Präzise Kommunikation mit Pflegepersonal und Ärzten ist in Notfällen essentiell", priority: "important" },
      { icon: "💪", name: "BELASTBAR", percentage: 80, hint: "Lange Schichten im Sitzen oder Stehen – du bist fit, ausdauernd und mental stark", priority: "important" },
      { icon: "⭐", name: "VERANTWORTUNG", percentage: 100, hint: "Leben zu schützen ist keine leichte Aufgabe – du nimmst diese Verantwortung sehr ernst", priority: "required" },
    ],
  },
  // 3. Stationsassistent/in
  {
    slug: "job-als-stationsassistent-in-stat",
    title: "Stationsassistent/in (m/w/d)",
    seoVorteile: ["überdurchschnittliche Bezahlung", "flexible Schichtplanung", "Urlaubs- und Weihnachtsgeld"],
    category: "Hilfskräfte & Pflegehilfskräfte",
    categorySlug: "hilfskraefte",
    heroTagline: "Station am Laufen halten • Pflegekräfte entlasten • Unverzichtbar im Team",
    heroStats: "60+ Stationsassistenten bei Persos • Top Bezahlung • Klare Aufgaben",
    introText: "Als Stationsassistent/in bist du das Rückgrat jeder Station. Du entlastest Pflegefachkräfte, hältst die Station organisiert und sorgst dafür, dass alles reibungslos läuft. Ohne dich würde der Stationsalltag nicht funktionieren.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Stationsassistent/in bei Persos!",
    benefitsIntro: "Du hältst die Station am Laufen, entlastest das Team und willst einen Job, bei dem du wirklich gebraucht wirst?",
    aufgaben: [
      { icon: "🏥", title: "Patientenbetreuung", description: "Du unterstützt bei der Grundpflege, hilfst beim Essen und sorgst für das Wohlbefinden der Patienten." },
      { icon: "📦", title: "Organisatorische Aufgaben", description: "Du übernimmst Botengänge, Materialbeschaffung und hältst die Station organisiert und aufgeräumt." },
      { icon: "✨", title: "Hygiene & Ordnung", description: "Du sorgst für Sauberkeit und Ordnung auf der Station – Patientenzimmer, Aufenthaltsräume und Arbeitsplätze." },
      { icon: "🤝", title: "Pflegekraft-Unterstützung", description: "Du assistierst Pflegefachkräften bei verschiedenen Tätigkeiten und bist eine wertvolle Entlastung im Team." },
    ],
    skills: [
      { icon: "📋", name: "QUALIFIKATION", percentage: 100, hint: "Keine Ausbildung nötig – Quereinstieg möglich. Lernbereitschaft und Motivation zählen!", priority: "required" },
      { icon: "⭐", name: "ZUVERLÄSSIG", percentage: 100, hint: "Die Station verlässt sich auf dich – du kommst pünktlich und arbeitest gewissenhaft", priority: "required" },
      { icon: "💪", name: "FIT", percentage: 80, hint: "Viel Bewegung, manchmal schweres Heben – du bist fit und belastbar", priority: "important" },
      { icon: "👥", name: "TEAMGEIST", percentage: 90, hint: "Du arbeitest Hand in Hand mit dem gesamten Stationsteam", priority: "important" },
      { icon: "😊", name: "FREUNDLICH", percentage: 80, hint: "Du hast täglich Kontakt mit Patienten und Angehörigen – Freundlichkeit ist Pflicht", priority: "important" },
      { icon: "🗂️", name: "ORGANISIERT", percentage: 70, hint: "Überblick behalten auch wenn viel los ist – hilft enorm im Stationsalltag", priority: "bonus" },
    ],
  },
  // 4. Pflegehelfer/in
  {
    slug: "job-als-pflegehelfer-in-ph",
    title: "Pflegehelfer/in (m/w/d)",
    seoBerufLang: "Pflegehelfer/in (m/w/d)",
    seoZusatz: ", mit oder ohne Basiskurs",
    seoVorteile: ["flexible Schichtplanung", "jede gearbeitete Minute wird bezahlt", "fester Ansprechpartner"],
    subtitle: "mit oder ohne Basiskurs",
    category: "Hilfskräfte & Pflegehilfskräfte",
    categorySlug: "hilfskraefte",
    heroTagline: "Grundpflege mit Herz • Pflegeteam unterstützen • Menschen Würde geben",
    heroStats: "Über 100 Pflegehelfer im Einsatz • Einstieg ohne Vorerfahrung möglich",
    introText: "Als Pflegehelfer/in bist du täglich für Menschen da, die auf Unterstützung angewiesen sind. Du übernimmst die Grundpflege, gibst Würde und Lebensqualität zurück. Eine sinnvolle Tätigkeit, die wirklich einen Unterschied macht.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Weiterbildungsförderung (ohne Basiskurs)",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Pflegehelfer/in bei Persos!",
    benefitsIntro: "Du hast Herz, packst gerne an und willst Menschen Würde und Lebensqualität zurückgeben?",
    aufgaben: [
      { icon: "🚿", title: "Grundpflege", description: "Du unterstützt bei Körperpflege, An- und Auskleiden und sorgst für das persönliche Wohlbefinden der Patienten." },
      { icon: "🍽️", title: "Essen & Trinken", description: "Du hilfst beim Essen und Trinken, reichst Mahlzeiten an und achtest auf ausreichende Flüssigkeitszufuhr." },
      { icon: "🏃", title: "Mobilisation & Lagerung", description: "Du unterstützt bei der Mobilisation, lagerst Patienten fachgerecht und hilfst beim Transfer." },
      { icon: "👂", title: "Soziale Betreuung", description: "Du nimmst dir Zeit für Gespräche, bist aufmerksamer Zuhörer und schenkst Aufmerksamkeit." },
    ],
    skills: [
      { icon: "❤️", name: "EMPATHIE", percentage: 100, hint: "Das Wichtigste überhaupt – ohne Herz für Menschen geht in der Pflege nichts", priority: "required" },
      { icon: "💪", name: "BELASTBAR", percentage: 90, hint: "Pflege ist körperlich fordernd – heben, laufen, bücken den ganzen Tag", priority: "important" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 90, hint: "Du arbeitest eng mit Pflegefachkräften, Ärzten und Therapeuten zusammen", priority: "important" },
      { icon: "⭐", name: "ZUVERLÄSSIG", percentage: 100, hint: "Patienten verlassen sich auf dich – Zuverlässigkeit ist unverzichtbar", priority: "required" },
      { icon: "🙏", name: "RESPEKT", percentage: 100, hint: "Du wahrst die Intimsphäre und begegnest jedem Menschen mit Respekt", priority: "required" },
      { icon: "📚", name: "LERNBEREIT", percentage: 70, hint: "Pflegebasiskurse und Fortbildungen helfen dir, noch besser zu werden", priority: "bonus" },
    ],
  },
  // 5. Alten- und Krankenpflegehelfer/in
  {
    slug: "job-als-alten-und-krankenpflegehelfer-in-aph-kph",
    title: "Alten- und Krankenpflegehelfer/in (m/w/d)",
    seoVorteile: ["überdurchschnittliche Bezahlung", "flexible Schichtplanung", "Urlaubs- und Weihnachtsgeld"],
    category: "Hilfskräfte & Pflegehilfskräfte",
    categorySlug: "hilfskraefte",
    heroTagline: "Qualifizierte Assistenz • Fachkräfte entlasten • Mehr als Grundpflege",
    heroStats: "Anerkannte Ausbildung • Top Bezahlung • Entwicklungsmöglichkeiten",
    introText: "Als Alten- oder Krankenpflegehelfer/in mit abgeschlossener 1-jähriger Ausbildung bist du qualifizierte Assistenz für Pflegefachkräfte. Du übernimmst eigenverantwortlich Aufgaben und bist ein unverzichtbarer Teil des Pflegeteams.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
            "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als APH/KPH bei Persos!",
    benefitsIntro: "Du hast deine Ausbildung als Alten- oder Krankenpflegehelfer/in und willst endlich die Anerkennung, die du verdienst?",
    aufgaben: [
      { icon: "🩺", title: "Assistenz bei Behandlungspflege", description: "Du assistierst bei medizinischen Maßnahmen, dokumentierst Vitalwerte und unterstützt bei Verbandswechseln" },
      { icon: "💊", title: "Medikamentengabe", description: "Du verabreichst Medikamente nach ärztlicher Anordnung und achtest auf korrekte Einnahme" },
      { icon: "🛁", title: "Grund- & Behandlungspflege", description: "Du führst Grund- und einfache Behandlungspflege eigenverantwortlich durch" },
      { icon: "📝", title: "Pflegedokumentation", description: "Du dokumentierst durchgeführte Maßnahmen und Beobachtungen gewissenhaft" },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "Abgeschlossene 1-jährige Ausbildung APH/KPH – staatlich anerkannt, gesetzlich erforderlich", priority: "required" },
      { icon: "🩺", name: "FACHWISSEN", percentage: 100, hint: "Du kennst Vitalwerte, Pflegetechniken und medizinische Grundlagen", priority: "required" },
      { icon: "⭐", name: "VERANTWORTUNG", percentage: 100, hint: "Du arbeitest eigenverantwortlich und triffst wichtige Entscheidungen", priority: "required" },
      { icon: "🔍", name: "SORGFALT", percentage: 90, hint: "Medikamentengabe und Dokumentation erfordern höchste Sorgfalt", priority: "important" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 90, hint: "Enge Zusammenarbeit mit Pflegefachkräften und Ärzten ist täglich", priority: "important" },
      { icon: "💪", name: "BELASTBAR", percentage: 80, hint: "Körperlich und emotional fordernde Arbeit – du hältst durch", priority: "important" },
    ],
  },

  {
    slug: "job-als-pflegefachassistent-in",
    title: "Pflegefachassistent/in (m/w/d)",
    seoVorteile: ["überdurchschnittliche Bezahlung", "flexible Schichtplanung", "Urlaubs- und Weihnachtsgeld"],
    category: "Hilfskräfte & Pflegehilfskräfte",
    categorySlug: "hilfskraefte",
    heroTagline: "Qualifizierte Assistenz • Fachkräfte entlasten • Mehr als Grundpflege",
    heroStats: "Anerkannte Ausbildung • Top Bezahlung • Entwicklungsmöglichkeiten",
    introText: "Als Pflegefachassistent/in mit abgeschlossener Ausbildung bist du qualifizierte Assistenz für Pflegefachkräfte. Du übernimmst eigenverantwortlich Aufgaben und bist ein unverzichtbarer Teil des Pflegeteams.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Pflegefachassistent/in bei Persos!",
    benefitsIntro: "Du hast deine Ausbildung als Pflegefachassistent/in und willst endlich die Anerkennung, die du verdienst?",
    aufgaben: [
      { icon: "🩺", title: "Assistenz bei Behandlungspflege", description: "Du assistierst bei medizinischen Maßnahmen, dokumentierst Vitalwerte und unterstützt bei Verbandswechseln" },
      { icon: "💊", title: "Medikamentengabe", description: "Du verabreichst Medikamente nach ärztlicher Anordnung und achtest auf korrekte Einnahme" },
      { icon: "🛁", title: "Grund- & Behandlungspflege", description: "Du führst Grund- und einfache Behandlungspflege eigenverantwortlich durch" },
      { icon: "📝", title: "Pflegedokumentation", description: "Du dokumentierst durchgeführte Maßnahmen und Beobachtungen gewissenhaft" },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "Abgeschlossene Ausbildung als Pflegefachassistent/in – staatlich anerkannt, gesetzlich erforderlich", priority: "required" },
      { icon: "🩺", name: "FACHWISSEN", percentage: 100, hint: "Du kennst Vitalwerte, Pflegetechniken und medizinische Grundlagen", priority: "required" },
      { icon: "⭐", name: "VERANTWORTUNG", percentage: 100, hint: "Du arbeitest eigenverantwortlich und triffst wichtige Entscheidungen", priority: "required" },
      { icon: "🔍", name: "SORGFALT", percentage: 90, hint: "Medikamentengabe und Dokumentation erfordern höchste Sorgfalt", priority: "important" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 90, hint: "Enge Zusammenarbeit mit Pflegefachkräften und Ärzten ist täglich", priority: "important" },
      { icon: "💪", name: "BELASTBAR", percentage: 80, hint: "Körperlich und emotional fordernde Arbeit – du hältst durch", priority: "important" },
    ],
  },
  // 6. Rettungssanitäter/in
  {
    slug: "job-als-rettungssanitaeter-in",
    title: "Rettungssanitäter/in (m/w/d)",
    seoVorteile: ["außertarifliche Bezahlung", "Wunschdienstplan", "Urlaubs- und Weihnachtsgeld"],
    category: "Rettungskräfte",
    categorySlug: "rettungskraefte",
    heroTagline: "Erste Hilfe leisten • Leben retten • Unter Druck funktionieren",
    heroStats: "24/7 Einsatzbereitschaft • Top-Ausrüstung • Starkes Team",
    introText: "Als Rettungssanitäter/in bist du oft die erste professionelle Hilfe am Unfallort. Du versorgst Notfallpatienten, stabilisierst lebensbedrohliche Zustände und transportierst sicher ins Krankenhaus. Jeder Einsatz zählt.",
    highlights: [
      "💰 Außertarifliche Bezahlung – Spezialisten verdienen mehr",
      "📅 Wunschdienstplan – maximale Flexibilität",
      "🤝 Fester Ansprechpartner – 24/7 erreichbar",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Weiterbildungsförderung",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Rettungssanitäter/in bei Persos!",
    benefitsIntro: "Du bist die erste Hilfe am Unfallort, bleibst ruhig unter Druck und willst Leben retten – jeden Tag?",
    aufgaben: [
      { icon: "🚑", title: "Notfallversorgung", description: "Du versorgst Notfallpatienten vor Ort, stabilisierst Vitalfunktionen und leitest lebensrettende Maßnahmen ein." },
      { icon: "🩹", title: "Wundversorgung", description: "Du versorgst Verletzungen fachgerecht, legst Verbände an und stillst Blutungen professionell." },
      { icon: "🏥", title: "Patiententransport", description: "Du transportierst Patienten sicher und schonend ins Krankenhaus und überwachst kontinuierlich." },
      { icon: "📡", title: "Kommunikation & Dokumentation", description: "Du kommunizierst mit Leitstelle und Notarzt, dokumentierst Einsätze lückenlos." },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "Abgeschlossene Ausbildung Rettungssanitäter/in – 520-Stunden gesetzlich vorgeschrieben", priority: "required" },
      { icon: "🩺", name: "FACHWISSEN", percentage: 100, hint: "Anatomie, Notfallmedizin, Rettungstechniken müssen sitzen", priority: "required" },
      { icon: "🧘", name: "STRESSRESISTENT", percentage: 100, hint: "In Notfällen zählt jede Sekunde – du bleibst ruhig und fokussiert", priority: "required" },
      { icon: "💪", name: "FIT", percentage: 90, hint: "Patienten tragen, schnell rennen, lange Schichten – du bist topfit", priority: "important" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 90, hint: "Du arbeitest perfekt mit Kollegen, Notärzten und Feuerwehr zusammen", priority: "important" },
      { icon: "🚗", name: "FÜHRERSCHEIN", percentage: 80, hint: "Klasse C1 – für Krankenwagen-Fahrten meist erforderlich", priority: "important" },
    ],
  },
  // 8. Examinierte Altenpfleger/in
  {
    slug: "job-als-examinierte-altenpfleger-in-ap",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Examinierte/r Altenpfleger/in (m/w/d)",
    seoBerufLang: "Altenpfleger/in (m/w/d)",
    seoVorteile: ["außertarifliche Bezahlung", "Wunschdienstplan", "Urlaubs- und Weihnachtsgeld", "fester Ansprechpartner"],
    category: "Fachkräfte",
    categorySlug: "fachkraefte",
    heroTagline: "Würde im Alter • Professionelle Pflege • Lebensqualität schenken",
    heroStats: "40+ Altenpfleger bei Persos • Top Bezahlung • Wertschätzung",
    introText: "Als examinierte Altenpflegekraft schenkst du älteren Menschen Würde, Lebensqualität und professionelle Pflege. Du bist Vertrauensperson, medizinische Fachkraft und oft der wichtigste Mensch im Leben deiner Bewohner.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – du bestimmst, wann du arbeitest",
      "🤝 Fester Ansprechpartner – 24/7 erreichbar",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Altenpfleger/in bei Persos!",
    benefitsIntro: "Du schenkst älteren Menschen Würde und professionelle Pflege – und willst dafür endlich fair bezahlt werden?",
    aufgaben: [
      { icon: "❤️", title: "Ganzheitliche Altenpflege", description: "Du pflegst ältere Menschen umfassend – körperlich, seelisch und sozial auf höchstem Niveau" },
      { icon: "💊", title: "Medikamentenmanagement", description: "Du stellst Medikamente, überwachst Einnahme und erkennst Wechselwirkungen frühzeitig" },
      { icon: "🧠", title: "Demenzbetreuung", description: "Du betreust demente Bewohner einfühlsam, validierend und mit speziellen Techniken" },
      { icon: "👨‍👩‍👧", title: "Angehörigenarbeit", description: "Du berätst Angehörige kompetent und bist wichtiger Ansprechpartner in schweren Zeiten" },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "3-jährige staatlich anerkannte Ausbildung als Altenpfleger/in erforderlich", priority: "required" },
      { icon: "🩺", name: "FACHWISSEN", percentage: 100, hint: "Du kennst Alterskrankheiten, Demenz, geriatrische Besonderheiten", priority: "required" },
      { icon: "❤️", name: "EMPATHIE", percentage: 100, hint: "Alte Menschen brauchen Zeit und Verständnis – du bringst beides mit", priority: "required" },
      { icon: "💪", name: "BELASTBAR", percentage: 90, hint: "Körperlich und emotional fordernde Arbeit – du hältst durch", priority: "important" },
      { icon: "🗂️", name: "ORGANISIERT", percentage: 80, hint: "Viele Bewohner, viele Aufgaben – du behältst den Überblick", priority: "important" },
      { icon: "🙏", name: "WÜRDE", percentage: 100, hint: "Respekt und Würde für jeden Bewohner – ausnahmslos, immer", priority: "required" },
    ],
  },
  // 9. GKP
  {
    slug: "job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Examinierte/r Gesundheits- und Krankenpfleger/in (m/w/d)",
    seoBerufLang: "Gesundheits- und Krankenpfleger/in (m/w/d)",
    seoVorteile: ["außertarifliche Bezahlung", "Wunschdienstplan", "fester Ansprechpartner rund um die Uhr"],
    category: "Fachkräfte",
    categorySlug: "fachkraefte",
    heroTagline: "Professionelle Pflege • Medizinische Kompetenz • Menschen helfen",
    heroStats: "80+ GKP bei Persos • Flexible Einsatzorte • Top-Konditionen",
    introText: "Als examinierte Pflegefachkraft bist du der Fels in der Brandung für Patienten und Angehörige. Deine Fachkompetenz und Menschlichkeit machen den Unterschied zwischen guter und exzellenter Versorgung.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – du bestimmst, wann du arbeitest",
      "🤝 Fester Ansprechpartner – 24/7 erreichbar",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als GKP/Pflegefachkraft bei Persos!",
    benefitsIntro: "Du bist examinierte Pflegefachkraft, gibst jeden Tag alles – und willst endlich die Wertschätzung, die du verdienst?",
    aufgaben: [
      { icon: "💉", title: "Medizinische Versorgung", description: "Du führst ärztliche Anordnungen durch, verabreichst Medikamente, legst Zugänge und überwachst Vitalparameter." },
      { icon: "🩺", title: "Grund- & Behandlungspflege", description: "Du versorgst Patienten ganzheitlich – von Körperpflege bis komplexe Wundversorgung auf höchstem Niveau." },
      { icon: "📋", title: "Professionelle Dokumentation", description: "Du dokumentierst Pflegemaßnahmen lückenlos, rechtssicher und nachvollziehbar – digital und analog." },
      { icon: "🤝", title: "Interdisziplinäre Zusammenarbeit", description: "Du arbeitest eng mit Ärzten, Therapeuten und dem gesamten Team – Kommunikation auf Augenhöhe." },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "Staatlich anerkannte 3-jährige Ausbildung als GKP / Pflegefachkraft erforderlich", priority: "required" },
      { icon: "🩺", name: "FACHWISSEN", percentage: 100, hint: "Anatomie, Krankheitslehre, Pflegetechniken, Pharmakologie müssen sitzen", priority: "required" },
      { icon: "❤️", name: "EMPATHIE", percentage: 100, hint: "Fachkompetenz ohne Herzlichkeit ist nur die halbe Miete", priority: "required" },
      { icon: "🗂️", name: "ORGANISIERT", percentage: 80, hint: "10+ Patienten, unzählige Aufgaben – du behältst den Überblick", priority: "important" },
      { icon: "💪", name: "BELASTBAR", percentage: 90, hint: "Körperlich und emotional fordernd – du bleibst stark", priority: "important" },
      { icon: "👥", name: "TEAMGEIST", percentage: 90, hint: "Gute Pflege ist Teamarbeit – du bist verlässlicher Teamplayer", priority: "important" },
    ],
  },
  // 10. Krankenschwester/-pfleger
  {
    slug: "job-als-krankenschwester-und-krankenpfleger",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Krankenschwester/-pfleger – Pflegefachkraft (m/w/d)",
    seoBeruf: "Krankenschwester & Krankenpfleger",
    seoBerufLang: "Krankenschwester & Krankenpfleger (m/w/d)",
    seoVorteile: ["außertarifliche Bezahlung", "Wunschdienstplan", "fester Ansprechpartner rund um die Uhr"],
    category: "Fachkräfte",
    categorySlug: "fachkraefte",
    heroTagline: "Tradition trifft Moderne • Erfahrung zählt • Pflege mit Herz",
    heroStats: "Alle Altersgruppen willkommen • Quereinsteiger mit Anerkennung • Top Bezahlung",
    introText: "Du bist staatlich anerkannte Krankenschwester oder Krankenpfleger und suchst einen Arbeitgeber, der deine Erfahrung schätzt? Bei Persos bekommst du überdurchschnittliche Bezahlung und echte Anerkennung!",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – du bestimmst, wann du arbeitest",
      "🤝 Fester Ansprechpartner – 24/7 erreichbar",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als Krankenschwester/Krankenpfleger bei Persos!",
    benefitsIntro: "Du bist erfahrene Krankenschwester oder Krankenpfleger und willst einen Arbeitgeber, der deine Erfahrung wirklich wertschätzt?",
    aufgaben: [
      { icon: "🏥", title: "Stationspflege", description: "Du versorgst Patienten auf Station – von Aufnahme über Behandlung bis Entlassung kompetent und menschlich" },
      { icon: "💊", title: "Medikamentenmanagement", description: "Du richtest Medikamente, verabreichst diese fachgerecht und überwachst Wirkung und Nebenwirkungen" },
      { icon: "🩹", title: "Wund- & Verbandmanagement", description: "Du versorgst Wunden professionell, wechselst Verbände und erkennst Komplikationen frühzeitig" },
      { icon: "📞", title: "Schnittstelle zu allen", description: "Du kommunizierst mit Ärzten, Therapeuten, Angehörigen – du bist die zentrale Anlaufstelle" },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "Staatlich anerkannte Krankenschwester/-pfleger – dein Abschluss ist vollständig anerkannt!", priority: "required" },
      { icon: "❤️", name: "EMPATHIE", percentage: 100, hint: "Du verstehst die Bedürfnisse von Patientinnen – das hat sich nie geändert", priority: "required" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 90, hint: "Du arbeitest gern im Team – Jung und Alt zusammen", priority: "important" },
      { icon: "🕐", name: "FLEXIBEL", percentage: 90, hint: "Schicht-, Wochenend- und Feiertagsarbeit ist für dich OK", priority: "important" },
      { icon: "💬", name: "DEUTSCH", percentage: 100, hint: "Gute Kenntnisse in Wort & Schrift (mind. B2)", priority: "required" },
      { icon: "⭐", name: "ERFAHREN", percentage: 90, hint: "Deine Berufserfahrung ist wertvoll für uns – egal ob 5 oder 30 Jahre", priority: "important" },
    ],
  },
  // 11. OTA / OP-Schwester
  {
    slug: "job-als-ota-op-schwester",
    title: "OTA / OP-Schwester (m/w/d)",
    seoVorteile: ["außertarifliche Bezahlung", "Wunschdienstplan", "jede gearbeitete Minute wird bezahlt"],
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fachkraefte-wb",
    heroTagline: "Präzision im OP • Elite-Qualifikation • Leben retten täglich",
    heroStats: "Premium-Gehalt • Modernste OPs • Freie Einsatzplanung",
    introText: "Als Operationstechnische/r Assistent/in bist du das Rückgrat jeder erfolgreichen Operation. Deine Präzision, dein Fachwissen und deine Ruhe unter Druck machen den Unterschied zwischen Routine und Exzellenz im OP.",
    highlights: [
      "💰 Außertarifliche Bezahlung – Spezialisten verdienen mehr",
      "📅 Wunschdienstplan – maximale Flexibilität",
      "🤝 Fester Ansprechpartner – 24/7 erreichbar",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
            "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Werde OTA bei Persos!",
    benefitsIntro: "Du bist das Rückgrat jeder erfolgreichen OP, arbeitest präzise unter Druck – und willst dafür Premium bezahlt werden?",
    aufgaben: [
      { icon: "🏥", title: "OP-Vorbereitung & -Nachbereitung", description: "Du bereitest Operationen gewissenhaft vor und nach – Sterilität und Vollständigkeit sind dein Standard, keine Kompromisse." },
      { icon: "🔬", title: "Steriles Instrumentieren", description: "Du reichst dem Chirurgen die richtigen Instrumente im richtigen Moment – deine Handgriffe sitzen blind, jede Sekunde zählt." },
      { icon: "🔬", title: "Unsterile OP-Assistenz", description: "Du assistierst bei Operationen im unsterilen Bereich und bist das perfekte Bindeglied zwischen sterilem Team und Technik." },
      { icon: "⚡", title: "Komplikationserkennung & Prävention", description: "Du erkennst Komplikationen bevor sie entstehen, handelst präventiv – deine Erfahrung rettet Leben." },
      { icon: "🔧", title: "Hochpräzises Gerätemanagement", description: "Du bedienst und wartest fachbezogene OP-Geräte sicher, kompetent und kennst jede Funktion." },
    ],
    skills: [
      { icon: "🎓", name: "OTA-QUALIFIKATION", percentage: 100, hint: "GKP-Ausbildung + OTA-Fachqualifikation – gesetzliche Voraussetzung", priority: "required" },
      { icon: "🏥", name: "OP-ERFAHRUNG", percentage: 100, hint: "Du kennst OP-Abläufe, Instrumente, Prozeduren in- und auswendig", priority: "required" },
      { icon: "🧘", name: "STRESSRESISTENT", percentage: 100, hint: "Im OP geht es manchmal um Sekunden – du bleibst eiskalt und fokussiert", priority: "required" },
      { icon: "👥", name: "TEAMFÄHIG", percentage: 90, hint: "Perfekte non-verbale Kommunikation mit Chirurgen – du weißt was kommt", priority: "important" },
      { icon: "🎯", name: "PRÄZISION", percentage: 100, hint: "Fehler im OP können tödlich sein – du arbeitest fehlerlos", priority: "required" },
      { icon: "🔥", name: "LEIDENSCHAFT", percentage: 100, hint: "Die Arbeit ist extrem fordernd – ohne Begeisterung hält man nicht durch", priority: "required" },
    ],
  },
  // 15. Medizinische Fachangestellte (MFA)
  {
    slug: "medizinische-fachangestellte-mfa",
    title: "Medizinische Fachangestellte / Arzthelfer/in (m/w/d)",
    seoBeruf: "MFA / Medizinische Fachangestellte",
    seoBerufLang: "Medizinische Fachangestellte (m/w/d)",
    seoVorteile: ["überdurchschnittliche Bezahlung", "flexible Schichtplanung", "Urlaubs- und Weihnachtsgeld"],
    category: "Medizinische Fachangestellte (MFA)",
    categorySlug: "mfa",
    heroTagline: "Patienten betreuen • Arzt unterstützen • Medizin hautnah",
    heroStats: "Kliniken & Arztpraxen bundesweit • Moderne Ausstattung • Top Bezahlung",
    introText: "Als Medizinische Fachangestellte (MFA) bist du das Herzstück jeder Arztpraxis oder Klinik-Ambulanz. Du betreust Patienten einfühlsam, assistierst bei medizinischen Maßnahmen und organisierst den Praxisablauf. Eine abwechslungsreiche und sinnvolle Tätigkeit, die medizinisches Wissen mit menschlicher Nähe verbindet.",
    highlights: [
      "💰 Top Bezahlung – überdurchschnittlich für deine Qualifikation",
      "📅 Flexible Schichtplanung – du entscheidest mit",
      "🤝 Persönliche Betreuung – dein fester Ansprechpartner",
      googleRatingClaim,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt!",
    ],
    ctaText: "Klingt gut, oder? Starte als MFA bei Persos!",
    benefitsIntro: "Du bist das Herzstück jeder Praxis, betreust Patienten mit Empathie und willst geregelte Arbeitszeiten mit fairer Bezahlung?",
    aufgaben: [
      { icon: "💉", title: "Sprechstunden-Assistenz", description: "Du führst Blutabnahmen durch, misst Vitalwerte und bereitest Patienten auf Untersuchungen vor." },
      { icon: "🏥", title: "Patientenbetreuung", description: "Du betreust Patienten einfühlsam, beantwortest Fragen und bist kompetente Ansprechpartnerin in allen Belangen." },
      { icon: "📁", title: "Abrechnung & Dokumentation", description: "Du dokumentierst Befunde, pflegst Patientenakten elektronisch und bearbeitest Abrechnungen nach EBM/GOÄ." },
      { icon: "🩺", title: "Ärztliche Assistenz", description: "Du assistierst bei Untersuchungen, Impfungen und kleineren Eingriffen – deine Handgriffe sitzen." },
    ],
    skills: [
      { icon: "🎓", name: "AUSBILDUNG", percentage: 100, hint: "3-jährige Ausbildung als MFA / Arzthelfer/in oder anerkannte Umschulung", priority: "required" },
      { icon: "💉", name: "BLUTABNAHME", percentage: 100, hint: "Sichere Handgriffe bei Venenpunktion müssen sitzen – für Patient & Arzt", priority: "required" },
      { icon: "🩺", name: "FACHWISSEN", percentage: 100, hint: "Anatomie, Hygiene, Infektionsschutz – Grundlagen essentiell", priority: "required" },
      { icon: "❤️", name: "EMPATHIE", percentage: 100, hint: "Ängstliche Patienten beruhigen, klar erklären, empathisch zuhören", priority: "required" },
      { icon: "💻", name: "EDV", percentage: 80, hint: "Typische Praxis-Software lernst du schnell – Basics sollten sitzen", priority: "important" },
      { icon: "🔍", name: "SORGFALT", percentage: 100, hint: "Dokumentation muss korrekt sein – Leben hängen davon ab", priority: "required" },
    ],
  },
  // === FGKP Jobs (12 neue Einträge) ===
  // 18. FGKP Geriatrie
  {
    slug: "fgkp-geriatrie",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Geriatrie (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Geriatrie",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Geriatrie",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Erfahrung in der Altenpflege • Fachweiterbildung Geriatrie • Top-Gehalt in Berlin",
    heroStats: "Geriatrie-Fachkräfte bei Persos besonders gefragt • Wunschdienstplan",
    introText: "Du hast die Fachweiterbildung Geriatrie abgeschlossen und weißt, dass ältere Menschen mehr brauchen als Grundpflege – sie brauchen Expertise. Bei Persos wirst du als Fachspezialist eingesetzt, fair bezahlt und gezielt in Berlins besten geriatrischen Einrichtungen vermittelt.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – Früh, Spät, Nacht – du bestimmst deinen Rhythmus",
      "🤝 Fester Ansprechpartner – kennt den Geriatrie-Bereich, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Geriatrie bei Persos!",
    benefitsIntro: "Du bist Fachspezialist/in für Geriatrie und willst endlich einen Arbeitgeber, der deine Weiterbildung wirklich honoriert?",
    aufgaben: [
      { icon: "🧓", title: "Geriatrische Komplexpflege", description: "Du pflegst multimorbide ältere Patienten auf Fachebene – von der Sturzprophylaxe bis zum geriatrischen Assessment." },
      { icon: "🧠", title: "Demenz & kognitive Einschränkungen", description: "Du arbeitest einfühlsam und fachkompetent mit dementen Patienten – validierende Kommunikation ist für dich selbstverständlich." },
      { icon: "🔄", title: "Rehabilitative Pflege", description: "Du förderst die Mobilität und Selbstständigkeit geriatrischer Patienten aktiv – aktivierende Pflege statt Übernahme." },
      { icon: "👨‍👩‍👧", title: "Angehörigenberatung", description: "Du begleitest Angehörige fachkundig durch schwierige Phasen und bist verlässlicher Ansprechpartner bei komplexen Fragen." },
    ],
    skills: [
      { icon: "🎓", name: "FACHWEITERBILDUNG GERIATRIE", percentage: 100, hint: "Abgeschlossene Fachweiterbildung Geriatrie oder nachgewiesene geriatrische Berufserfahrung erforderlich", priority: "required" },
      { icon: "🩺", name: "GERIATRISCHES FACHWISSEN", percentage: 100, hint: "Du kennst geriatrische Syndrome, Assessmentverfahren und Besonderheiten der Alterspflege", priority: "required" },
      { icon: "❤️", name: "EMPATHIEVERMÖGEN", percentage: 100, hint: "Ältere Menschen brauchen Zeit und Verständnis – du bringst beides mit", priority: "required" },
      { icon: "💬", name: "KOMMUNIKATIONSSTÄRKE", percentage: 90, hint: "Mit Patienten, Angehörigen und im interdisziplinären Team – klar und menschlich", priority: "important" },
      { icon: "💪", name: "BELASTBARKEIT", percentage: 85, hint: "Geriatrie ist körperlich und emotional fordernd – du bleibst professionell", priority: "important" },
      { icon: "🔄", name: "AKTIVIERENDE PFLEGE", percentage: 90, hint: "Du kennst den Unterschied zwischen Übernahme und Förderung – und lebst ihn täglich", priority: "important" },
    ],
  },
  // 19. FGKP Gerontopsychiatrie
  {
    slug: "fgkp-gerontopsychiatrie",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Gerontopsychiatrie (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Gerontopsychiatrie",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Gerontopsychiatrie",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Psychiatrie trifft Geriatrie • Hochspezialisierte Pflege • Top Bezahlung Berlin",
    heroStats: "Seltene Fachkompetenz – hohe Nachfrage • Wunschdienstplan",
    introText: "Gerontopsychiatrie ist eine der anspruchsvollsten Spezialisierungen in der Pflege. Du verstehst sowohl psychiatrische als auch geriatrische Krankheitsbilder, kannst Menschen mit Demenz, Depression oder Psychose im Alter kompetent begleiten – und weißt, dass diese Arbeit mehr Wertschätzung verdient.",
    highlights: [
      "💰 Außertarifliche Bezahlung – deine Spezialisierung Gerontopsychiatrie wird bei uns überdurchschnittlich vergütet, inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – gerontopsychiatrische Einrichtungen in ganz Berlin nach deinen Wünschen",
      "🤝 Fester Ansprechpartner – versteht deinen Fachbereich, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Gerontopsychiatrie bei Persos!",
    benefitsIntro: "Du pflegst ältere Menschen mit psychischen Erkrankungen und willst einen Arbeitgeber, der diese seltene Fachkompetenz wirklich honoriert?",
    aufgaben: [
      { icon: "🧠", title: "Gerontopsychiatrische Pflege", description: "Du pflegst ältere Menschen mit psychischen Erkrankungen – Demenz, Depression, Psychose – fachkompetent und würdevoll." },
      { icon: "🛡️", title: "Krisenintervention", description: "Du erkennst psychiatrische Krisen frühzeitig und wendest Deeskalationstechniken professionell an." },
      { icon: "💊", title: "Psychopharmakologisches Monitoring", description: "Du überwachst Medikamentenwirkungen und -nebenwirkungen und kommunizierst Veränderungen sofort an das Ärzteteam." },
      { icon: "👨‍👩‍👧", title: "Angehörigenarbeit im Krisenfall", description: "Du begleitest Familien durch die herausfordernde Erfahrung einer psychisch erkrankten älteren Person – sachlich, einfühlsam, kompetent." },
    ],
    skills: [
      { icon: "🎓", name: "FACHWEITERBILDUNG GERONTOPSYCHIATRIE", percentage: 100, hint: "Abgeschlossene Fachweiterbildung Psychiatrie oder Gerontopsychiatrie erforderlich", priority: "required" },
      { icon: "🧠", name: "PSYCHIATRISCHES FACHWISSEN", percentage: 100, hint: "Krankheitsbilder, Pharmakologie, Krisenintervention – du beherrschst das Fachgebiet", priority: "required" },
      { icon: "🧘", name: "EMOTIONALE STABILITÄT", percentage: 100, hint: "Gerontopsychiatrie ist emotional fordernd – du hast gelernt, professionelle Distanz und echte Fürsorge zu verbinden", priority: "required" },
      { icon: "💬", name: "DEESKALIERENDE KOMMUNIKATION", percentage: 95, hint: "Verbale und nonverbale Deeskalation ist dein tägliches Werkzeug", priority: "required" },
      { icon: "🤝", name: "TEAMFÄHIGKEIT", percentage: 90, hint: "Gerontopsychiatrie ist echte Teamarbeit – du verlässt dich auf andere und andere auf dich", priority: "important" },
      { icon: "💪", name: "BELASTBARKEIT", percentage: 90, hint: "Psychisch und körperlich fordernd – du weißt das und hast deine Strategien", priority: "important" },
    ],
  },
  // 20. FGKP IMC
  {
    slug: "fgkp-imc",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für IMC – Intermediate Care (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in IMC (Intermediate Care)",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP IMC",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Zwischen Normalstation und Intensiv • Hochkompetente Überwachungspflege • Top-Gehalt",
    heroStats: "IMC-Fachkräfte in Berlin stark gesucht • Wunschdienstplan",
    introText: "Die Intermediate Care ist der anspruchsvolle Bereich zwischen Normalstation und Intensivstation. Du überwachst instabile Patienten, erkennst Verschlechterungen sofort und handelst entschieden. Deine Weiterbildung hat Gewicht – und bei Persos auch auf deinem Gehaltszettel.",
    highlights: [
      "💰 Außertarifliche Bezahlung – IMC-Weiterbildung wird mit deutlich über Tarif vergütet, inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – IMC-Dienste in Top-Berliner Kliniken nach deinen Präferenzen",
      "🤝 Fester Ansprechpartner – kennt den IMC-Bereich, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP IMC bei Persos!",
    benefitsIntro: "Du überwachst instabile Patienten auf der IMC und willst einen Arbeitgeber, der deine Expertise auf dem Gehaltszettel zeigt?",
    aufgaben: [
      { icon: "📊", title: "Intensives Monitoring", description: "Du überwachst kontinuierlich Vitalparameter, EKG, Beatmungsparameter und invasives Monitoring – und erkennst kritische Veränderungen sofort." },
      { icon: "⚡", title: "Schnelles Handeln bei Verschlechterung", description: "Du erkennst den Übergang zum intensivpflichtigen Patienten frühzeitig und leitest alle erforderlichen Schritte sofort ein." },
      { icon: "💊", title: "Komplexes Medikamentenmanagement", description: "Vasoaktive Medikamente, Sedierung, Schmerztherapie – du kennst die Wirkmechanismen und handelst sicher." },
      { icon: "🤝", title: "Schnittstellenfunktion ITS/Normalstation", description: "Du koordinierst Verlegungen, übergibst lückenlos und arbeitest eng mit Intensivmedizin und Stationsteam zusammen." },
    ],
    skills: [
      { icon: "🎓", name: "WEITERBILDUNG IMC/INTENSIVPFLEGE", percentage: 100, hint: "Fachweiterbildung Anästhesie/Intensivpflege oder IMC-spezifische Qualifikation erforderlich", priority: "required" },
      { icon: "📊", name: "MONITORING-EXPERTISE", percentage: 100, hint: "Du liest EKG, Kurven und Alarme sicher – du weißt was kritisch ist und was nicht", priority: "required" },
      { icon: "⚡", name: "ENTSCHEIDUNGSSTÄRKE", percentage: 100, hint: "In der IMC zählen Sekunden – du triffst schnelle, richtige Entscheidungen unter Druck", priority: "required" },
      { icon: "💪", name: "BELASTBARKEIT", percentage: 90, hint: "IMC ist körperlich und mental fordernd – du bist fit und bleibst professionell", priority: "important" },
      { icon: "🗂️", name: "ORGANISATIONSTALENT", percentage: 85, hint: "Mehrere Monitore, mehrere Patienten, ständig neue Prioritäten – du behältst den Überblick", priority: "important" },
      { icon: "🤝", name: "TEAMFÄHIGKEIT", percentage: 90, hint: "IMC ist Teamarbeit – mit Ärzten, Intensivpflegern, Physiotherapeuten", priority: "important" },
    ],
  },
  // 21. FGKP ITS
  {
    slug: "fgkp-its",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Intensivstation (ITS) (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Intensivpflege (ITS)",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP ITS",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Leben retten auf höchstem Niveau • ITS-Expertise • Premium-Gehalt Berlin",
    heroStats: "ITS-Fachkräfte dringend gesucht • Top-Berliner Kliniken",
    introText: "Intensivpflege ist die Königsdisziplin der Pflege. Du pflegst beatmete, polytraumatisierte und kritisch kranke Patienten auf Spezialistenniveau. Deine Weiterbildung Anästhesie und Intensivpflege hat dich geprägt – und bei Persos öffnet sie dir die Türen zu Berlins besten Intensivstationen.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – Intensivdienste in Berlins Top-Kliniken nach deinen Präferenzen",
      "🤝 Fester Ansprechpartner – versteht ITS-Alltag, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP ITS bei Persos!",
    benefitsIntro: "Du hast die Intensivweiterbildung – und willst einen Arbeitgeber, der das auf dem Gehaltszettel zeigt?",
    aufgaben: [
      { icon: "🫁", title: "Beatmungsmanagement", description: "Du pflegst und überwachst beatmete Patienten – invasiv und nicht-invasiv, inklusive Weaning-Prozesse." },
      { icon: "💉", title: "Hämodynamisches Monitoring", description: "Arterielle Zugänge, ZVK, Picco, PAK – du kennst alle invasiven Monitoring-Verfahren und wertest sie sicher aus." },
      { icon: "⚡", title: "Reanimation & Notfallmanagement", description: "Du bist im Notfall der erste Ansprechpartner – Reanimation, Defibrillation und erweiterte Notfallmaßnahmen beherrschst du sicher." },
      { icon: "🧬", title: "Komplexe Behandlungspflege", description: "Nierenersatzverfahren, ECMO-Überwachung, komplexe Drainagen – du arbeitest täglich auf höchstem medizinischen Niveau." },
    ],
    skills: [
      { icon: "🎓", name: "FACHWEITERBILDUNG A&I", percentage: 100, hint: "Abgeschlossene 2-jährige Fachweiterbildung Intensivpflege erforderlich", priority: "required" },
      { icon: "🫁", name: "BEATMUNGSEXPERTISE", percentage: 100, hint: "Du arbeitest sicher mit Intensivbeatmungsgeräten – verschiedene Modi, Alarm-Management, Weaning", priority: "required" },
      { icon: "⚡", name: "ENTSCHEIDUNGSSTÄRKE", percentage: 100, hint: "Auf der ITS entscheidest du unter extremem Zeitdruck – das macht dir nichts aus", priority: "required" },
      { icon: "🧘", name: "STRESSRESISTENZ", percentage: 100, hint: "Mehrere kritische Patienten, Alarme, Notfälle gleichzeitig – du bleibst fokussiert", priority: "required" },
      { icon: "💪", name: "BELASTBARKEIT", percentage: 95, hint: "ITS ist körperlich und psychisch hochbelastend – du bist fit und resilient", priority: "important" },
      { icon: "🤝", name: "TEAMFÄHIGKEIT", percentage: 90, hint: "ITS ist Teamarbeit – Ärzte, Therapeuten, Pflegekollegen – du arbeitest auf Augenhöhe", priority: "important" },
    ],
  },
  // 22. FGKP Neurologie & Rehabilitation
  {
    slug: "fgkp-neurologie-rehabilitation",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Neurologie und Rehabilitation (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Neurologie und Rehabilitation",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Neurologie & Reha",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Neurologische Pflege • Rehabilitation begleiten • Leben zurückgewinnen",
    heroStats: "Neurologie-Fachkräfte in Berlin sehr gefragt • Wunschdienstplan",
    introText: "Du pflegst Menschen nach Schlaganfall, Schädel-Hirn-Trauma oder mit chronischen neurologischen Erkrankungen – und begleitest sie auf dem Weg zurück ins Leben. Neurologie und Rehabilitation ist einer der bedeutsamsten Bereiche der Pflege. Bei Persos wird dein spezialisiertes Wissen entsprechend vergütet.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – Neurologische Stationen und Reha-Einrichtungen in ganz Berlin",
      "🤝 Fester Ansprechpartner – kennt dein Fachgebiet, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Neurologie bei Persos!",
    benefitsIntro: "Du begleitest Menschen auf dem oft langen Weg zurück ins Leben – und willst einen Arbeitgeber, der diese Arbeit wertschätzt?",
    aufgaben: [
      { icon: "🧠", title: "Neurologische Akutpflege", description: "Du pflegst Patienten nach Schlaganfall, Schädel-Hirn-Trauma und anderen akuten neurologischen Ereignissen auf Spezialistenniveau." },
      { icon: "🔄", title: "Rehabilitative Pflege nach Bobath/Basale Stimulation", description: "Du wendest aktivierende Pflegetechniken an, förderst Motorik und Alltagsfähigkeiten und arbeitest eng mit Ergo- und Physiotherapeuten zusammen." },
      { icon: "📊", title: "Neurologisches Assessment", description: "Glasgow Coma Scale, NIH Stroke Scale, Barthel-Index – du führst pflegerische Assessments durch und dokumentierst Verläufe präzise." },
      { icon: "💬", title: "Kommunikation mit aphasischen Patienten", description: "Du kommunizierst geduldig, kreativ und einfühlsam mit sprachgestörten Patienten – und findest immer einen Weg." },
    ],
    skills: [
      { icon: "🎓", name: "NEUROLOGIE-ERFAHRUNG", percentage: 100, hint: "Nachgewiesene Erfahrung in neurologischer oder rehabilitativer Pflege erforderlich", priority: "required" },
      { icon: "🧠", name: "NEUROLOGISCHES FACHWISSEN", percentage: 100, hint: "Schlaganfall, Parkinson, MS, SHT – du kennst die wichtigsten Krankheitsbilder und ihre Pflegebedürfnisse", priority: "required" },
      { icon: "💪", name: "GEDULD & AUSDAUER", percentage: 100, hint: "Rehabilitation braucht Zeit – du bleibst motivierend auch wenn Fortschritte klein sind", priority: "required" },
      { icon: "🔄", name: "AKTIVIERENDE PFLEGEKOMPETENZ", percentage: 90, hint: "Bobath, Basale Stimulation, Kinästhetik – du hast mindestens eine Methode verinnerlicht", priority: "important" },
      { icon: "👥", name: "INTERDISZIPLINÄRE TEAMFÄHIGKEIT", percentage: 90, hint: "Neuroreha ist Teamarbeit: Ärzte, Ergo, Physio, Logopädie, Sozialdienst – du hältst alle Fäden zusammen", priority: "important" },
      { icon: "💬", name: "KOMMUNIKATIONSSTÄRKE", percentage: 85, hint: "Mit aphasischen, desorientierten Patienten kommunizierst du einfühlsam und kreativ", priority: "important" },
    ],
  },
  // 23. FGKP Notfallpflege
  {
    slug: "fgkp-notfallpflege",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Notfallpflege / ZNA (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Notfallpflege (ZNA)",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Notfallpflege (ZNA)",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Zentrale Notaufnahme • Entscheidungen in Sekunden • Höchste Fachkompetenz",
    heroStats: "ZNA-Fachkräfte in Berlin sehr gesucht • Top-Kliniken",
    introText: "Die Zentrale Notaufnahme ist das Herzstück jedes Krankenhauses. Du triagierst, stabilisierst und priorisierst unter extremem Druck – und triffst dabei täglich Entscheidungen, die Leben retten. Mit deiner Fachweiterbildung Notfallpflege bist du in Berlin sehr gefragt. Bei Persos wird das entsprechend vergütet.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – ZNA-Dienste in Berlins Top-Notaufnahmen nach deinen Wünschen",
      "🤝 Fester Ansprechpartner – kennt den ZNA-Alltag, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Notfallpflege bei Persos!",
    benefitsIntro: "Du pflegst in der ZNA, triffst täglich schnelle Entscheidungen – und willst endlich einen Arbeitgeber, der das anerkennt?",
    aufgaben: [
      { icon: "🚨", title: "Triage nach Manchester Triage System", description: "Du bewertest eintreffende Patienten schnell und präzise nach Dringlichkeit." },
      { icon: "⚡", title: "Notfallversorgung & Reanimation", description: "Advanced Life Support, Defibrillation, Notfallmedikamente – du handelst im Notfall sicher, schnell und strukturiert." },
      { icon: "🩹", title: "Erstversorgung Traumapatienten", description: "Polytrauma, Schädel-Hirn-Verletzungen, Verbrennungen – du stabilisierst kritische Patienten bis zur definitiven Versorgung." },
      { icon: "📋", title: "Schnelle Dokumentation & Übergabe", description: "Lückenlose Dokumentation auch unter Zeitdruck – du übergibst präzise an Intensiv, OP oder Normalstation." },
    ],
    skills: [
      { icon: "🎓", name: "FACHWEITERBILDUNG NOTFALLPFLEGE", percentage: 100, hint: "Abgeschlossene oder laufende Fachweiterbildung Notfallpflege oder nachgewiesene ZNA-Erfahrung", priority: "required" },
      { icon: "⚡", name: "ENTSCHEIDUNGSSTÄRKE", percentage: 100, hint: "In der ZNA zählen Sekunden – du triffst richtige Entscheidungen unter extremem Zeitdruck", priority: "required" },
      { icon: "🧘", name: "STRESSRESISTENZ", percentage: 100, hint: "Vollbesetzte Notaufnahme, mehrere Notfälle gleichzeitig – du bleibst ruhig und fokussiert", priority: "required" },
      { icon: "🚨", name: "TRIAGE-KOMPETENZ", percentage: 100, hint: "Manchester Triage System oder vergleichbar – du kannst Dringlichkeit schnell und sicher bewerten", priority: "required" },
      { icon: "💬", name: "KOMMUNIKATIONSSTÄRKE", percentage: 90, hint: "Mit verängstigten Patienten, Angehörigen und unter Zeitdruck klar und beruhigend kommunizieren", priority: "important" },
      { icon: "🗂️", name: "ORGANISATIONSTALENT", percentage: 85, hint: "Chaotische ZNA-Situation? Du priorisierst und strukturierst auch im Trubel souverän", priority: "important" },
    ],
  },
  // 24. FGKP Onkologie
  {
    slug: "fgkp-onkologie",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Onkologie (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Onkologie",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Onkologie",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Onkologische Fachpflege • Menschen in der schwersten Zeit begleiten • Top Bezahlung",
    heroStats: "Onkologie-Fachkräfte Berlin stark gesucht • Wunschdienstplan",
    introText: "Onkologische Pflege ist mehr als medizinische Versorgung – du begleitest Menschen durch die vielleicht schwerste Zeit ihres Lebens. Mit deiner Fachweiterbildung Onkologie kennst du Zytostatika, Nebenwirkungsmanagement und Palliativpflege. Dein Wissen rettet nicht nur Leben – es gibt Würde.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – onkologische Stationen und Tageskliniken in Berlin nach deinen Präferenzen",
      "🤝 Fester Ansprechpartner – versteht die Besonderheiten onkologischer Pflege, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Onkologie bei Persos!",
    benefitsIntro: "Du pflegst onkologische Patienten mit Fachkompetenz und Herz – und willst endlich fair bezahlt werden?",
    aufgaben: [
      { icon: "💊", title: "Zytostatika-Applikation", description: "Du verabreichst Chemotherapeutika sicher und fachgerecht, kennst die Schutzmaßnahmen und überwachst Patienten während der Therapie." },
      { icon: "🩺", title: "Nebenwirkungsmanagement", description: "Übelkeit, Mukositis, Infektionen, Fatigue – du erkennst onkologische Nebenwirkungen früh und handelst sofort." },
      { icon: "❤️", title: "Psychoonkologische Begleitung", description: "Du begleitest Patienten und Angehörige emotional durch Diagnose, Therapie und Krankheitsverlauf – mit Einfühlungsvermögen und Fachkompetenz." },
      { icon: "🌿", title: "Palliativpflege", description: "Du begleitest sterbende Patienten würdevoll und unterstützt Angehörige in der Trauer." },
    ],
    skills: [
      { icon: "🎓", name: "FACHWEITERBILDUNG ONKOLOGIE", percentage: 100, hint: "Abgeschlossene Fachweiterbildung Onkologie oder nachgewiesene onkologische Berufserfahrung erforderlich", priority: "required" },
      { icon: "💊", name: "ZYTOSTATIKA-EXPERTISE", percentage: 100, hint: "Sichere Handhabung und Applikation von Chemotherapeutika – du kennst die Sicherheitsvorschriften", priority: "required" },
      { icon: "❤️", name: "EMPATHIEVERMÖGEN", percentage: 100, hint: "Onkologische Pflege ist emotionale Schwerstarbeit – du bringst echte Menschlichkeit mit", priority: "required" },
      { icon: "🧘", name: "EMOTIONALE STABILITÄT", percentage: 95, hint: "Du begleitest Menschen durch Diagnose, Therapie und manchmal den Tod – du hast deine eigene Resilienz entwickelt", priority: "required" },
      { icon: "🩺", name: "ONKOLOGISCHES FACHWISSEN", percentage: 100, hint: "Tumorentitäten, Therapieschemata, Staging – du bist fachlich auf dem neuesten Stand", priority: "required" },
      { icon: "💬", name: "KOMMUNIKATIONSSTÄRKE", percentage: 90, hint: "Schwierige Gespräche führen – mit Patienten, Angehörigen und im multidisziplinären Team", priority: "important" },
    ],
  },
  // 25. FGKP OP-Pflege
  {
    slug: "fgkp-op-pflege",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für OP-Pflege (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in OP-Pflege",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP OP-Pflege",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Präzision im OP • Instrumentieren & Circulieren • Top-Gehalt Berlin",
    heroStats: "OP-Pflegefachkräfte Berlin dringend gesucht • Top-OPs",
    introText: "OP-Pflege ist Präzisionsarbeit. Als Instrumentier- oder Circulations-Pflegekraft bist du integraler Teil jedes Eingriffs – deine Vorbereitung, dein Überblick und deine Fachkompetenz machen erfolgreiche Operationen erst möglich. Bei Persos wirst du für diese anspruchsvolle Arbeit entsprechend bezahlt.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – OP-Dienste in Berlins besten Kliniken nach deinen Präferenzen",
      "🤝 Fester Ansprechpartner – kennt den OP-Bereich, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP OP-Pflege bei Persos!",
    benefitsIntro: "Du arbeitest im OP, kennst jeden Handgriff und willst einen Arbeitgeber, der deine Präzisionsarbeit fair vergütet?",
    aufgaben: [
      { icon: "🔪", title: "Instrumentieren", description: "Du reichst Instrumente vorausschauend, kennst den Ablauf verschiedenster Eingriffe und antizipierst die nächsten Schritte des Operateurs." },
      { icon: "🏥", title: "Circulations-Pflege", description: "Du koordinierst den OP-Saal, überwachst Sterilität, managst Lagerung und Positionierung und sorgst für reibungslose Abläufe." },
      { icon: "🧹", title: "OP-Vorbereitung und Nachbereitung", description: "Von der Saalvorbereitung über das Einschleusen bis zur Aufbereitung von Instrumenten – du hältst den OP einsatzbereit." },
      { icon: "⚠️", title: "Sterilitätssicherung", description: "Keimfreies Arbeiten ist nicht verhandelbar. Du kennst Hygienestandards und überwachst deren Einhaltung konsequent." },
    ],
    skills: [
      { icon: "🎓", name: "WEITERBILDUNG OP-PFLEGE/OTA", percentage: 100, hint: "Fachweiterbildung OP-Pflege, OTA-Ausbildung oder nachgewiesene OP-Erfahrung erforderlich", priority: "required" },
      { icon: "🔪", name: "INSTRUMENTIERKENNTNISSE", percentage: 100, hint: "Verschiedene Fachgebiete und Operationsarten – du kannst dich schnell in neue OP-Teams einarbeiten", priority: "required" },
      { icon: "🎯", name: "PRÄZISION", percentage: 100, hint: "Im OP gibt es keinen Spielraum für Ungenauigkeit – du arbeitest penibel und gewissenhaft", priority: "required" },
      { icon: "⚡", name: "ANTIZIPATION", percentage: 90, hint: "Du weißt einen Schritt voraus was als nächstes benötigt wird – das macht dich zum wertvollen Teammitglied", priority: "required" },
      { icon: "🧘", name: "STRESSRESISTENZ", percentage: 90, hint: "Notfall-OPs, lange Operationen, wechselnde Teams – du bleibst ruhig und fokussiert", priority: "important" },
      { icon: "🤝", name: "TEAMFÄHIGKEIT", percentage: 90, hint: "OP ist Teamarbeit in Reinform – mit Chirurgen, Anästhesisten und Pflegekollegen", priority: "important" },
    ],
  },
  // 26. FGKP Palliativ- & Hospizpflege
  {
    slug: "fgkp-palliativ-hospiz",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Palliativ- und Hospizpflege (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Palliativ- und Hospizpflege",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Palliativ- & Hospizpflege",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Würde am Lebensende • Schmerz lindern • Begleitung mit Herz",
    heroStats: "Palliativfachkräfte in Berlin sehr gefragt • Sinnvolle Arbeit",
    introText: "Palliativpflege ist eine Berufung. Du begleitest Menschen am Ende ihres Lebens so, dass jeder letzte Moment Würde und Ruhe hat. Deine Fachweiterbildung Palliativpflege macht dich zu einem der wertvollsten Spezialisten im Pflegesystem – und bei Persos wird das wirklich honoriert.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – Palliativstationen, Hospize und SAPV-Teams in Berlin nach deinen Wünschen",
      "🤝 Fester Ansprechpartner – versteht die Besonderheiten der Palliativpflege, 24/7 erreichbar",
      googleRatingClaimTeam,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Palliativpflege bei Persos!",
    benefitsIntro: "Du begleitest Menschen am Ende ihres Lebens und willst einen Arbeitgeber, der diese besondere Arbeit versteht und wertschätzt?",
    aufgaben: [
      { icon: "💊", title: "Palliative Schmerztherapie", description: "Du setzt ärztliche Schmerztherapie fachgerecht um, erkennst unzureichende Symptomkontrolle und handelst sofort für bestmögliche Lebensqualität." },
      { icon: "❤️", title: "Sterbebegleitung", description: "Du begleitest Sterbende würdevoll und respektvoll – physisch, psychisch und spirituell, je nach individuellem Bedarf." },
      { icon: "👨‍👩‍👧", title: "Trauerbegleitung der Angehörigen", description: "Du unterstützt Familien vor, während und nach dem Tod ihres Angehörigen mit Fachwissen und menschlicher Wärme." },
      { icon: "🌿", title: "Symptommanagement", description: "Dyspnoe, Übelkeit, Angst, Unruhe – du kennst palliative Symptome und deren Linderung auf Fachebene." },
    ],
    skills: [
      { icon: "🎓", name: "WEITERBILDUNG PALLIATIVPFLEGE", percentage: 100, hint: "Abgeschlossene Palliative-Care-Weiterbildung (160h+) oder Hospizerfahrung erforderlich", priority: "required" },
      { icon: "❤️", name: "EMPATHIEVERMÖGEN", percentage: 100, hint: "Tiefe Menschlichkeit ohne Sentimentalität – du bist professionell und herzlich zugleich", priority: "required" },
      { icon: "🧘", name: "EMOTIONALE REIFE", percentage: 100, hint: "Du hast deinen eigenen Umgang mit Sterben und Tod gefunden – und bleibst dabei professionell und stabil", priority: "required" },
      { icon: "💊", name: "PALLIATIVMEDIZINISCHES WISSEN", percentage: 95, hint: "Schmerztherapie nach WHO-Schema, Opioidmanagement, Symptomkontrolle – du kennst die Grundlagen tief", priority: "required" },
      { icon: "💬", name: "KOMMUNIKATIONSSTÄRKE", percentage: 95, hint: "Schwierige Gespräche über den Tod führen – mit Patienten, Angehörigen und im Team", priority: "important" },
      { icon: "🤝", name: "INTERDISZIPLINÄRE ZUSAMMENARBEIT", percentage: 90, hint: "Palliativteams sind multiprofessionell – du arbeitest auf Augenhöhe mit allen Beteiligten", priority: "important" },
    ],
  },
  // 27. FGKP Psychiatrie
  {
    slug: "fgkp-psychiatrie",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Psychiatrie (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Psychiatrie",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Psychiatrie",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Psychiatrische Fachpflege • Krisen deeskalieren • Menschen stabilisieren",
    heroStats: "Psychiatrie-Fachkräfte in Berlin stark nachgefragt • Wunschdienstplan",
    introText: "Psychiatrische Pflege ist eine der komplexesten und gesellschaftlich wichtigsten Disziplinen. Du pflegst Menschen in psychischen Krisen, begleitest sie durch die Behandlung und hilfst ihnen zurück in ein stabiles Leben. Deine Fachweiterbildung Psychiatrie ist in Berlin sehr gefragt – und bei Persos wirst du dafür bezahlt.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – psychiatrische Stationen und Tageskliniken in ganz Berlin",
      "🤝 Fester Ansprechpartner – versteht psychiatrische Besonderheiten, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Psychiatrie bei Persos!",
    benefitsIntro: "Du pflegst psychiatrisch erkrankte Menschen und willst einen Arbeitgeber, der diese anspruchsvolle Arbeit fair honoriert?",
    aufgaben: [
      { icon: "🧠", title: "Psychiatrische Bezugspflege", description: "Du bist feste Bezugspflegeperson, baust tragfähige therapeutische Beziehungen auf und begleitest Patienten durch den gesamten Behandlungsprozess." },
      { icon: "🛡️", title: "Krisenintervention & Deeskalation", description: "Du erkennst psychiatrische Krisen frühzeitig und wendest Deeskalationstechniken professionell an – verbale Deeskalation vor allem anderen." },
      { icon: "💊", title: "Medikamentenmanagement & Adhärenz", description: "Du sicherst die Medikamenteneinnahme, erkennst Nebenwirkungen früh und arbeitest an der Therapiemotivation der Patienten." },
      { icon: "🎯", title: "Milieutherapeutische Gestaltung", description: "Du gestaltest das therapeutische Milieu aktiv, leitest Gruppen und förderst soziale Kompetenzen und Alltagsfähigkeiten." },
    ],
    skills: [
      { icon: "🎓", name: "FACHWEITERBILDUNG PSYCHIATRIE", percentage: 100, hint: "Abgeschlossene 2-jährige Fachweiterbildung Psychiatrie oder nachgewiesene psychiatrische Berufserfahrung erforderlich", priority: "required" },
      { icon: "💬", name: "THERAPEUTISCHE KOMMUNIKATION", percentage: 100, hint: "Aktives Zuhören, motivierende Gesprächsführung, Krisenintervention – Kommunikation ist dein wichtigstes Werkzeug", priority: "required" },
      { icon: "🧘", name: "EMOTIONALE STABILITÄT", percentage: 100, hint: "Psychiatrische Pflege ist psychisch belastend – du hast gesunde Resilienzstrategien entwickelt", priority: "required" },
      { icon: "🛡️", name: "DEESKALATIONSKOMPETENZ", percentage: 100, hint: "Verbale und nonverbale Deeskalation – du weißt wie Krisen entschärft werden", priority: "required" },
      { icon: "🤝", name: "THERAPEUTISCHE HALTUNG", percentage: 95, hint: "Nicht wertend, ressourcenorientiert, empathisch – deine professionelle Haltung macht den Unterschied", priority: "required" },
      { icon: "👥", name: "TEAMFÄHIGKEIT", percentage: 90, hint: "Psychiatrie ist Teamarbeit: Ärzte, Psychologen, Sozialarbeiter, Ergo – du arbeitest auf Augenhöhe mit allen", priority: "important" },
    ],
  },
  // 28. FGKP Rehabilitation / Langzeitpflege
  {
    slug: "fgkp-rehabilitation-langzeit",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    jobsTitel: "Fachkrankenpfleger/in Reha und Langzeitpflege (m/w/d)",
    title: "Fachgesundheits- und Krankenpfleger/in für Rehabilitation und Langzeitpflege (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Rehabilitation und Langzeitpflege",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Reha / Langzeitpflege",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Rehabilitation begleiten • Langzeitpflege gestalten • Lebensqualität erhalten",
    heroStats: "Reha-Fachkräfte in Berlin gesucht • Wunschdienstplan",
    introText: "In der Rehabilitation und Langzeitpflege begleitest du Menschen über lange Zeiträume – und erlebst echte Fortschritte. Du förderst Selbstständigkeit, erhältst Lebensqualität und arbeitest eng mit einem multidisziplinären Team zusammen. Deine Geduld und Fachkompetenz machen den Unterschied.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – Reha-Einrichtungen und Langzeitpflegezentren in Berlin nach deinen Wünschen",
      "🤝 Fester Ansprechpartner – kennt dein Fachgebiet, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Reha bei Persos!",
    benefitsIntro: "Du begleitest Menschen auf dem langen Weg zurück in die Selbstständigkeit – und willst dafür endlich fair bezahlt werden?",
    aufgaben: [
      { icon: "🔄", title: "Aktivierende Rehabilitationspflege", description: "Du förderst aktiv Mobilität, Selbstpflegekompetenz und Alltagsfähigkeiten – Fördern statt Übernehmen ist dein Grundprinzip." },
      { icon: "🎯", title: "Rehabilitationszielplanung", description: "Du arbeitest an individuellen Rehabilitationszielen mit, dokumentierst Fortschritte und passt Pflegemaßnahmen an den Rehabilitationsverlauf an." },
      { icon: "🤝", title: "Interdisziplinäre Zusammenarbeit", description: "Ergo, Physio, Logopädie, Sozialdienst, Ärzte – du bist der pflegerische Dreh- und Angelpunkt im Reha-Team." },
      { icon: "💪", title: "Langzeitpflege & Würde", description: "In der Langzeitpflege begleitest du Menschen über Monate und Jahre – du schaffst Vertrauen und erhältst Lebensqualität." },
    ],
    skills: [
      { icon: "🎓", name: "REHA-ERFAHRUNG", percentage: 100, hint: "Nachgewiesene Erfahrung in Rehabilitation oder Langzeitpflege erforderlich", priority: "required" },
      { icon: "🔄", name: "AKTIVIERENDE PFLEGE", percentage: 100, hint: "Bobath, Kinästhetik, Basale Stimulation – du kennst mindestens eine Methode und lebst das Konzept", priority: "required" },
      { icon: "💪", name: "GEDULD & AUSDAUER", percentage: 100, hint: "Rehabilitative Fortschritte kommen langsam – du bleibst motivierend und behältst das Ziel im Blick", priority: "required" },
      { icon: "👥", name: "INTERDISZIPLINÄRE TEAMFÄHIGKEIT", percentage: 90, hint: "Reha ist Teamarbeit – du arbeitest auf Augenhöhe mit allen Berufsgruppen", priority: "important" },
      { icon: "📋", name: "DOKUMENTATIONSKOMPETENZ", percentage: 85, hint: "Rehabilitationsverläufe müssen lückenlos dokumentiert werden – du dokumentierst präzise und zeitnah", priority: "important" },
      { icon: "❤️", name: "EMPATHIEVERMÖGEN", percentage: 100, hint: "Langzeitpflege bedeutet echte Beziehung – du bringst echte Fürsorge mit", priority: "required" },
    ],
  },
  // 29. FGKP Stroke Unit
  {
    slug: "fgkp-stroke-unit",
    landingpage: { href: "/pflegekraefte/pflegefachkraft/berlin/", text: "Mehr zur Arbeit als Pflegefachkraft in Berlin" },
    title: "Fachgesundheits- und Krankenpfleger/in für Stroke Unit (m/w/d)",
    seoBerufLang: "Fachkrankenpfleger/in Stroke Unit",
    seoVorteile: ["außertarifliche Bezahlung für deine Fachweiterbildung", "Wunschdienstplan", "Urlaubsgeld"],
    shortTitle: "FGKP Stroke Unit",
    category: "Fachkräfte mit Weiterbildung",
    categorySlug: "fgkp",
    heroTagline: "Schlaganfall-Spezialist • Zeit ist Gehirn • Höchste Fachkompetenz",
    heroStats: "Stroke-Unit-Fachkräfte in Berlin gesucht • Top-Kliniken",
    introText: "Auf der Stroke Unit zählt jede Minute. Du erkennst neurologische Verschlechterungen sofort, beherrschst Schlaganfall-spezifisches Monitoring und arbeitest im schnellsten medizinischen Team der Klinik. Deine Spezialisierung rettet Gehirnzellen – und bei Persos wird sie entsprechend vergütet.",
    highlights: [
      "💰 Außertarifliche Bezahlung – inkl. steuerfreier Zuschläge",
      "📅 Wunschdienstplan – Stroke Units in Berlins Top-Neurologiezentren",
      "🤝 Fester Ansprechpartner – versteht neurologische Akutpflege, 24/7 erreichbar",
      googleRatingClaimYou,
    ],
    expandableBenefits: [
      "Urlaubs- & Weihnachtsgeld",
      "Steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste",
      "BVG-Karte / Benzin-Zuschuss möglich",
      "Kita-Zuschuss möglich",
      "Betriebliche Altersvorsorge",
      "Jede gearbeitete Minute wird bezahlt",
    ],
    ctaText: "Klingt gut, oder? Starte als FGKP Stroke Unit bei Persos!",
    benefitsIntro: "Du arbeitest auf der Stroke Unit, weißt dass Zeit Gehirn ist – und willst einen Arbeitgeber, der deine Expertise wirklich honoriert?",
    aufgaben: [
      { icon: "🧠", title: "Schlaganfall-Monitoring", description: "Du überwachst kontinuierlich Bewusstsein, Motorik, Sprache und Vitalparameter – und erkennst jede neurologische Veränderung sofort." },
      { icon: "⚡", title: "Akutintervention beim Stroke", description: "Lyse-Überwachung, Thrombektomie-Vorbereitung, Blutdruckmanagement – du kennst das Stroke-Protokoll in- und auswendig." },
      { icon: "📊", title: "Neurologisches Assessment", description: "NIH Stroke Scale, Glasgow Coma Scale, Dysphagie-Screening – du führst pflegerische Assessments zuverlässig und wiederholt durch." },
      { icon: "🔄", title: "Frührehabilitation ab dem ersten Tag", description: "Du initiierst Frühmobilisation, Schlucktraining und Logopädie-Vorbereitung – Time is Brain gilt auch für die Reha." },
    ],
    skills: [
      { icon: "🎓", name: "NEUROLOGIE-/STROKE-ERFAHRUNG", percentage: 100, hint: "Nachgewiesene Erfahrung auf neurologischer Station oder Stroke Unit erforderlich", priority: "required" },
      { icon: "🧠", name: "NEUROLOGISCHES MONITORING", percentage: 100, hint: "NIH-SS, GCS, Pupillenreaktion – du erkennst Verschlechterungen in Echtzeit", priority: "required" },
      { icon: "⚡", name: "ENTSCHEIDUNGSSTÄRKE", percentage: 100, hint: "In der Akutphase zählen Minuten – du handelst sofort und richtig", priority: "required" },
      { icon: "🧘", name: "STRESSRESISTENZ", percentage: 95, hint: "Stroke-Alarme, Lyse-Zeitfenster, kritische Patienten – du bleibst fokussiert", priority: "required" },
      { icon: "💪", name: "BELASTBARKEIT", percentage: 90, hint: "Stroke Unit ist physisch und psychisch fordernd – du bist fit und resilient", priority: "important" },
      { icon: "🤝", name: "TEAMFÄHIGKEIT", percentage: 90, hint: "Stroke ist Teamarbeit: Neurologen, Radiologen, Interventionalisten – du koordinierst die Pflege", priority: "important" },
    ],
  },
];
