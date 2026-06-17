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
