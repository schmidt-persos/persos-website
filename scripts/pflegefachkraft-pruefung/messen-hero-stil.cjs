const { chromium } = require(process.env.HOME + '/.claude/skills/playwright-skill/node_modules/playwright');
const PROPS = ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color','backgroundImage','paddingTop','paddingLeft','borderRadius','minHeight','height'];
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const [url, sel] of [['/pflegekraefte', { h1: 'section h1', lead: 'section h1 ~ *, section p.font-heading.font-medium', cta: 'section button.min-h-\\[52px\\]', micro: 'section p.italic' }], ['/pflegekraefte/pflegefachkraft/berlin', { h1: '#pfk-h1', lead: '.pfk-hero__lead', cta: '.pfk-hero__ctas .pfk-btn--orange', micro: '.pfk-hero__mikro' }]]) {
    for (const w of [390, 1440]) {
      const p = await b.newPage({ viewport: { width: w, height: 900 } }); await p.route(/googletagmanager/, r => r.abort());
      await p.goto('http://localhost:4461' + url, { waitUntil: 'networkidle' });
      const r = await p.evaluate(([sel, PROPS]) => {
        const o = {};
        for (const [k, s] of Object.entries(sel)) {
          const el = k === 'lead' ? document.querySelector('section p.font-heading.font-medium') || document.querySelector(s) : document.querySelector(s);
          if (!el) { o[k] = 'FEHLT'; continue; }
          const cs = getComputedStyle(el); o[k] = PROPS.map(p => cs[p]).filter((v, i) => !(PROPS[i] === 'backgroundImage' && v === 'none')).join(' | ');
        }
        return o;
      }, [sel, PROPS]);
      console.log(`\n${url} @${w}`); for (const [k, v] of Object.entries(r)) console.log(' ', k.padEnd(5), v);
      await p.close();
    }
  }
  await b.close();
})();
