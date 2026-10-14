// Lohn-Buehne „warm und Teil der Seite“ (Konzept docs/KONZEPT-2026-10-09-lohnbuehne-motion.md, Teil IV § 11).
//
// Owner 09.10.2026: „Muss einfach waermer sein … diese Buehne und der Hintergrund … wirkt einfach so, als wenn
// das kein Teil der Seite ist.“ Dieser Pruefer macht das messbar und faehrt alle 15 Einstellungen ab
// (E01 Kopf … E15 Ausgang) in Chromium, WebKit und Firefox, Computer 1440×900 und Handy 390×664 / 375×553.
//
//   P1  Naht oben/unten: Pixelzeile ueber und unter der Abschnittskante, Farbabstand < 6
//   P2  kein Kasten: .pfk-vb__buehne (und ::before) ohne Hintergrund und Schatten, ab Takt 0
//   P3  Waerme: Seitengrund neben der Buehne Rot − Blau ≥ 8; Buehnen-Ausschnitt nie kalt (Rot − Blau ≥ 0)
//   P4  Lesbarkeit: jede sichtbare Textzeile gegen den Pixel-Hintergrund darunter, ≥ 4,5 (gross ≥ 3)
//   P5  Bewegung kommt zur Ruhe: 1,5 s und 1,7 s nach dem Wechsel < 0,5 % geaenderte Pixel (Buehne; Finale 2,6/2,8 s)
//   P6  gleichzeitig bewegte Gruppen der Buehne ≤ 3 (eine Hauptbewegung, zwei Nebenbewegungen; Licht zaehlt nicht)
//   P7  Kurven: keine cubic-bezier mit y > 1,3 in .pfk-vb-Regeln ausser Schalter und Haken
//   P8  Buehnen-Titel ≤ 7 Woerter
//   P9  Hoehepunkt (Takt 3): Zahl voll deckend, Saeule/Leiste/Chips/Titel ≤ .35; Kreis ≥ 40 % Buehnenhoehe (B)
//   P10 keine Textkollision auf der Buehne
//   P11 Wortlaut: jedes sichtbare Wort der Buehne steht in VERGUETUNG (src/data/pflegefachkraft-berlin.ts)
//   P12 reduzierte Bewegung: in #verguetung laeuft nach einem Wechsel keine Animation
//
// Gegenprobe (Regel 6): auf dem Stand vor dem Umbau (acda406) muessen P1, P2 und P3 ROT sein.
// Aufruf:  PFK_URL=http://localhost:<port>/<pfad> node scripts/pflegefachkraft-pruefung/pruefen-lohnbuehne-waerme.cjs
//          [--browser chromium,webkit,firefox] [--vp 1440,390,375] [--nur E03,E06] [--bilder <ordner>] [--defekt]
//   --defekt spielt den gemeldeten Defekt per Stil ein (Gegenprobe 2: Navy-Grund, Kasten, Federkurve) → muss rot werden.
// Exit 0 = gemessen gruen · 1 = gemessen rot · 2 = konnte nicht laufen (niemand weiss, was er gesagt haette).
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Playwright: Jede Fassung erwartet eigene Browser-Builds. Am 09.10.2026 fehlten fuer 1.59.1 (playwright-skill)
// Chromium-Headless 1217 und Firefox 1511; mit playwright-core 1.61.1 starteten alle drei. Deshalb: die erste
// Fassung nehmen, mit der der Browser wirklich startet (PW_PFAD setzt eine eigene an den Anfang).
const KANDIDATEN = [process.env.PW_PFAD, `${process.env.HOME}/.claude/skills/playwright-skill/node_modules/playwright`,
  `${process.env.HOME}/dev/pflegelohn-check/node_modules/playwright-core`, `${process.env.HOME}/dev/immo-homies/node_modules/playwright-core`].filter(Boolean);
