// Baut alle Markenbilder aus dem EINEN blauen Schriftlogo (src/assets/persos-logo.webp).
// Owner 14.10.2026: „überall das normale Persos-Personal-Schriftlogo, das blaue" — das 3D-Logo
// (logo-persos.png, og-persos.png, Favicons) ist damit abgelöst.
//
//   node scripts/bau-markenbilder.mjs
//
// Schreibt nach public/:
//   og-persos.png        1200×630, weiß, Schriftlogo mittig (Vorschaubild bei geteilten Links)
//   persos-logo.png      Schriftlogo als PNG auf Weiß (Logo in Google-Daten: JobPosting, Ratgeber)
//   favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png (180), favicon.ico (32)
//                        das ganze Schriftlogo mittig auf Weiß
//
// Die Quelle hat nur 300×125 px. Größer als 1,5-fach wird nicht gerechnet, sonst verschwimmt es.
// Kommt eine schärfere Originaldatei, nur src/assets/persos-logo.webp ersetzen und neu laufen lassen.

import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const QUELLE = 'src/assets/persos-logo.webp';
const WEISS = { r: 255, g: 255, b: 255, alpha: 1 };

const { width: W } = await sharp(QUELLE).metadata();

// Quadratisches Symbol: das GANZE Schriftlogo unverändert, mittig auf Weiß (Owner 14.10.: „das ganze Logo").
// Bei 16/32 px ist die Schrift nicht lesbar — erkennbar bleibt die blaue Marke; ab 180 px ist sie lesbar.
async function symbol(groesse) {
  const logo = await sharp(QUELLE).resize({ width: Math.round(groesse * 0.94) }).png().toBuffer();
  return sharp({ create: { width: groesse, height: groesse, channels: 4, background: WEISS } })
    .composite([{ input: logo, gravity: 'center' }]).png().toBuffer();
}

const fav16 = await symbol(16), fav32 = await symbol(32), touch = await symbol(180);
writeFileSync('public/favicon-16x16.png', fav16);
writeFileSync('public/favicon-32x32.png', fav32);
writeFileSync('public/apple-touch-icon.png', touch);

// favicon.ico: ICO-Hülle mit eingebettetem PNG (32×32) — von allen aktuellen Browsern gelesen.
const kopf = Buffer.alloc(6); kopf.writeUInt16LE(0, 0); kopf.writeUInt16LE(1, 2); kopf.writeUInt16LE(1, 4);
const eintrag = Buffer.alloc(16);
eintrag.writeUInt8(32, 0); eintrag.writeUInt8(32, 1); eintrag.writeUInt8(0, 2); eintrag.writeUInt8(0, 3);
eintrag.writeUInt16LE(1, 4); eintrag.writeUInt16LE(32, 6); eintrag.writeUInt32LE(fav32.length, 8); eintrag.writeUInt32LE(22, 12);
writeFileSync('public/favicon.ico', Buffer.concat([kopf, eintrag, fav32]));

// Schriftlogo auf Weiß als PNG (Google-Daten) und Vorschaubild 1200×630.
await sharp(QUELLE).flatten({ background: '#ffffff' }).png().toFile('public/persos-logo.png');
const logoGross = await sharp(QUELLE).resize({ width: Math.round(W * 1.5) }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: WEISS } })
  .composite([{ input: logoGross, gravity: 'center' }]).png().toFile('public/og-persos.png');

console.log('geschrieben: og-persos.png, persos-logo.png, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png, favicon.ico');
