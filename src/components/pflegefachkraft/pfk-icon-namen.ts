/** Die Namen der Linien-Icons in PfkIcon.astro. Eigene Datei, weil Astro einen
 *  mehrzeiligen `export type` im Frontmatter beim Bauen falsch zerlegt. */
export type PfkIconName =
  | 'coins' | 'calendar' | 'map-pin' | 'people' | 'headset' | 'clock'
  | 'clipboard' | 'route' | 'doc-check' | 'seal' | 'hospital' | 'care-home'
  | 'home-visit' | 'ecg' | 'rehab' | 'phone' | 'mail' | 'lock' | 'check'
  | 'arrow' | 'star' | 'quote' | 'plus' | 'whatsapp';

/** Die fuenf Einsatzort-Icons in PfkOrtIcon.astro (Runde 3). */
export type OrtIconName = 'krankenhaus' | 'pflegeheim' | 'ambulant' | 'intensiv' | 'reha';

/** Die fuenf Extra-Icons der Verguetungs-Buehne, Takt 4 (PfkExtraIcon.astro, Runde 4). */
export type ExtraIconName = 'minute' | 'urlaub' | 'ticket' | 'vorsorge' | 'kita';