async function starte(name) {
  const gruende = [];
  for (const k of KANDIDATEN) {
    try { const pw = require(k); const b = await pw[name].launch(); return { b, k }; } catch (e) { gruende.push(`${path.basename(path.dirname(path.dirname(k)))}: ${e.message.split('\n')[0].slice(0, 90)}`); }
  }
  throw new Error(gruende.join(' | '));
}

const URL = process.env.PFK_URL || 'http://localhost:4461/pflegekraefte/pflegefachkraft/berlin';
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : d; };
const BROWSER = arg('--browser', 'chromium,webkit,firefox').split(',');
const VP = arg('--vp', '1440,390,375').split(',').map(Number);
const NUR = arg('--nur', '') ? arg('--nur', '').split(',') : null;
const BILDER = arg('--bilder', '');
const DEFEKT = process.argv.includes('--defekt');
const HOEHE = { 1440: 900, 390: 664, 375: 553 };

// ── Wortlaut aus der Datenquelle (P11) ────────────────────────────────────────
const daten = fs.readFileSync(path.join(__dirname, '../../src/data/pflegefachkraft-berlin.ts'), 'utf8');
const block = daten.slice(daten.indexOf('export const VERGUETUNG'), daten.indexOf('} as const;', daten.indexOf('export const VERGUETUNG')));
const norm = (w) => w.toLowerCase().replace(/[.,:;!?()*„“"'’+]/g, '').replace(/ /g, ' ').trim();
const ERLAUBT = new Set();
for (const m of block.matchAll(/'([^']*)'/g)) m[1].replace(/\\u00a0/g, ' ').split(/\s+/).forEach((w) => ERLAUBT.add(norm(w)));
// Woerter aus dem Markup selbst (Zaehler „Extra 1 von 5“, „Im Paket“) und Ziffern
['extra', 'von', 'im', 'paket', '%', '', '-'].forEach((w) => ERLAUBT.add(w));

// ── Pixel-Helfer ──────────────────────────────────────────────────────────────
async function roh(buf) {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { d: data, w: info.width, h: info.height };
}
const px = (b, x, y) => { const i = (Math.min(b.h - 1, Math.max(0, y)) * b.w + Math.min(b.w - 1, Math.max(0, x))) * 3; return [b.d[i], b.d[i + 1], b.d[i + 2]]; };
function mittel(b, x0, y0, x1, y1, schritt = 3) {
  let r = 0, g = 0, bl = 0, n = 0;
  for (let y = Math.max(0, y0); y < Math.min(b.h, y1); y += schritt) for (let x = Math.max(0, x0); x < Math.min(b.w, x1); x += schritt) { const c = px(b, x, y); r += c[0]; g += c[1]; bl += c[2]; n++; }
  return n ? [r / n, g / n, bl / n] : [0, 0, 0];
}
// Hintergrund einer Textzeile: Median eines Rings 3–5 px AUSSERHALB ihres Rechtecks.
// Der Modus INNERHALB versagte am 09.10.2026: auf einem Verlauf zerfaellt der Grund in viele Toene,
// die gleichfarbigen Glyphen gewinnen (weisser Titel auf Navy ergab Kontrast 1,06).
function ring(b, x0, y0, x1, y1, a = 4) {
  const w = [];
  const nimm = (x, y) => { if (x >= 0 && y >= 0 && x < b.w && y < b.h) w.push(px(b, x, y)); };
  for (let x = x0 - a; x <= x1 + a; x += 2) { nimm(x, y0 - a); nimm(x, y1 + a); }
  for (let y = y0 - a; y <= y1 + a; y += 2) { nimm(x0 - a, y); nimm(x1 + a, y); }
  if (!w.length) return [255, 255, 255];
  return [0, 1, 2].map((k) => w.map((c) => c[k]).sort((u, v) => u - v)[Math.floor(w.length / 2)]);
}
function geaendert(a, c, x0, y0, x1, y1) {
  let n = 0, t = 0;
  for (let y = Math.max(0, y0); y < Math.min(a.h, y1); y += 2) for (let x = Math.max(0, x0); x < Math.min(a.w, x1); x += 2) {
    const p = px(a, x, y), q = px(c, x, y); t++;
    if (Math.abs(p[0] - q[0]) > 24 || Math.abs(p[1] - q[1]) > 24 || Math.abs(p[2] - q[2]) > 24) n++;
  }
  return t ? n / t : 0;
}
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const kontrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const abstand = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));

