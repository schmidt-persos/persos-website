

import AnimatedSection from "@/components/ui/AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const sections = [
  {
    id: "allgemein",
    title: "Allgemeine Hinweise und Pflichtinformationen",
    content: (
      <div className="space-y-4">
        <div>
          <p className="font-semibold text-slate-700 mb-1">Verantwortliche Stelle</p>
          <p>Persos Personal Services GmbH<br />Joachimsthaler Str. 17<br />10719 Berlin</p>
          <p className="mt-2">Telefon: +49 30 208 475 040<br />E-Mail: persos@persos-personal.de</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Widerruf Ihrer Einwilligung zur Datenverarbeitung</p>
          <p>Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu reicht eine formlose Mitteilung per E-Mail an uns.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Beschwerderecht bei der zuständigen Aufsichtsbehörde</p>
          <p>Im Falle datenschutzrechtlicher Verstöße steht dem Betroffenen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Zuständige Aufsichtsbehörde ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit.</p>
        </div>
      </div>
    ),
  },
  {
    id: "hosting",
    title: "Hosting und Content Delivery",
    content: (
      <div className="space-y-4">
        <p>Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert. Hierbei kann es sich v.a. um IP-Adressen, Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten, Namen, Webseitenzugriffe und sonstige Daten, die über eine Website generiert werden, handeln.</p>
        <p>Der Einsatz des Hosters erfolgt im Interesse einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO).</p>
      </div>
    ),
  },
  {
    id: "datenerfassung",
    title: "Datenerfassung auf dieser Website",
    content: (
      <div className="space-y-4">
        <div>
          <p className="font-semibold text-slate-700 mb-1">Cookies</p>
          <p>Unsere Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Die meisten der von uns verwendeten Cookies sind so genannte „Session-Cookies". Sie werden nach Ende Ihres Besuchs automatisch gelöscht.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Kontaktformulare</p>
          <p>Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Bewerbungsformulare</p>
          <p>Wenn Sie sich über unser Online-Bewerbungsformular bewerben, erheben wir die dort angegebenen Daten (Name, Kontaktdaten, Qualifikation, Berufserfahrung) ausschließlich zum Zweck der Durchführung des Bewerbungsverfahrens gemäß Art. 88 DSGVO i.V.m. § 26 BDSG. Ihre Daten werden ausschließlich von den zuständigen Mitarbeitern unseres Unternehmens eingesehen.</p>
        </div>
      </div>
    ),
  },
  {
    id: "schriftarten",
    title: "Schriftarten",
    content: (
      <div className="space-y-4">
        <p>Diese Seite nutzt zur einheitlichen Darstellung von Schriftarten so genannte Google Fonts, die von Google bereitgestellt werden. Beim Aufruf einer Seite lädt Ihr Browser die benötigten Fonts in ihren Browsercache, um Texte und Schriftarten korrekt anzuzeigen.</p>
        <p>Zu diesem Zweck muss der von Ihnen verwendete Browser Verbindung zu den Servern von Google aufnehmen. Hierdurch erlangt Google Kenntnis darüber, dass über Ihre IP-Adresse unsere Website aufgerufen wurde. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.</p>
        <p className="text-sky-600 font-medium">Hinweis: Die Umstellung auf lokal gehostete Schriftarten ist geplant, um eine Datenübertragung an Google zu vermeiden.</p>
      </div>
    ),
  },
  {
    id: "google-bewertungen",
    title: "Google-Bewertungen",
    content: (
      <div className="space-y-4">
        <div>
          <p className="font-semibold text-slate-700 mb-1">Was wir anzeigen</p>
          <p>Auf unserer Startseite zeigen wir öffentlich zugängliche Bewertungen aus unserem Google-Unternehmensprofil: den abgekürzten Namen (Vorname und Anfangsbuchstabe des Nachnamens), die Sternebewertung, den Monat der Bewertung, den Bewertungstext sowie – sofern vorhanden – unsere eigene öffentliche Antwort.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Keine Datenübermittlung aus Ihrem Browser</p>
          <p>Die Bewertungen werden serverseitig abgerufen und bereits beim Erstellen der Website als statischer Text eingebaut. Beim Aufruf dieser Seite werden <strong>keine</strong> Verbindungen zu Google oder anderen Dritten hergestellt, keine Cookies gesetzt und keine Profilbilder von Google geladen – statt Profilbildern zeigen wir Initialen. Ihre IP-Adresse wird zu diesem Zweck nicht übertragen.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Auftragsverarbeiter</p>
          <p>Für den Abruf setzen wir SerpApi, LLC, 8 The Green #17538, Dover, DE 19901, USA ein. Die Verarbeitung erfolgt auf Grundlage eines Auftragsverarbeitungsvertrags nach Art. 28 DSGVO; die Übermittlung in die USA ist durch EU-Standardvertragsklauseln bzw. das EU-US Data Privacy Framework abgesichert. Übermittelt wird ausschließlich die Kennung unseres eigenen Google-Eintrags – <strong>keine Daten unserer Website-Besucher</strong>.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Rechtsgrundlage</p>
          <p>Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse an der transparenten Darstellung öffentlich zugänglicher Kundenmeinungen.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Speicherdauer und Widerspruch</p>
          <p>Die Bewertungen werden täglich neu abgerufen. Löschen Sie Ihre Bewertung bei Google, verschwindet sie innerhalb von 24 Stunden automatisch auch von unserer Website. Unabhängig davon genügt eine formlose Nachricht an persos@persos-personal.de, damit wir Ihre Bewertung sofort entfernen.</p>
        </div>
      </div>
    ),
  },
  {
    id: "rechte",
    title: "Ihre Rechte als betroffene Person",
    content: (
      <div className="space-y-4">
        <p>Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:</p>
        <ul className="list-disc list-inside space-y-1.5">
          <li><strong>Recht auf Auskunft</strong> (Art. 15 DSGVO)</li>
          <li><strong>Recht auf Berichtigung</strong> (Art. 16 DSGVO)</li>
          <li><strong>Recht auf Löschung</strong> (Art. 17 DSGVO)</li>
          <li><strong>Recht auf Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO)</li>
          <li><strong>Recht auf Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
          <li><strong>Recht auf Widerspruch</strong> (Art. 21 DSGVO)</li>
        </ul>
        <p>Zur Ausübung Ihrer Rechte wenden Sie sich bitte an: persos@persos-personal.de</p>
      </div>
    ),
  },
  {
    id: "formulare",
    title: "Kontaktformulare und Bewerbungen",
    content: (
      <div className="space-y-4">
        <div>
          <p className="font-semibold text-slate-700 mb-1">Welche Daten werden erhoben?</p>
          <p>Bei der Nutzung unserer Kontakt- und Bewerbungsformulare erheben wir: Vor- und Nachname, E-Mail-Adresse, Telefonnummer, sowie je nach Formular: Qualifikation, gewünschtes Arbeitsmodell, Berufserfahrung und Ihre Nachricht.</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Rechtsgrundlage</p>
          <p>Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt auf Grundlage eines berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO) bzw. zur Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO).</p>
        </div>
        <div>
          <p className="font-semibold text-slate-700 mb-1">Speicherdauer</p>
          <p>Ihre Daten werden nach Abschluss der Bearbeitung Ihrer Anfrage gelöscht, sofern keine gesetzlichen Aufbewahrungspflichten bestehen. Bewerbungsdaten werden spätestens 6 Monate nach Abschluss des Bewerbungsverfahrens gelöscht, es sei denn, Sie haben einer längeren Speicherung zugestimmt.</p>
        </div>
      </div>
    ),
  },
];

