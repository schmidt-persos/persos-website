const pw = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const D = process.env.HOME + '/dev/persos-pflegefachkraft/docs/screenshots';
(async () => {
  const b = await pw.chromium.launch({ channel: 'chrome' });
  // Desktop: Ablauf nach dem Hineinscrollen
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.route(/googletagmanager/, r => r.abort());
  await p.goto('http://localhost:4461/pflegekraefte/pflegefachkraft/berlin', { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '.fixed.bottom-0.inset-x-0.z-50{display:none!important}' });
  const y = await p.evaluate(() => document.querySelector('[data-pfk-prozess]').getBoundingClientRect().top + scrollY - 300);
  await p.evaluate((y) => scrollTo(0, y), y);
  const buehne = p.locator('.pfk-prozess .container');
  for (const t of [0, 700, 1300, 2600]) {
    await p.waitForTimeout(t === 0 ? 50 : t - [0, 700, 1300, 2600][[0, 700, 1300, 2600].indexOf(t) - 1]);
    const an = await p.evaluate(() => document.querySelectorAll('.pfk-prozess__schritt.ist-an').length);
    await buehne.screenshot({ path: `${D}/pfk-prozess-ablauf-${t}ms.jpg`, type: 'jpeg', quality: 70 });
    console.log('desktop', t, 'ms: aktiv', an);
  }
  await p.close();
  // Handy: Zustand je Scroll-Lage
  p = await b.newPage({ viewport: { width: 390, height: 664 }, deviceScaleFactor: 1 }); await p.route(/googletagmanager/, r => r.abort());
  await p.goto('http://localhost:4461/pflegekraefte/pflegefachkraft/berlin', { waitUntil: 'networkidle' });
  const top = await p.evaluate(() => document.querySelector('[data-pfk-prozess]').getBoundingClientRect().top + scrollY);
  for (const [i, off] of [[0, -500], [1, -250], [2, 0], [3, 350]].entries()) {
    await p.evaluate((y) => scrollTo(0, y), top + off[1]);
    await p.waitForTimeout(250);
    const z = await p.evaluate(() => ({ an: document.querySelectorAll('.pfk-prozess__schritt.ist-an').length, f: getComputedStyle(document.querySelector('[data-pfk-prozess]')).getPropertyValue('--pfk-f') }));
    await p.screenshot({ path: `${D}/pfk-prozess-scroll-${i}.jpg`, type: 'jpeg', quality: 70 });
    console.log('handy Lage', i, 'aktiv', z.an, 'Linie', z.f);
  }
  // Sprung per Anker darf keinen falschen Zustand hinterlassen
  await p.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(250);
  console.log('nach Sprung ans Ende: aktiv', await p.evaluate(() => document.querySelectorAll('.pfk-prozess__schritt.ist-an').length));
  await b.close();
})();
