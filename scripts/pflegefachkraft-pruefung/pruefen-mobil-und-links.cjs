const pw = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const URL = process.env.PFK_URL || 'http://localhost:4461/pflegekraefte/pflegefachkraft/berlin';
(async () => {
  let rot = 0;
  for (const [name, typ, opts] of [['webkit', pw.webkit, {}], ['chrome', pw.chromium, { channel: 'chrome' }]]) {
    const b = await typ.launch(opts);
    for (const [w, h] of [[390, 664], [375, 553], [430, 740], [360, 640]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: name === 'chrome', hasTouch: true, deviceScaleFactor: 2 });
      const p = await ctx.newPage(); await p.route(/googletagmanager/, r => r.abort());
      await p.goto(URL, { waitUntil: 'networkidle' });
      const erst = await p.evaluate(() => {
        const cta = document.querySelector('.pfk-hero__cta').getBoundingClientRect();
        const h1 = document.querySelector('#pfk-h1').getBoundingClientRect();
        const img = document.querySelector('.pfk-hero__img').getBoundingClientRect();
        return { ctaUnten: Math.round(cta.bottom), h1Oben: Math.round(h1.top), bildOben: Math.round(img.top), bildHoehe: Math.round(img.height) };
      });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); } });
      const quer = await p.evaluate(() => {
        const w = innerWidth, raus = [];
        for (const el of document.querySelectorAll('.pfk-seite *, .pfk-kopf *, .pfk-fuss *')) {
          const r = el.getBoundingClientRect(); if (!r.width) continue;
          if (r.right > w + 0.5 || r.left < -0.5) {
            let a = el.parentElement, clip = false;
            while (a && a !== document.body) { const o = getComputedStyle(a).overflowX; if (o !== 'visible') { clip = true; break; } a = a.parentElement; }
            if (!clip) raus.push(el.className.toString().slice(0, 40));
          }
        }
        scrollTo(300, window.scrollY);
        return { sx: scrollX, sw: document.documentElement.scrollWidth, raus: raus.slice(0, 5) };
      });
      const ok = erst.ctaUnten <= h && quer.sx === 0 && quer.raus.length === 0 && erst.bildOben < erst.h1Oben;
      if (!ok) rot++;
      console.log(`${ok ? 'OK ' : 'ROT'} ${name} ${w}x${h}  CTA-Unterkante ${erst.ctaUnten}/${h}  Foto oben ${erst.bildOben} < H1 ${erst.h1Oben}  scrollX ${quer.sx}  ueberstehend ${quer.raus.length} ${quer.raus.join(',')}`);
      await ctx.close();
    }
    await b.close();
  }
  // Links, die die Seite verlassen
  const b = await pw.chromium.launch({ channel: 'chrome' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.route(/googletagmanager/, r => r.abort());
  await p.goto(URL, { waitUntil: 'networkidle' });
  const links = await p.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')));
  const erlaubt = (h) => h.startsWith('#') || h.startsWith('tel:') || h.startsWith('mailto:') || h.startsWith('https://wa.me/') || ['/impressum', '/datenschutz', '/bildnachweis'].includes(h);
  const weg = links.filter(h => !erlaubt(h));
  const anker = await p.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h)));
  console.log(`\nLinks gesamt ${links.length}, fuehren weg: ${weg.length} ${JSON.stringify([...new Set(weg)])}`);
  console.log(`Anker ohne Ziel: ${anker.length} ${JSON.stringify(anker)}`);
  const sp = await p.evaluate(() => ({ floating: !!document.querySelector('.fixed.bottom-6.right-6'), header: !!document.querySelector('#main-header'), loader: !!document.querySelector('#page-loader, .page-loader'), fussnote: /§\s*4\s*(PflBG|Pflegeberufegesetz)|Vorbehaltene Aufgabe/.test(document.body.innerText) }));
  console.log('Website-Header da:', sp.header, '| schwebender Knopf da:', sp.floating, '| §4-Satz da:', sp.fussnote);
  // § 4 PflBG: Owner 26.09. gestrichen, Ben 09.10.2026 (Punkt 7) wieder Ja -> muss jetzt DA sein.
  if (weg.length || anker.length || sp.header || sp.floating || !sp.fussnote) rot++;
  await b.close();
  console.log(rot ? `\nROT: ${rot}` : '\nALLES GRUEN');
  process.exit(rot ? 2 : 0);
})();
