// Alle Header-Daten ausgelagert damit Header.tsx <250 Zeilen bleibt

export const einrichtungsLeistungen = [
  { label: "Arbeitnehmerüberlassung", href: "/einrichtungen/arbeitnehmerueberlassung/" },
  { label: "Personalvermittlung", href: "/einrichtungen/personalvermittlung/" },
  { label: "Team-Coaching", href: "/einrichtungen/team-coaching/" },
  { label: "Personal anfragen", href: "/einrichtungen/#anfrage" },
];

export const ueberLinks = [
  { label: "Das Team", href: "/ueber-uns/" },
  { label: "PROP ED MED", href: "/prop-ed-med/" },
];

export const navLinks = [
  { label: "Pflegekräfte", href: "/pflegekraefte/", hasDropdown: "pflege" as const },
  { label: "Einrichtungen", href: "/einrichtungen/", hasDropdown: "einrichtungen" as const },
  { label: "💡 Gehalt-Quiz", href: "/quiz/", hasDropdown: null },
  { label: "Ratgeber", href: "/blog/", hasDropdown: null },
  { label: "Über uns", href: "/ueber-uns/", hasDropdown: "ueber" as const },
  { label: "Kontakt", href: "/kontakt/", hasDropdown: null },
];
