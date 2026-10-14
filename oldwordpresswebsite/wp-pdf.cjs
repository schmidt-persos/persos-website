const { chromium } = require('/Users/shawn/.claude/skills/playwright-skill/node_modules/playwright');
const [ordner] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  const p = await b.newPage();
  await p.goto('file://' + ordner + '/PDF-QUELLE.html', { waitUntil: 'load' });
  await p.pdf({ path: ordner + '/persos-alte-wordpress-seite.pdf', format: 'A4', margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' }, printBackground: true });
  const q = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await q.goto('file://' + ordner + '/UEBERSICHT.html', { waitUntil: 'load' });
  await q.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; } await new Promise((r) => setTimeout(r, 1500)); });
  await q.screenshot({ path: ordner + '/../uebersicht-blick.jpg', fullPage: true, type: 'jpeg', quality: 60 });
  await b.close();
})();
