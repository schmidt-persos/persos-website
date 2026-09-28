/**
 * Seiten-Skript der Editorial-Blogbeitraege (EditorialArtikel.astro), ohne React.
 * Stufe 1 (28.09.2026): Qualifikation zuerst vor dem Formular, Klickmessung zum Bewerbungsweg.
 * Ohne dieses Skript bleibt der Artikel vollstaendig; die Qualifikations-Knoepfe sind dann
 * verborgen und das Formular fragt die Berufsgruppe wie ueblich selbst ab.
 */
import { trackEvent } from '@/lib/analytics';

// Qualifikation zuerst: Knopf -> Wert an das Formular (KarriereBewerbung hoert auf persos:berufsgruppe).
const quali = document.querySelector<HTMLElement>('[data-quali]');
if (quali) {
  quali.hidden = false;
  quali.addEventListener('click', (e) => {
    const knopf = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-wert]');
    if (!knopf) return;
    quali.querySelectorAll('[data-wert]').forEach((k) => k.setAttribute('aria-pressed', String(k === knopf)));
    window.dispatchEvent(new CustomEvent('persos:berufsgruppe', { detail: knopf.dataset.wert }));
    quali.dataset.gewaehlt = 'ja';
    const erstesFeld = document.querySelector<HTMLInputElement>('#bewerbung input:not([type="hidden"])');
    erstesFeld?.focus({ preventScroll: false });
  });
}

// Klick zum Bewerbungsweg mit Position (checklist, persos, sidebar, ...), ohne personenbezogene Daten.
document.addEventListener('click', (e) => {
  const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-cta]');
  if (link) trackEvent('article_cta_click', { position: link.dataset.cta });
});
