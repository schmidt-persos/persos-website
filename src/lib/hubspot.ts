// Zentrale HubSpot-Hilfsfunktion fuer Form C (Fachkraft Bewerbung).
//
// Hintergrund: Die HubSpot-Property "berufsgruppe" ist ein Dropdown. Ein Dropdown
// nimmt nur exakt passende Optionswerte an. Passt ein gesendeter Wert nicht,
// verwirft HubSpot dieses Feld still und ohne Fehlermeldung. Genau so sind
// Bewerbungen ohne Berufsgruppe entstanden.
//
// Diese Funktion garantiert, dass die Berufsgruppe IMMER zusaetzlich im freien
// Textfeld "message" landet. Dieses Feld speichert HubSpot unabhaengig vom
// Dropdown immer. Damit kann die Berufsgruppe nie wieder verloren gehen, ganz
// ohne Aenderung in HubSpot.
//
// Wird der Wert leer uebergeben, steht "KEINE ANGABE" in der Nachricht. So faellt
// sofort auf, wenn ein Formular keinen Beruf liefert, statt dass es still bleibt.

export function berufsgruppeNote(berufsgruppe?: string, extra?: string): string {
  const bg = (berufsgruppe || "").trim() || "KEINE ANGABE";
  const parts = [`Berufsgruppe: ${bg}`];
  const ex = (extra || "").trim();
  if (ex) parts.push(ex);
  return parts.join(" | ");
}

// ── Wenn HubSpot die Anfrage NICHT annimmt ───────────────────────────────────
//
// Der Grund, warum es diese Funktion gibt: `fetch()` wirft bei einer Ablehnung
// NICHT. Ein 400 von HubSpot erfuellt die Promise ganz normal. Ein Formular, das
// nur `try { await fetch(...) } catch {}` hat, haelt deshalb jede Ablehnung fuer
// einen Erfolg — es leitet auf die Danke-Seite weiter und meldet Google Ads eine
// Conversion, waehrend die Bewerbung nirgends ankommt.
//
// Diese Funktion macht den Ausfall an drei Stellen sichtbar:
//   1. der Bewerber erfaehrt es und bekommt einen Weg, der trotzdem funktioniert
//   2. GA4 bekommt `form_error` statt eines stillen Nichts
//   3. es wird KEINE Erfolgs-Conversion gefeuert
export function meldeSendefehler(formId: string) {
  if (typeof window === "undefined") return;

  try {
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({
      event: "form_error",
      form_id: formId,
      lp_path: window.location.pathname,
    });
  } catch (_) {}

  // Bewusst ohne Framework und ohne Zustand in der Komponente: diese Meldung
  // muss in allen zehn Formularen identisch funktionieren, auch in denen, die
  // gar keinen Fehlerzustand kennen.
  try {
    if (document.getElementById("persos-sendefehler")) return;
    const box = document.createElement("div");
    box.id = "persos-sendefehler";
    box.setAttribute("role", "alert");
    box.style.cssText = [
      "position:fixed", "left:50%", "bottom:24px", "transform:translateX(-50%)",
      "z-index:2147483647", "max-width:min(92vw,440px)", "box-sizing:border-box",
      "padding:16px 18px", "border-radius:14px", "background:#7f1d1d", "color:#fff",
      "font:500 14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
      "box-shadow:0 12px 40px rgba(0,0,0,.35)", "border:1px solid rgba(255,255,255,.22)",
    ].join(";");
    box.innerHTML =
      '<strong style="display:block;font-size:15px;margin-bottom:4px">Das hat leider nicht geklappt</strong>' +
      'Deine Anfrage konnte gerade nicht übermittelt werden. Bitte versuche es noch einmal — ' +
      'oder ruf uns direkt an: <a href="tel:+4930208475040" style="color:#fff;font-weight:700">030 20847504-0</a>.';
    document.body.appendChild(box);
    window.setTimeout(() => { try { box.remove(); } catch (_) {} }, 15000);
  } catch (_) {}
}
