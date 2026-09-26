// Runde 3: Einsatzorte-Leiste und Hero-Unterzeile, Handy (WebKit) und Desktop (Chrome),
// je vor/waehrend/nach der Einmal-Animation. Ziel: docs/screenshots/pfk-r3-orte-*.
// Aufruf: node scripts/pflegefachkraft-pruefung/aufnehmen-einsatzorte.cjs [zielordner]
const pw = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const D = process.argv[2] || process.env.HOME + '/dev/persos-pflegefachkraft/docs/screenshots';
const URL = 'http://localhost:4461/pflegekraefte/pflegefachkraft/berlin';
(async () => {
  const faelle = [
    { name: 'handy', engine: pw.webkit, opt: {}, vp: { width: 390, height: 664 } },
    { name: 'desktop', engine: pw.chromium, opt: { channel: 'chrome' }, vp: { width: 1440, height: 900 } },
  ];
  for (const f of faelle) {
    const b = await f.engine.launch(f.opt);
    const p = await b.newPage({ viewport: f.vp, deviceScaleFactor: 2 });
    await p.route(/googletagmanager/, (r) => r.abort());
    // Cookie-Banner einmal wegklicken (Zustimmung bleibt gespeichert), dann neu laden,
    // damit die Einmal-Animation frisch ablaeuft.
    await p.goto(URL, { waitUntil: 'load' });
    await p.getByRole('button', { name: 'Nur notwendige' }).click({ timeout: 4000 }).catch(() => {});
    await p.goto(URL, { waitUntil: 'load' });
    const leiste = p.locator('.pfk-netz');
    if (f.name === 'handy') {
      // Hero-Unterseite + Leiste zusammen zeigen: bis kurz vor die Leiste scrollen
      const y = await p.evaluate(() => document.querySelector('.pfk-hero__extra').getBoundingClientRect().top + scrollY - 160);
      await p.evaluate((y) => scrollTo(0, y), y);
    }
    let vorher = 0;
    for (const t of [30, 450, 900, 3200]) {
      await p.waitForTimeout(t - vorher); vorher = t;
      const an = await p.evaluate(() => document.querySelector('[data-pfk-orte]').classList.contains('is-an'));
      await p.screenshot({ path: `${D}/pfk-r3-orte-${f.name}-${t}ms.jpg`, type: 'jpeg', quality: 72, clip: f.name === 'handy' ? undefined : await leiste.boundingBox().then((bb) => ({ x: 0, y: Math.max(0, bb.y - 120), width: 1440, height: bb.height + 200 })) });
      console.log(f.name, t, 'ms  is-an =', an);
    }
    const breit = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    console.log(f.name, 'Seitenbreite', breit);
    await b.close();
  }
})();
