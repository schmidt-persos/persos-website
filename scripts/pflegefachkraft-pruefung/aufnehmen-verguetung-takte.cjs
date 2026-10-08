// Verguetungs-Buehne Takt fuer Takt (Runde 3), Takt 4 Punkt fuer Punkt und Takt 5 mit
// Buehnenknopf (Runde 4). Druckt je Aufnahme data-takt, data-punkt und die Zahl.
// Gegenprobe Runde 4: in der Buehne kein <picture> und kein Zitat.
// Runde 5: Takt 4 zeigt im Text KEINE Liste (nur fuer Screenreader), Takt 6 blendet die
// Buehne aus, das Finale steht zentriert (Knopfmitte = Fenstermitte +-2 px).
// Faelle: Desktop 1440x900 (Chrome), Handy 390x664 und 375x553 (WebKit); dazu Neuladen
// mitten in der Sektion, ohne JS, reduzierte Bewegung.
// Aufruf: node scripts/pflegefachkraft-pruefung/aufnehmen-verguetung-takte.cjs [zielordner]
// Exit 0 = alle Takte wie erwartet erreicht, 2 = ein Takt stimmte nicht.
const pw = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const D = process.argv[2] || process.env.HOME + '/dev/persos-pflegefachkraft/docs/screenshots';
const URL = process.env.PFK_URL || 'http://localhost:4461/pflegekraefte/pflegefachkraft/berlin';
let fehler = 0;

async function seite(b, vp, extra = {}) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: 2, ...extra });
  await p.route(/googletagmanager/, (r) => r.abort());
  await p.goto(URL, { waitUntil: 'load' });
  await p.getByRole('button', { name: 'Nur notwendige' }).click({ timeout: 4000 }).catch(() => {});
  return p;
}
const zustand = (p) => p.evaluate(() => {
  const s = document.querySelector('[data-pfk-verg]');
  return { takt: s.dataset.takt, punkt: s.dataset.punkt, zahl: s.querySelector('[data-pfk-ziffer]').textContent, linie: +s.dataset.linie, vorn: [...s.querySelectorAll('.pfk-vb__karte.ist-vorn')].map((k) => k.dataset.karte).join(',') };
});

