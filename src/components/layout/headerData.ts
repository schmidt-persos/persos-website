// Alle Header-Daten ausgelagert damit Header.tsx <250 Zeilen bleibt

export const einrichtungsLeistungen = [
  { label: "Arbeitnehmerüberlassung", anchor: "#leistungen" },
  { label: "Personalvermittlung", anchor: "#personalvermittlung" },
  { label: "Team-Coaching", anchor: "#coaching" },
  { label: "Beratung", anchor: "#beratung" },
];

export const ueberLinks = [
  { label: "Das Team", href: "/ueber-uns" },
  { label: "PROP ED MED", href: "/prop-ed-med" },
];

export const navLinks = [
  { label: "Pflegekräfte", href: "/pflegekraefte", hasDropdown: "pflege" as const },
  { label: "Einrichtungen", href: "/einrichtungen", hasDropdown: "einrichtungen" as const },
  { label: "Über uns", href: "/ueber-uns", hasDropdown: "ueber" as const },
  { label: "Kontakt", href: "/kontakt", hasDropdown: null },
];
