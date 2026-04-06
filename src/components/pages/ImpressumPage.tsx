
import AnimatedSection from "@/components/ui/AnimatedSection";

const Impressum = () => {
return (
    <main>
      {/* Mini Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gradient-to-br from-slate-900 to-sky-900 overflow-hidden">
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-extrabold text-[40px] md:text-[56px] text-white leading-tight">
            Impressum
          </h1>
          <p className="text-white/60 text-lg mt-2">Angaben gemäß § 5 TMG</p>
        </div>
      </section>

      {/* Content */}
      <section className="container max-w-3xl mx-auto py-16 md:py-24 px-4">
        <AnimatedSection>
          <div className="persos-gradient-border">
            <div className="persos-gradient-border-overlay !opacity-100" />
            <div className="persos-gradient-border-inner !p-8 md:!p-12">
            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3">
              Angaben gemäß § 5 TMG
            </h2>
            <div className="text-[15px] text-slate-600 leading-relaxed space-y-1">
              <p className="font-semibold text-slate-800">Persos Personal Services GmbH</p>
              <p>Joachimsthaler Str. 17</p>
              <p>10719 Berlin</p>
              <p className="mt-3">Vertreten durch:</p>
              <p>Geschäftsführer: [wird ergänzt]</p>
            </div>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Kontakt
            </h2>
            <div className="text-[15px] text-slate-600 leading-relaxed space-y-1">
              <p>Telefon: +49 30 208475040</p>
              <p>E-Mail: persos@persos-personal.de</p>
            </div>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Registereintrag
            </h2>
            <div className="text-[15px] text-slate-600 leading-relaxed space-y-1">
              <p>Eingetragen im Handelsregister</p>
              <p>Registergericht: Amtsgericht Charlottenburg</p>
              <p>Registernummer: HRB [wird ergänzt]</p>
            </div>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Umsatzsteuer-ID
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: [wird ergänzt]
            </p>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Erlaubnis zur Arbeitnehmerüberlassung
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Die unbefristete Erlaubnis zur Arbeitnehmerüberlassung gemäß § 1 AÜG wurde erteilt durch die Bundesagentur für Arbeit, Regionaldirektion Berlin-Brandenburg. Erlaubnisnummer: [wird ergänzt]
            </p>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <div className="text-[15px] text-slate-600 leading-relaxed space-y-1">
              <p>[Name wird ergänzt]</p>
              <p>Joachimsthaler Str. 17</p>
              <p>10719 Berlin</p>
            </div>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Haftungsausschluss
            </h2>
            <div className="text-[15px] text-slate-600 leading-relaxed space-y-4">
              <div>
                <p className="font-semibold text-slate-700 mb-1">Haftung für Inhalte</p>
                <p>
                  Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-700 mb-1">Haftung für Links</p>
                <p>
                  Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                </p>
              </div>
            </div>

            <h2 className="font-heading font-bold text-xl text-slate-900 mb-3 mt-8">
              Urheberrecht
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
};

export default Impressum;