const Datenschutz = () => {
return (
    <main>
      {/* Mini Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gradient-to-br from-slate-900 to-sky-900 overflow-hidden">
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-extrabold text-[40px] md:text-[56px] text-white leading-tight">
            Datenschutzerklärung
          </h1>
          <p className="text-white/60 text-lg mt-2">Informationen zum Schutz Ihrer Daten</p>
        </div>
      </section>

      {/* Content */}
      <section className="container max-w-3xl mx-auto py-16 md:py-24 px-4">
        <AnimatedSection>
          <div className="persos-gradient-border">
            <div className="persos-gradient-border-overlay !opacity-100" />
            <div className="persos-gradient-border-inner !p-8 md:!p-12">
            <p className="text-[15px] text-slate-600 leading-relaxed mb-8">
              Der Schutz Ihrer persönlichen Daten ist uns ein besonderes Anliegen. Wir verarbeiten Ihre Daten daher ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, BDSG, TMG). In diesen Datenschutzinformationen informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung im Rahmen unserer Website.
            </p>

            <Accordion type="multiple" className="space-y-3">
              {sections.map((section) => (
                <AccordionItem
                  key={section.id}
                  value={section.id}
                  className="bg-slate-50 rounded-2xl border border-slate-200/40 px-6 overflow-hidden"
                >
                  <AccordionTrigger className="font-heading font-bold text-[16px] text-slate-900 hover:no-underline py-5">
                    {section.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-slate-600 leading-relaxed pb-5">
                    {section.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <p className="text-sm text-slate-400 mt-8">Stand: Februar 2026</p>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
};

export default Datenschutz;