// ── Einstellungen ─────────────────────────────────────────────────────────────
const EINST = [
  { id: 'E01', art: 'kopf' }, { id: 'E02', takt: -1 }, { id: 'E03', takt: 0 }, { id: 'E04', takt: 1 }, { id: 'E05', takt: 2 },
  { id: 'E06', takt: 3 }, { id: 'E07', takt: 4, punkt: 0 }, { id: 'E08', takt: 4, punkt: 1 }, { id: 'E09', takt: 4, punkt: 2 },
  { id: 'E10', takt: 4, punkt: 3 }, { id: 'E11', takt: 4, punkt: 4 }, { id: 'E12', takt: 5 }, { id: 'E13', takt: 6 },
  { id: 'E14', art: 'finale' }, { id: 'E15', art: 'ausgang' },
];

async function lage(p) {
  return p.evaluate(() => {
    const s = document.querySelector('[data-pfk-verg]');
    const y = (el) => el.getBoundingClientRect().top + scrollY;
    const r = s.getBoundingClientRect();
    return {
      schritte: [...s.querySelectorAll('.pfk-vb__schritt')].map(y), punkte: [...s.querySelectorAll('.pfk-vb__extra')].map(y),
      rahmen: y(s.querySelector('.pfk-vb__rahmen')), kopf: y(s.querySelector('.pfk-vb__kopf')), knopf: y(s.querySelector('.pfk-vb__finale-knopf')), logo: y(s.querySelector('.pfk-vb__logo-buehne')),
      oben: r.top + scrollY, unten: r.bottom + scrollY, linie: +s.dataset.linie || innerHeight / 2, variante: s.dataset.variante || 'alt',
    };
  });
}
function zielY(e, L, h) {
  if (e.art === 'kopf') return L.kopf - 140;
  if (e.art === 'finale') return L.logo - h * 0.22; // Bild auf den Logo-Moment (Knopf-Mitte prueft aufnehmen-verguetung-takte)
  if (e.art === 'ausgang') return L.unten - h / 2;
  if (e.takt === -1) return L.schritte[0] - L.linie - 120; // 120 px bevor Takt 0 die Leselinie erreicht
  if (e.takt === 4) return L.punkte[e.punkt] - L.linie + 20;
  return L.schritte[e.takt] - L.linie + 40;
}

