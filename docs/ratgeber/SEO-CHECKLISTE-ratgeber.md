# SEO/AEO-Checkliste für Ratgeberartikel (PERSOS) — Abnahmekriterium

Zusammengeführt am 28.09.2026 aus `docs/SEO_STRATEGY.md` (SS), `docs/SEO_SEMANTIK_INTERN.md` (SI), `docs/SEO_WAR_ROOM.md` (WR),
`docs/CONTENT_STRATEGY.md` (CS), `PERSOS_STANDARD.md` (PS) und dem Owner-Dossier (D). Maschinell geprüft von `scripts/gate-blog-semantik.mjs`,
soweit messbar (✱).

## Struktur und System
1. ✱ Artikel liegt in `src/content/blog/*.md` und läuft über `src/pages/blog/[slug].astro` (PS:38, D Umsetzung §1). Keine isolierte URL (D §6).
2. ✱ Erscheint in `/blog/` und in „Weitere Artikel“.
3. ✱ `<article>`, sichtbare Breadcrumb, genau eine H1 (SS:75), keine Überschriftensprünge (PS:503).
4. H2 als natürliche Leserfragen (PS:515, SS:62, D §5).
5. ✱ Kernantwort in den ersten 100 Wörtern (SS:60, SI:173).
6. ✱ Text, Quellen, FAQ im Ausgangs-HTML, ohne JS lesbar (D §7); nichts `hidden`/`opacity:0`.
7. ✱ Inhaltsverzeichnis serverseitig, jeder `#anker` existiert (D §7, D QA).

## Meta
8. ✱ Title ≤ 60 Zeichen inkl. „ | PERSOS“, Keyword vorn (PS:265, SI:137).
9. ✱ Meta-Description 150–160 Zeichen mit Handlungsaufruf (SS:9, PS:266).
10. ✱ Canonical absolut, www, mit `/` (PS:267).
11. ✱ `og:type=article`, eigenes `og:image` ≥ 1200 px, `max-image-preview:large` (PS:268-269, D §4/§7).
12. ✱ robots index, in Sitemap (PS:517, PS:250).
13. URL ohne Jahreszahl, Jahr im Titel (D §4).

## Strukturierte Daten
14. ✱ BlogPosting/Article mit headline, description, image, author (Organisation), publisher mit Logo, datePublished (echtes Datum), dateModified (D §4, Q16).
15. ✱ BreadcrumbList. FAQPage nur für sichtbare FAQ, kein Rich-Result-Versprechen (D §4).
16. Kein JobPosting, kein Rating, keine erfundene Person als Autor (D §4; Widerspruch SI:168/WR:245 → Dossier gilt).

## Inhalt und Ton
17. Primärbegriffe in Title, H1, erstem Absatz; Entitäten je einmal erklärt, dann konsistent.
18. Jede Zahl und jede Rechtsaussage mit Primärquelle, Quellenkürzel verlinkt (D, SS:63, WR:205).
19. ✱ Du-Form (PS:345). Keine Em-Dashes (CS:49). Kein „Kein X, sondern Y“ (CS:48), Ausnahme nur, wo Rechtsgenauigkeit es verlangt (begründet).
20. ✱ Verbotene Aussagen: bis 60 %, bis 5.200 €, 24 h, 24/7, 48 h, 100 % vertraulich, „§ 3 Nr. 31“, „Persos Personal GmbH“ (D Claim-Matrix).
21. Jede PERSOS-Aussage belegt (Repo-Fundstelle) oder vom GF bestätigt; sonst entschärft.
22. Datum sichtbar als `<time>`, Recherchestand, Änderungsprotokoll (D §3).

## Links
23. Raus: `/pflegekraefte/`, `/berlin/pflege-zeitarbeit/` (PS:302), passende Job-/Berufsseite mit Keyword-Anker (WR:88), `/ueber-uns/`, `/kontakt/`; Ziele mit `/`.
24. Nie auf noindex-Ads-Seiten oder nicht bestätigte Routen (D §6); alte Artikel erst nach deren Prüfung.
25. Rein: Blog-Übersicht, Abschnitt auf `/pflegekraefte` (D §6).

## Technik und Darstellung
26. Hero-Bild mit Herkunftseintrag, Alt-Text, width/height, nur LCP priorisiert (PS:194-198, D §7).
27. Kein Loader, eine mobile CTA-Leiste, kein Doppel-CTA (D §7).
28. LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (D §7).
29. Geprüft bei 320/390/768/1024/1440, ohne JS, reduzierte Bewegung (D QA).
30. Events ohne personenbezogene Daten oder Beträge (D §8).