(async () => {
  const faelle = [
    { name: 'desktop', engine: pw.chromium, opt: { channel: 'chrome' }, vp: { width: 1440, height: 900 } },
    { name: 'handy390', engine: pw.webkit, opt: {}, vp: { width: 390, height: 664 } },
    { name: 'handy375', engine: pw.webkit, opt: {}, vp: { width: 375, height: 553 } },
  ];
  for (const f of faelle) {
    const b = await f.engine.launch(f.opt);
    const p = await seite(b, f.vp);
    const gegen = await p.evaluate(() => { const s = document.querySelector('[data-pfk-verg]'); return { bilder: s.querySelectorAll('picture, img:not(.pfk-vb__logo)').length /* Fotos; die Wortmarke im Finale ist kein Foto */, zitat: /Zeinab|Google-Bewertung/.test(s.textContent) }; });
    console.log(f.name, 'Gegenprobe KI-Foto/Zitat', JSON.stringify(gegen), gegen.bilder || gegen.zitat ? 'ROT' : 'ok');
    if (gegen.bilder || gegen.zitat) fehler++;
    // Anlauf: Sektion knapp vor Takt 0
    const tops = await p.evaluate(() => [...document.querySelectorAll('.pfk-vb__schritt')].map((el) => el.getBoundingClientRect().top + scrollY));
    const start = await p.evaluate(() => document.querySelector('.pfk-vb__rahmen').getBoundingClientRect().top + scrollY - 70);
    await p.evaluate((y) => scrollTo(0, y), start); await p.waitForTimeout(900);
    let z = await zustand(p);
    console.log(f.name, 'Anlauf', JSON.stringify(z));
    await p.screenshot({ path: `${D}/pfk-r5-verg-${f.name}-anlauf.jpg`, type: 'jpeg', quality: 72 });
    for (let i = 0; i < tops.length; i++) {
      const linie = (await zustand(p)).linie;
      await p.evaluate((y) => scrollTo(0, y), tops[i] - linie + 40);
      await p.waitForTimeout(1300);
      z = await zustand(p);
      let ok = z.takt === String(i) && z.zahl === (i >= 3 ? '60' : '0');
      if (i === 6) {
        const op = await p.evaluate(() => +getComputedStyle(document.querySelector('.pfk-vb__rahmen')).opacity);
        console.log(f.name, '  Buehne Deckkraft in Takt 6', op.toFixed(2));
        if (op > 0.05) ok = false;
      }
      if (!ok) fehler++;
      console.log(f.name, 'Takt', i, ok ? 'OK ' : 'FALSCH', JSON.stringify(z));
      await p.screenshot({ path: `${D}/pfk-r5-verg-${f.name}-takt${i}.jpg`, type: 'jpeg', quality: 72 });
      if (i === 4) {
        const liste = await p.evaluate(() => { const r = document.querySelector('.pfk-vb__extras').getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; });
        const okl = liste.w <= 1 && liste.h <= 1;
        if (!okl) fehler++;
        console.log(f.name, '  Liste im Text sichtbar?', okl ? 'nein, OK' : 'JA, FALSCH', JSON.stringify(liste));
        // jeden Punkt (Listenzeile) an die Leselinie fahren
        const pt = await p.evaluate(() => [...document.querySelectorAll('.pfk-vb__extra')].map((el) => el.getBoundingClientRect().top + scrollY));
        for (let j = 0; j < pt.length; j++) {
          await p.evaluate((y) => scrollTo(0, y), pt[j] - linie + 20);
          await p.waitForTimeout(1300);
          const zp = await zustand(p);
          const okp = zp.takt === '4' && zp.punkt === String(j) && zp.vorn === String(j);
          if (!okp) fehler++;
          console.log(f.name, '  Punkt', j, okp ? 'OK ' : 'FALSCH', JSON.stringify(zp));
          await p.screenshot({ path: `${D}/pfk-r5-verg-${f.name}-takt4-punkt${j}.jpg`, type: 'jpeg', quality: 72 });
        }
      }
    }
    // Finale: zentriert, Knopf nach #bewerbung
    await p.evaluate(() => document.querySelector('.pfk-vb__finale-knopf').scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(1500);
    const fin = await p.evaluate(() => {
      const a = document.querySelector('.pfk-vb__finale-knopf'); const r = a.getBoundingClientRect();
      const l = document.querySelector('.pfk-vb__logo').getBoundingClientRect();
      const mitte = document.documentElement.clientWidth / 2;
      return { href: a.getAttribute('href'), knopfMitte: Math.round(r.x + r.width / 2), logoMitte: Math.round(l.x + l.width / 2), mitte: Math.round(mitte), logoBreite: Math.round(l.width) };
    });
    const okf = fin.href === '#bewerbung' && Math.abs(fin.knopfMitte - fin.mitte) <= 2 && Math.abs(fin.logoMitte - fin.mitte) <= 2;
    if (!okf) fehler++;
    console.log(f.name, 'Finale', okf ? 'OK ' : 'FALSCH', JSON.stringify(fin));
    await p.screenshot({ path: `${D}/pfk-r5-verg-${f.name}-finale.jpg`, type: 'jpeg', quality: 72 });
    const breit = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(f.name, 'scrollWidth', breit, breit > f.vp.width ? 'UEBERSTAND' : 'ok');
    if (breit > f.vp.width) fehler++;
    // Neuladen mitten in der Sektion (Takt 2): Zustand muss aus der Lage kommen
    const linie = (await zustand(p)).linie;
    await p.evaluate((y) => scrollTo(0, y), tops[2] - linie + 40);
    await p.reload({ waitUntil: 'load' }); await p.waitForTimeout(1200);
    z = await zustand(p);
    console.log(f.name, 'nach Neuladen', JSON.stringify(z));
    await b.close();
  }
  // Ohne JS und reduzierte Bewegung (Handy 390)
  const b = await pw.webkit.launch();
  const ohne = await seite(b, { width: 390, height: 664 }, { javaScriptEnabled: false });
  await ohne.locator('#verguetung').screenshot({ path: `${D}/pfk-r5-verg-ohne-js.jpg`, type: 'jpeg', quality: 72 });
  console.log('ohne JS: aufgenommen');
  const ruhig = await seite(b, { width: 390, height: 664 }, { reducedMotion: 'reduce' });
  const tops = await ruhig.evaluate(() => [...document.querySelectorAll('.pfk-vb__schritt')].map((el) => el.getBoundingClientRect().top + scrollY));
  const linie = (await zustand(ruhig)).linie;
  await ruhig.evaluate((y) => scrollTo(0, y), tops[3] - linie + 40); await ruhig.waitForTimeout(400);
  console.log('reduzierte Bewegung Takt 3', JSON.stringify(await zustand(ruhig)));
  await ruhig.screenshot({ path: `${D}/pfk-r5-verg-ruhig-takt3.jpg`, type: 'jpeg', quality: 72 });
  await b.close();
  console.log(fehler ? `ROT: ${fehler} Abweichung(en)` : 'GRUEN: alle Takte wie erwartet');
  process.exit(fehler ? 2 : 0);
})();
