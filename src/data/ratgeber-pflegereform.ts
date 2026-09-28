/**
 * Alle Texte des Ratgebers /blog/pflegereform-pflegekraefte.
 *
 * Quelle des Wortlauts: ~/Downloads/03_Seiten_Copy.md (Textstand 28.09.2026),
 * Konzept: docs/KONZEPT-2026-09-28-ratgeber-pflegereform.md.
 * Der Wortlaut der Copy ist gesperrt. Was NICHT aus der Copy stammt, traegt
 * den Kommentar `NEU` und braucht die Freigabe des Owners.
 *
 * Quellenkuerzel [Q..]/[R..] stehen als `q`-Liste neben dem Absatz; die Seite
 * macht daraus hochgestellte Verweise auf den Quellenteil.
 */

export type Absatz = { text: string; q?: string[] };

export const SEITE = {
  pfad: '/blog/pflegereform-pflegekraefte',
  seoTitle: 'Pflegereform 2026: Gehalt & Tariftreue',
  description:
    'Was beim PNOG geplant ist, was für dein Gehalt gilt und worauf du bei Pflegejobs achten solltest. Mit Quellen und Einordnung für Pflegekräfte.',
  ogTitle: 'Pflegereform 2026: Was bedeutet das für deinen Pflegejob?',
  ogDescription:
    'Entwurf, geltendes Recht und dein Arbeitsangebot: Die wichtigsten Unterschiede zur Pflegereform verständlich erklärt.',
  kategorie: 'Pflege & Arbeitswelt',
  breadcrumb: ['Startseite', 'Ratgeber', 'Pflegereform für Pflegekräfte'],
  datum: '2026-09-28',
  // Bis zur Owner-Freigabe nicht indexieren (wie die Pflegefachkraft-Seite).
  noIndex: true,
};

export const HERO = {
  eyebrow: 'PERSOS Pflege-Ratgeber',
  h1: 'Pflegereform 2026: Was der Streit für deinen Pflegejob bedeutet',
  lead: 'Beim Streit um die Pflegereform geht es auch um die Bezahlung in der Langzeitpflege. Hier erfährst du, was der Entwurf vorsieht, welche Regeln heute gelten und welche Fragen du einem Arbeitgeber stellen solltest.',
  meta: 'Recherchestand: 28. September 2026 · Herausgeber: PERSOS Personal Services GmbH',
  sprung1: { text: 'Was gilt für mein Gehalt?', href: '#gehalt' },
  sprung2: { text: 'Arbeitsangebot prüfen', href: '#angebotscheck' },
  bildAlt: 'Zwei Pflegekräfte in blauer Dienstkleidung besprechen etwas an einem Tablet im Stationsflur',
};

export const WICHTIG = {
  h2: 'Das Wichtigste für dich',
  antwort: {
    text: 'Die aktuelle Reformdebatte ändert deinen Arbeitsvertrag nicht. Im veröffentlichten PNOG-Entwurf sind allerdings Eingriffe in die Tarif- und Vergütungsregeln der Langzeitpflege vorgesehen. Entscheidend ist deshalb die Unterscheidung zwischen dem, was politisch geplant ist, und den Ansprüchen, die aus deinem konkreten Arbeitsverhältnis bestehen.',
    q: ['Q03', 'Q06', 'Q07'],
  } as Absatz,
  status: {
    label: 'Status:',
    text: 'Referentenentwurf und politische Verhandlungen. In den für diesen Beitrag geprüften Quellen ist noch kein abgeschlossenes PNOG-Gesetzgebungsverfahren dokumentiert. Der für den 30. September angestrebte Kabinettstermin ist kein Nachweis eines bereits gefassten Beschlusses.',
    q: ['Q01', 'Q21'],
  },
  inhaltLabel: 'In diesem Artikel:',
  inhalt: [
    { text: 'Aktueller Streit', href: '#streit' },
    { text: 'Tarifregeln', href: '#tarifregeln' },
    { text: 'Dein Gehalt', href: '#gehalt' },
    { text: 'Arbeitsalltag', href: '#arbeitsalltag' },
    { text: 'Angebotscheck', href: '#angebotscheck' },
    { text: 'PERSOS', href: '#persos' },
    { text: 'Häufige Fragen', href: '#fragen' },
    { text: 'Quellen', href: '#quellen' },
  ],
};

/**
 * NEU: Status-Leiste. Termine und Fakten aus dem Dossier (Research & Strategie,
 * Abschnitt 2 und 3); Wortlaut der Leiste ist neu und braucht die Freigabe.
 * Vor Veroeffentlichung an der Primaerquelle neu pruefen (Kabinett 30.09.).
 */
export const STATUS_LEISTE: { wann: string; was: string; q?: string[]; art: 'war' | 'jetzt' | 'geplant' }[] = [
  { wann: 'Juni 2026', was: 'Referentenentwurf veröffentlicht', q: ['Q04', 'Q21'], art: 'war' },
  { wann: '10. Juni', was: 'Anhörung der Verbände', q: ['Q21'], art: 'war' },
  { wann: '23. September', was: 'Ankündigung im Bundestag', q: ['Q02'], art: 'war' },
  { wann: '28. September', was: 'Stand dieses Artikels', art: 'jetzt' },
  { wann: '30. September', was: 'Kabinett angestrebt', q: ['Q01'], art: 'geplant' },
  { wann: '2027 bis 2030', was: 'Fristen im Entwurf', q: ['Q04'], art: 'geplant' },
];

