// Filmstreifen der Lohn-Buehne (09.10.2026): alle 15 Einstellungen E01–E15 einer Variante in EINEM Bild,
// je Zeile Computer (1440) und Handy (390) nebeneinander, beschriftet. Motion-Engine-Regel F31: Ergebnisse
// als Film oder Filmstreifen zeigen, nie als Bericht. Eingabe sind die Bilder von
//   pruefen-lohnbuehne-waerme.cjs --bilder <ordner>   (Dateinamen <browser>-<breite>-<E>.jpg)
// Aufruf: node scripts/pflegefachkraft-pruefung/filmstreifen-lohnbuehne.cjs <ordner> <ziel.jpg> "<Titel>" [browser]
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const [ordner, ziel, titel = 'Lohn-Bühne', browser = 'chromium'] = process.argv.slice(2);
if (!ordner || !ziel) { console.error('Aufruf: <ordner> <ziel.jpg> "<Titel>" [browser]'); process.exit(2); }

const NAMEN = {
  E01: 'Kopf', E02: 'Anlauf', E03: 'Takt 0 · Das Fundament', E04: 'Takt 1 · Obendrauf', E05: 'Takt 2 · Steuerfrei',
  E06: 'Takt 3 · Zusammen (Höhepunkt)', E07: 'Extra 1 · Jede Minute bezahlt', E08: 'Extra 2 · Urlaubs- und Weihnachtsgeld',
  E09: 'Extra 3 · BVG-Abo', E10: 'Extra 4 · Altersvorsorge', E11: 'Extra 5 · Kita-Zuschuss', E12: 'Takt 5 · Deine Bewerbung',
  E13: 'Takt 6 · Ausklang', E14: 'Finale · Logo und Knopf', E15: 'Ausgang · Deine Aufgaben',
};
const BC = 960, BH = 300, LUFT = 24, KOPF = 44;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

(async () => {
  const zeilen = [];
  for (const e of Object.keys(NAMEN)) {
    const c = path.join(ordner, `${browser}-1440-${e}.jpg`);
    const h = path.join(ordner, `${browser}-390-${e}.jpg`);
    if (!fs.existsSync(c) || !fs.existsSync(h)) { console.error(`fehlt: ${e}`); continue; }
    const cb = await sharp(c).resize({ width: BC }).toBuffer({ resolveWithObject: true });
    const hb = await sharp(h).resize({ width: BH }).toBuffer({ resolveWithObject: true });
    zeilen.push({ e, cb, hb, hoehe: Math.max(cb.info.height, hb.info.height) });
  }
  if (!zeilen.length) { console.error('keine Bilder gefunden'); process.exit(2); }
  const breite = LUFT + BC + LUFT + BH + LUFT;
  const hoehe = 90 + zeilen.reduce((s, z) => s + KOPF + z.hoehe + LUFT, 0);
  const teile = [];
  const svg = [`<svg xmlns="http://www.w3.org/2000/svg" width="${breite}" height="${hoehe}"><style>t{font:700 22px Helvetica,Arial,sans-serif;fill:#1e293b}.k{font:600 17px Helvetica,Arial,sans-serif;fill:#9a3412}.g{font:500 14px Helvetica,Arial,sans-serif;fill:#64748b}</style>`,
    `<text x="${LUFT}" y="52" style="font:800 30px Helvetica,Arial,sans-serif;fill:#0f172a">${esc(titel)}</text>`,
    `<text x="${LUFT + BC + LUFT}" y="52" class="g" style="font:500 14px Helvetica,Arial,sans-serif;fill:#64748b">Computer 1440 · Handy 390</text>`];
  let y = 90;
  for (const z of zeilen) {
    svg.push(`<text x="${LUFT}" y="${y + 30}" class="k" style="font:700 18px Helvetica,Arial,sans-serif;fill:#9a3412">${z.e}</text><text x="${LUFT + 64}" y="${y + 30}" style="font:700 18px Helvetica,Arial,sans-serif;fill:#1e293b">${esc(NAMEN[z.e])}</text>`);
    teile.push({ input: z.cb.data, left: LUFT, top: y + KOPF });
    teile.push({ input: z.hb.data, left: LUFT + BC + LUFT, top: y + KOPF });
    y += KOPF + z.hoehe + LUFT;
  }
  svg.push('</svg>');
  await sharp({ create: { width: breite, height: hoehe, channels: 3, background: '#f5f1ea' } })
    .composite([{ input: Buffer.from(svg.join('')), left: 0, top: 0 }, ...teile])
    .jpeg({ quality: 80 }).toFile(ziel);
  console.log(`Filmstreifen ${zeilen.length} Einstellungen → ${ziel} (${breite}×${hoehe})`);
})().catch((e) => { console.error(e.message); process.exit(2); });
