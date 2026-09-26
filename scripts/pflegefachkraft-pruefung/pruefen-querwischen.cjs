const pw = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
(async () => {
  const b = await pw.webkit.launch();
  const ctx = await b.newContext({ ...pw.devices['iPhone 13'] });
  const p = await ctx.newPage(); await p.route(/googletagmanager/, r => r.abort());
  await p.goto(process.argv[2], { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => {
    const quer = [...document.querySelectorAll('body *')].filter(el => { const o = getComputedStyle(el).overflowX; return (o === 'auto' || o === 'scroll') && el.scrollWidth > el.clientWidth + 2; }).map(el => el.className.toString().slice(0, 40) + ' ' + el.scrollWidth + '/' + el.clientWidth);
    const zwischen = [...document.elementsFromPoint(195, 80)].slice(0, 4).map(e => e.tagName + '.' + String(e.className).slice(0, 50));
    return { quer, zwischen };
  });
  console.log('seitlich scrollbare Behaelter:', r.quer.length, JSON.stringify(r.quer));
  console.log('bei y=80:', JSON.stringify(r.zwischen));
  await b.close();
  process.exit(r.quer.length ? 2 : 0);
})();