export const STREIT = {
  h2: 'Warum wird gerade über die Pflegereform gestritten?',
  absaetze: [
    {
      text: 'Union und SPD verhandeln über die Finanzierung der Pflegeversicherung und die Verteilung der Belastungen. Der Streit betrifft damit nicht nur Haushaltszahlen, sondern auch die Frage, welche Leistungen Pflegebedürftige erhalten und unter welchen finanziellen Bedingungen Einrichtungen arbeiten. Am 28. September berichtet Deutschlandfunk von noch offenen Finanzfragen vor der angestrebten Kabinettsbefassung.',
      q: ['Q01'],
    },
    {
      text: 'Für dich als Pflegekraft ist besonders relevant, was mit den Regeln zur Entlohnung und ihrer Finanzierung geschehen soll. Das Gesundheitsministerium stellt unter anderem die Begrenzung steigender Kosten heraus. Der Deutsche Berufsverband für Pflegeberufe fordert dagegen, Tariftreue und eine verlässliche Einkommensentwicklung zu erhalten.',
      q: ['Q03', 'Q12'],
    },
    {
      text: 'Nicht jede zugespitzte Überschrift beschreibt bereits eine beschlossene Veränderung. Deshalb schauen wir im Folgenden auf die einzelnen Regelungen und ihre Bedeutung für deinen Arbeitsalltag.',
    },
  ] as Absatz[],
};

/**
 * S04 "Weg des Geldes". Die Saetze sind der vollstaendige Wortlaut von Copy S04,
 * in der Reihenfolge der Copy auf die Takte der Buehne verteilt. `kamera` sagt,
 * wohin die Buehne in diesem Takt schaut (siehe RgGeldweg.astro).
 */
export const GELDWEG = {
  h2: 'Soll die Tariftreue in der Pflege ausgesetzt werden?',
  // NEU: Stationen und Beschriftungen der Buehne (Begriffe aus Copy S04/S05).
  stationen: [
    { titel: 'Versicherte', unter: 'zahlen Beiträge', icon: 'team' },
    { titel: 'Pflegeversicherung', unter: 'Zulassung und Vergütung', icon: 'kasse' },
    { titel: 'Pflegeeinrichtung', unter: 'dein Arbeitgeber', icon: 'haus' },
    { titel: 'Du', unter: 'deine Vergütung', icon: 'lohn' },
  ],
  strecken: ['Beiträge', 'Vergütung', 'Dein Lohn'],
  ventil: {
    titel: 'Entwurf',
    lang: { von: '02.01.2027', bis: '31.12.2030', was: 'Entlohnung und Refinanzierung' },
    kurz: { von: '02.01.2027', bis: '31.12.2029', was: 'Verfahrensregeln' },
  },
  schloss: { titel: 'Dein Vertrag', unter: 'Arbeitsvertrag · Tarifvertrag' },
  takte: [
    {
      kamera: 'ventil',
      text: 'Der veröffentlichte Entwurf mit Stand vom 5. Juni 2026 sieht eine befristete Nichtanwendung zentraler Entlohnungs- und Refinanzierungsregeln vor. Für diese Regelungen nennt er den Zeitraum vom **2. Januar 2027 bis zum 31. Dezember 2030**.',
      q: ['Q04'],
    },
    {
      kamera: 'fristen',
      text: 'Andere Verfahrensregelungen sind mit einer Frist bis Ende 2029 aufgeführt. Beide Zeiträume stehen im selben Entwurf und dürfen nicht verwechselt werden.',
      q: ['Q04'],
    },
    {
      kamera: 'einrichtung',
      text: 'Gemeint sind Vorgaben im Zulassungs- und Vergütungsrecht der Pflegeversicherung. Die Planung ist keine allgemeine Abschaffung von Tarifverträgen und kein pauschales Verbot von Gehaltserhöhungen.',
    },
    {
      kamera: 'schloss',
      text: 'Bestehende arbeits- und tarifvertragliche Ansprüche sind davon zu unterscheiden.',
      q: ['Q03', 'Q07'],
    },
    {
      kamera: 'ganz',
      h3: 'Warum das trotzdem wichtig ist',
      text: 'Einrichtungen müssen ihre Ausgaben finanzieren können. Die Frage, in welchem Umfang steigende Lohnkosten in der Vergütung berücksichtigt werden, ist deshalb für Arbeitgeber und Beschäftigte relevant.',
    },
    {
      kamera: 'ganz',
      text: 'Der DBfK warnt vor einer Schwächung der Arbeitsbedingungen und verlangt eine verlässliche Finanzierung tariforientierter Bezahlung.',
      q: ['Q12'],
    },
  ] as ({ kamera: 'ventil' | 'fristen' | 'einrichtung' | 'schloss' | 'ganz'; h3?: string } & Absatz)[],
  merksatz: {
    label: 'Merksatz:',
    text: 'Die Finanzierung einer Einrichtung und dein persönlicher Vergütungsanspruch hängen zusammen, sind aber nicht dieselbe rechtliche Frage.',
  },
};
