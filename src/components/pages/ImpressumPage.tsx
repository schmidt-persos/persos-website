const ImpressumPage = () => (
  <main className="py-16 md:py-24 bg-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="font-heading font-extrabold text-[36px] md:text-[48px] tracking-[-0.03em] text-slate-900 mb-10">
        Impressum
      </h1>

      <div className="space-y-10 text-[15px] text-slate-600 leading-relaxed">

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Angaben gemäß § 5 TMG</h2>
          <p>Persos Personal Services GmbH</p>
          <p>Joachimsthaler Straße 17</p>
          <p>10719 Berlin</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Vertreten durch</h2>
          <p>Persos Personal Services GmbH, vertreten durch ihren Geschäftsführer Benjamin Haas</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Kontakt</h2>
          <p>Telefon: <a href="tel:+4930208475040" className="text-sky-700 hover:underline">+49 30 208 475 040</a></p>
          <p>Telefax: +49 30 208 475 040</p>
          <p>E-Mail: <a href="mailto:persos@persos-personal.de" className="text-sky-700 hover:underline">persos@persos-personal.de</a></p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Registereintrag</h2>
          <p>Eintragung im Handelsregister.</p>
          <p>Registergericht: Amtsgericht Charlottenburg</p>
          <p>Registernummer: HRB 187467</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Umsatzsteuer</h2>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:</p>
          <p className="font-semibold text-slate-800">DE313215787</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Erlaubnis zur Arbeitnehmerüberlassung</h2>
          <p>Die Erlaubnis zur Arbeitnehmerüberlassung gemäß § 1 AÜG wurde erteilt durch die Bundesagentur für Arbeit, Agentur für Arbeit Kiel, ausgestellt am 07.06.2022.</p>
          <p className="mt-1 text-slate-500">Gültig seit 27. Juli 2017, seit 27. Juli 2020 unbefristet.</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Streitschlichtung</h2>
          <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Haftung für Inhalte</h2>
          <p>Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.</p>
          <p className="mt-3">Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Haftung für Links</h2>
          <p>Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.</p>
          <p className="mt-3">Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.</p>
        </section>

        <section>
          <h2 className="font-heading font-bold text-[20px] text-slate-900 mb-3">Urheberrecht</h2>
          <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.</p>
          <p className="mt-3">Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Ein Teil der Motive auf dieser Website wurde mit generativer KI erstellt; diese Bilder tragen den Hinweis „KI-generiert" und sind vollständig im <a href="/bildnachweis/" className="link-underline font-heading font-semibold text-sky-700">Bildnachweis</a> aufgeführt. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.</p>
        </section>

      </div>
    </div>
  </main>
);

export default ImpressumPage;