// Messungen im Browser: Zustand, Rechtecke, Stile
const imBrowser = () => {
  const s = document.querySelector('[data-pfk-verg]');
  const vis = (el) => { let o = 1; for (let e = el; e && e !== document.documentElement; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return 0; o *= +cs.opacity; } return o; };
  const rahmenEl = s.querySelector('.pfk-vb__rahmen');
  const buehne = s.querySelector('.pfk-vb__buehne');
  const rr = (rahmenEl || s).getBoundingClientRect();
  const bs = getComputedStyle(buehne), bv = getComputedStyle(buehne, '::before');
  const transparent = (c) => /rgba?\(\s*\d+,\s*\d+,\s*\d+,\s*0\s*\)|transparent/.test(c);
  const kasten = !(bs.backgroundImage === 'none' && transparent(bs.backgroundColor) && bs.boxShadow === 'none'
    && (bv.content === 'none' || bv.content === 'normal' || (transparent(bv.backgroundColor) && (bv.boxShadow === 'none' || /0\)\s*0px 0px 0px 1px|rgba\([^)]*,\s*0\)/.test(bv.boxShadow)))));
  // sichtbare Textblaetter
  const texte = [];
  const lauf = document.createTreeWalker(s, NodeFilter.SHOW_TEXT);
  const gesehen = new Set();
  for (let n = lauf.nextNode(); n; n = lauf.nextNode()) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement; if (gesehen.has(el)) continue; gesehen.add(el);
    if (el.closest('.sr-only, [aria-hidden="true"] .sr-only, script, style')) continue;
    const o = vis(el); if (o < 0.5) continue;
    // Ausdehnung der SCHRIFT, nicht des Absatzes: ein Block ist so breit wie sein Behaelter (09.10.: der Ring um
    // „ueber Tariflohn“ lag deshalb ausserhalb des Kreises auf Creme und meldete 2,8 statt 4,6)
    const rg = document.createRange(); rg.selectNodeContents(n);
    const b = rg.getBoundingClientRect(); if (b.width < 2 || b.height < 2 || b.bottom < 0 || b.top > innerHeight) continue;
    const cs = getComputedStyle(el);
    const ober = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, b.x + b.width / 2)), Math.min(innerHeight - 1, Math.max(0, b.y + b.height / 2)));
    // eigener Grund: naechster Vorfahr mit deckendem Hintergrund (Chip, Knopf, Karte). Dann wird INNEN gemessen
    // (Ring 3 px innerhalb seines Rands), sonst aussen um die Zeile. (09.10.: weisser Text auf blauem Chip ergab sonst 1,08)
    let grund = null;
    for (let e2 = el; e2 && e2 !== s; e2 = e2.parentElement) {
      const c2 = getComputedStyle(e2); const a2 = (c2.backgroundColor.match(/[\d.]+/g) || []).map(Number);
      if (c2.backgroundImage !== 'none' || (a2.length === 3 || (a2.length === 4 && a2[3] > 0.5))) { const r2 = e2.getBoundingClientRect(); if (r2.height < 140) grund = { x: r2.x, y: r2.y, w: r2.width, h: r2.height }; break; }
    }
    texte.push({ t: n.textContent.trim(), x: b.x, y: b.y, w: b.width, h: b.height, o, farbe: cs.color, grund, gross: parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700),
      // oben = der Treffer an der Schriftmitte ist das Element selbst (oder ein Kind). Ein Treffer auf einen VORFAHREN heisst:
      // die Schrift ist dort abgeschnitten oder verdeckt (09.10.: zuklappende Zeile meldete sonst eine Kollision)
      oben: !!ober && (ober === el || el.contains(ober)),
      // von ANDEREM TEXT ueberdeckt = Kollision (Gegenprobe 09.10.: der oben-Filter allein warf genau das Opfer weg);
      // von einer Karte/Flaeche verdeckt = keine Kollision
      ueberText: !!ober && !ober.contains(el) && !el.contains(ober) && [...ober.childNodes].some((k) => k.nodeType === 3 && k.textContent.trim()), buehne: !!el.closest('.pfk-vb__buehne'), clip: cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text' });
  }
  // R3 gilt fuer die BUEHNE: Gruppen = Titelbereich, Saeule/Leiste, Zahl, Paket, Paket-Karte, Bewerbung, Kreis, ganzer Rahmen.
  // Licht (Himmel, Sonne, Kamera-Szene, Grund, Glut) zaehlt nicht mit, die Textspalte und der Kopf liegen ausserhalb.
  // (09.10.2026 nachgeschaerft: die erste Fassung zaehlte Textspalte und Hintergrundfarbe mit.)
  const GRUPPEN = ['.pfk-vb__titel-buehne', '.pfk-vb__saeule', '.pfk-vb__zahl', '.pfk-vb__paketkarte', '.pfk-vb__paket', '.pfk-vb__bewerbung', '.pfk-vb__kreis'];
  const ebene = (el) => {
    if (el.matches('.pfk-vb__rahmen')) return 'rahmen';
    if (!el.closest('.pfk-vb__buehne') || el.closest('.pfk-vb__himmel, .pfk-vb__glut, .pfk-vb__horizont, .pfk-vb__boden') || el.matches('.pfk-vb__szene, .pfk-vb__buehne')) return null;
    const g = GRUPPEN.find((sel) => el.closest(sel));
    return g ? g.slice(9) : null;
  };
  const anim = (document.getAnimations ? document.getAnimations() : []).filter((a) => a.playState === 'running' && a.effect && a.effect.target && s.contains(a.effect.target) && a.effect.getTiming().iterations !== Infinity
    // nur, was sich JETZT bewegt: Uebergaenge in ihrer Verzoegerung zaehlen nicht (09.10. nachgeschaerft)
    && (() => { const ct = a.effect.getComputedTiming(); return ct.progress !== null && ct.progress > 0 && ct.progress < 1; })());
  const ebenen = [...new Set(anim.map((a) => ebene(a.effect.target)).filter(Boolean))];
  const deck = (sel) => { const el = s.querySelector(sel); return el ? vis(el) : null; };
  const kreis = s.querySelector('.pfk-vb__kreis');
  const titel = [...s.querySelectorAll('.pfk-vb__titel')].filter((el) => vis(el) > 0.5).map((el) => el.textContent.trim().split(/\s+/).length);
  return {
    takt: s.dataset.takt, punkt: s.dataset.punkt, rahmen: { x: rr.x, y: rr.y, w: rr.width, h: rr.height }, kasten, texte, ebenen, alleAnim: anim.length,
    hoch: { zahl: deck('.pfk-vb__zahl'), saeule: deck('.pfk-vb__saeule'), leiste: deck('.pfk-vb__leiste'), chips: deck('.pfk-vb__chips'), titel: deck('.pfk-vb__titel'),
      kreisH: kreis && vis(kreis) > 0.5 ? kreis.getBoundingClientRect().height : 0, buehneH: buehne.getBoundingClientRect().height },
    titelWoerter: titel, abschnitt: { oben: s.getBoundingClientRect().top, unten: s.getBoundingClientRect().bottom },
  };
};

