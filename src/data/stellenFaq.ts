// Einzige Quelle für das Stellen-FAQ: speist das sichtbare FAQ (StellenFaq.tsx)
// UND das FAQPage-Schema in pages/jobs/[slug].astro. Wortlaut 1:1 wie zuvor im
// Schema. Der Satz „ist möglich" (unbefristeter Vertrag) ist Owner-Entscheidung
// vom 19.09. und bleibt exakt.
export interface FaqEintrag {
  frage: string;
  antwort: string;
}

// Stellen im Büro von Persos selbst: keine Schichtdienste in Einrichtungen. Für sie entfallen die
// Sätze zu Dienstzuschlägen und Dienstplan; ein Ersatztext wird nicht erfunden (14.10.2026).
const INTERN = ["buchhaltung-sachbearbeitung", "intern-bei-persos-personalmanagement"];

export function stellenFaq(job: { title: string; slug?: string }): FaqEintrag[] {
  const intern = !!job.slug && INTERN.includes(job.slug);
  const eintraege: FaqEintrag[] = [
    {
      frage: `Was verdiene ich als ${job.title} bei Persos?`,
      antwort: intern
        ? `Als ${job.title} bei Persos erhältst du eine außertarifliche Bezahlung deutlich über dem Branchendurchschnitt.`
        : `Als ${job.title} bei Persos erhältst du eine außertarifliche Bezahlung deutlich über dem Branchendurchschnitt, plus steuerfreie Zuschläge für Nacht-, Sonn- und Feiertagsdienste sowie Urlaubs- und Weihnachtsgeld nach TV GVP.`,
    },
    {
      frage: `Wie schnell kann ich als ${job.title} bei Persos starten?`,
      antwort:
        "In der Regel kannst du innerhalb von 48 Stunden nach deinem persönlichen Gespräch mit unserem Team starten. Wir kümmern uns um alle administrativen Schritte.",
    },
    {
      frage: "Gibt es bei Persos einen unbefristeten Vertrag?",
      antwort: "Ein unbefristeter Vertrag ab Tag 1 ist möglich. Sprich einfach unser Team bei Persos darauf an.",
    },
    {
      frage: "Kann ich meinen Dienstplan bei Persos selbst bestimmen?",
      antwort: "Du gibst uns deinen Wunschdienstplan – wir kümmern uns um passende Einsätze. Keine aufgezwungenen Schichten.",
    },
  ];
  return intern ? eintraege.filter((e) => !e.frage.includes("Dienstplan")) : eintraege;
}