// P7: Kurven aus den Stylesheets (einmal je Seite)
const kurven = () => {
  const boese = [];
  const geh = (regeln) => { for (const r of regeln) {
    if (r.cssRules && !r.selectorText) { geh(r.cssRules); continue; }
    if (!r.selectorText || !/pfk-vb/.test(r.selectorText)) continue;
    for (const m of r.cssText.matchAll(/cubic-bezier\(\s*([\d.]+)\s*,\s*([-\d.]+)\s*,\s*([\d.]+)\s*,\s*([-\d.]+)\s*\)/g)) {
      if ((+m[2] > 1.3 || +m[4] > 1.3) && !/pfk-schalter|pfk-vb__bhaken|--mg-akzent/.test(r.selectorText + (r.cssText.includes('--mg-akzent:') ? '--mg-akzent' : ''))) boese.push(r.selectorText.slice(0, 60) + ' ' + m[0]);
    }
  } };
  for (const sh of document.styleSheets) { try { geh(sh.cssRules); } catch { /* fremd */ } }
  return boese;
};

// Gegenprobe 2: Navy-Grund (P1/P3), Kasten (P2), Federkurve (P7), Zeile in die Ziffer geschoben (P10)
const DEFEKT_CSS = `.pfk-vb__mittel{margin-top:-70px!important}.pfk-vb{background:#1a2a44!important;--grund:#1a2a44!important}.pfk-vb__buehne{background:#123!important;box-shadow:0 0 0 1px #fff!important}.pfk-vb *{transition-timing-function:cubic-bezier(.3,1.8,.6,1)!important}`;

async function seite(b, vp, extra = {}) {
  const ctx = await b.newContext({ viewport: { width: vp, height: HOEHE[vp] }, deviceScaleFactor: BILDER ? 2 : 1, ...extra });
  const p = await ctx.newPage();
  await p.route(/googletagmanager|google-analytics|hs-scripts|hsforms|hubspot/, (r) => r.abort());
  const antwort = await p.goto(URL, { waitUntil: 'load', timeout: 45000 });
  if (!antwort || antwort.status() >= 400) throw new Error(`Seite antwortet ${antwort && antwort.status()}`);
  await p.getByRole('button', { name: 'Nur notwendige' }).click({ timeout: 3000 }).catch(() => {});
  if (DEFEKT) await p.addStyleTag({ content: DEFEKT_CSS });
  await p.waitForTimeout(600);
  return { p, ctx };
}

(async () => {
  let rot = 0;
  const zeilen = [];
  const melde = (wo, pr, ok, info) => { if (ok === false) rot++; zeilen.push(`${wo.padEnd(22)} ${pr.padEnd(4)} ${ok === null ? 'n/a ' : ok ? 'ok  ' : 'ROT '} ${info || ''}`); };
  for (const name of BROWSER) {
    let b;
    try { const s0 = await starte(name); b = s0.b; console.log(`${name} ${b.version()} aus ${s0.k}`); } catch (e) { console.error(`Browser ${name} startet nicht: ${e.message}`); process.exit(2); }
    for (const vp of VP) {
      const wo0 = `${name}/${vp}`;
      let s;
      try { s = await seite(b, vp); } catch (e) { console.error(`${wo0}: ${e.message}`); await b.close(); process.exit(2); }
      const { p } = s;
      const h = HOEHE[vp];
      const k = await p.evaluate(kurven);
      melde(wo0, 'P7', k.length === 0, k.length ? k.slice(0, 3).join(' | ') : '');
      const L = await lage(p);
      // P1 Naht oben und unten: Abschnittskante in die Fenstermitte legen
      for (const [kante, y] of [['oben', L.oben], ['unten', L.unten]]) {
        await p.evaluate((yy) => scrollTo({ top: yy, behavior: "instant" }), y - h / 2); await p.waitForTimeout(900);
        const kanteY = await p.evaluate((w) => { const r = document.querySelector('[data-pfk-verg]').getBoundingClientRect(); return Math.round(w === 'oben' ? r.top : r.bottom); }, kante);
        const bild = await roh(await p.screenshot());
        const f = bild.w / vp;
        const a = mittel(bild, 0, Math.round((kanteY - 5) * f), Math.round(24 * f), Math.round((kanteY - 3) * f), 1);
        const c = mittel(bild, 0, Math.round((kanteY + 3) * f), Math.round(24 * f), Math.round((kanteY + 5) * f), 1);
        const d = abstand(a, c);
        melde(wo0, 'P1', d < 6, `Naht ${kante}: ${a.map(Math.round)} gegen ${c.map(Math.round)} (Abstand ${Math.round(d)})`);
      }
      for (const e of EINST) {
        if (NUR && !NUR.includes(e.id)) continue;
        const wo = `${wo0}/${e.id}`;
        const Lz = await lage(p);
        await p.evaluate((yy) => scrollTo({ top: yy, behavior: "instant" }), zielY(e, Lz, h));
        await p.waitForTimeout(200);
        const m200 = await p.evaluate(imBrowser);
        // Finale (E14/E15) hat eine eigene, laengere Abfolge (Logo, Texte, Knopf, ein Impuls bis ~2,2 s)
        await p.waitForTimeout(e.art === 'finale' || e.art === 'ausgang' ? 2400 : 1300);
        const b1 = await roh(await p.screenshot());
        await p.waitForTimeout(200);
        const buf2 = await p.screenshot();
        const b2 = await roh(buf2);
        const m = await p.evaluate(imBrowser);
        const f = b2.w / vp;
        if (BILDER) { fs.mkdirSync(BILDER, { recursive: true }); fs.writeFileSync(path.join(BILDER, `${name}-${vp}-${e.id}.jpg`), await sharp(buf2).jpeg({ quality: 78 }).toBuffer()); }
        const buehnenBild = e.takt !== undefined;
        if (e.takt !== undefined) {
          const zOk = m.takt === String(e.takt) && (e.punkt === undefined || m.punkt === String(e.punkt));
          melde(wo, 'Z', zOk, `takt ${m.takt} punkt ${m.punkt}`);
        }
        // P2 kein Kasten (ab Takt 0)
        if (buehnenBild && e.takt >= 0) melde(wo, 'P2', !m.kasten, m.kasten ? 'Buehne hat Hintergrund/Schatten' : '');
        // P3 Waerme: Seitengrund am linken Rand (Fenstermitte) und Buehnen-Ausschnitt
        if (buehnenBild && e.takt <= 5) {
          const rand = mittel(b2, 0, Math.round(h * 0.55 * f), Math.round(6 * f), Math.round(h * 0.6 * f), 1);
          const R = m.rahmen;
          const aus = mittel(b2, Math.round(R.x * f), Math.round(Math.max(0, R.y) * f), Math.round((R.x + R.w) * f), Math.round(Math.min(h, R.y + R.h) * f), 4);
          const warm = rand[0] - rand[2], nieKalt = aus[0] - aus[2];
          melde(wo, 'P3', warm >= 8 && nieKalt >= 0, `Grund R−B ${Math.round(warm)} · Buehne R−B ${Math.round(nieKalt)}`);
        }
        // P4 Lesbarkeit
        const schlecht = [];
        for (const t of m.texte) {
          // unter der festen Kopfleiste (64 px) liegt der Ring auf Weiss: nicht messbar, nicht sichtbar
          if (!t.oben || t.clip || t.o < 0.9 || t.y < 72) continue;
          const farbe = (t.farbe.match(/[\d.]+/g) || []).map(Number);
          if (farbe.length === 4 && farbe[3] < 0.9) continue;
          const bg = t.grund
            ? ring(b2, Math.round((t.grund.x + 3) * f), Math.round((t.grund.y + 3) * f), Math.round((t.grund.x + t.grund.w - 3) * f), Math.round((t.grund.y + t.grund.h - 3) * f), 0)
            : ring(b2, Math.round(t.x * f), Math.round(t.y * f), Math.round((t.x + t.w) * f), Math.round((t.y + t.h) * f), Math.round(4 * f));
          const kr = kontrast(farbe.slice(0, 3), bg);
          if (kr < (t.gross ? 3 : 4.5)) schlecht.push(`„${t.t.slice(0, 24)}“ ${kr.toFixed(2)}`);
        }
        melde(wo, 'P4', schlecht.length === 0, schlecht.slice(0, 3).join(' | '));
        // P5 Ruhe (Buehne bzw. ganzes Fenster ausserhalb der Buehne)
        const R = buehnenBild ? m.rahmen : { x: 0, y: 64, w: vp, h: h - 64 };
        const anteil = geaendert(b1, b2, Math.round(R.x * f), Math.round(Math.max(0, R.y) * f), Math.round((R.x + R.w) * f), Math.round(Math.min(h, R.y + R.h) * f));
        melde(wo, 'P5', anteil < 0.005, `nach 1,5 s noch ${(anteil * 100).toFixed(2)} % in Bewegung`);
        // P6 Ebenen
        if (buehnenBild) melde(wo, 'P6', m200.ebenen.length <= 3, `${m200.ebenen.length} Ebenen (${m200.alleAnim} Animationen): ${m200.ebenen.join(', ')}`);
        // P8 Titel
        if (buehnenBild) melde(wo, 'P8', m.titelWoerter.length ? Math.max(...m.titelWoerter) <= 7 : null, m.titelWoerter.join('/'));
        // P9 Hoehepunkt
        if (e.takt === 3) {
          const H = m.hoch;
          const neben = ['saeule', 'leiste', 'chips', 'titel'].filter((n) => H[n] !== null && H[n] > 0.36);
          const kreisOk = L.variante !== 'film' || H.kreisH >= 0.4 * H.buehneH;
          melde(wo, 'P9', H.zahl !== null && H.zahl >= 0.95 && neben.length === 0 && kreisOk, `Zahl ${H.zahl && H.zahl.toFixed(2)} · zu deutlich: ${neben.join(',') || '—'} · Kreis ${Math.round(H.kreisH)}/${Math.round(H.buehneH)}`);
        }
        // P10 Textkollision auf der Buehne
        if (buehnenBild) {
          // nur Text, der an seiner Mitte oben liegt: verdeckte Karten im Stapel sind keine Kollision
          const bt = m.texte.filter((t) => t.buehne && t.o >= 0.5 && (t.oben || t.ueberText));
          const koll = [];
          for (let i = 0; i < bt.length; i++) for (let j = i + 1; j < bt.length; j++) {
            const a = bt[i], c = bt[j];
            // nur das mittlere Band der Zeile (70 %): Ober- und Unterraum der Schrift ueberlappen bei grosser Ziffer
            // (132 px, Zeilenhoehe .95) die naechste Zeile, ohne dass sich Glyphen beruehren (09.10. „60“×„ueber Tariflohn“)
            const ay = a.y + a.h * .15, ah = a.h * .7, cy = c.y + c.h * .15, ch = c.h * .7;
            const ix = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x), iy = Math.min(ay + ah, cy + ch) - Math.max(ay, cy);
            const innen = (u, v) => u.x >= v.x - 1 && u.y >= v.y - 1 && u.x + u.w <= v.x + v.w + 1 && u.y + u.h <= v.y + v.h + 1;
            if (ix > 2 && iy > 2 && !innen(a, c) && !innen(c, a)) koll.push(`„${a.t.slice(0, 14)}“×„${c.t.slice(0, 14)}“`);
          }
          melde(wo, 'P10', koll.length === 0, koll.slice(0, 2).join(' | '));
          // P11 Wortlaut
          const fremd = [...new Set(bt.flatMap((t) => t.t.split(/\s+/)).map(norm).filter((w) => w && !/^\d+$/.test(w) && !ERLAUBT.has(w)))];
          melde(wo, 'P11', fremd.length === 0, fremd.slice(0, 6).join(', '));
        }
      }
      await s.ctx.close();
      // P12 reduzierte Bewegung (je Browser einmal, Handy 390 bzw. erste Breite)
      if (vp === VP[VP.length - 1]) {
        const r = await seite(b, vp, { reducedMotion: 'reduce' });
        const Lr = await lage(r.p);
        let laufend = 0;
        for (const e of EINST.filter((x) => ['E03', 'E06', 'E07', 'E12', 'E14'].includes(x.id))) {
          await r.p.evaluate((yy) => scrollTo({ top: yy, behavior: "instant" }), zielY(e, Lr, HOEHE[vp])); await r.p.waitForTimeout(150);
          laufend += await r.p.evaluate(() => { const s = document.querySelector('[data-pfk-verg]'); return (document.getAnimations ? document.getAnimations() : []).filter((a) => a.playState === 'running' && a.effect && s.contains(a.effect.target)).length; });
        }
        melde(`${name}/${vp}/ruhig`, 'P12', laufend === 0, `${laufend} laufende Animationen`);
        await r.ctx.close();
      }
    }
    await b.close();
  }
  console.log(zeilen.join('\n'));
  const zaehl = (z) => zeilen.filter((l) => l.includes(' ' + z + ' ') && l.includes(' ROT ')).length;
  console.log('\nZusammenfassung ROT je Pruefung: ' + ['Z', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12'].map((z) => `${z} ${zaehl(z)}`).join(' · '));
  console.log(rot ? `ROT: ${rot} Befund(e)` : 'GRUEN: alle Pruefungen gemessen und bestanden');
  process.exit(rot ? 1 : 0);
})().catch((e) => { console.error('konnte nicht laufen:', e.message); process.exit(2); });
