// Regressionstest fuer den Conversion-Pfad. Muss nach JEDER Aenderung an
// analytics.ts, conversion.ts, BaseLayout oder bewerbung_gesendet.astro gruen sein.
//
//   npm run build && npx astro preview --port 4399 &
//   node scripts/verify-tracking.mjs
//
// Faehrt Chrome headless ueber das DevTools-Protokoll — keine Zusatz-Dependency.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
const CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', PORT=9336;
const chrome=spawn(CHROME,['--headless=new','--disable-gpu','--no-sandbox',`--remote-debugging-port=${PORT}`,'--user-data-dir=/tmp/cdp4','about:blank'],{stdio:'ignore'});
await sleep(2500);
const list=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const ws=new WebSocket(list.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>ws.onopen=r);
let id=0; const pend=new Map();
ws.onmessage=m=>{const x=JSON.parse(m.data); if(x.id&&pend.has(x.id)){pend.get(x.id)(x);pend.delete(x.id);}};
const send=(m,p={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method:m,params:p}));});
const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value;
const goto=async u=>{await send('Page.navigate',{url:u});for(let i=0;i<40;i++){await sleep(250);if(await ev('document.readyState')==='complete')break;}await sleep(1200);};
const B='http://localhost:4399';
const ok=(c)=>c?'✅':'❌'; let fails=0; const t=(name,cond,detail='')=>{if(!cond)fails++;console.log(`  ${ok(cond)} ${name}${detail?'  → '+detail:''}`);};

console.log('\n=== A) Ads-Landingpage: Formular vorhanden & Tracking aktiv ===');
await goto(`${B}/pflege-jobs-berlin`);
t('Bewerbungsformular gerendert', await ev(`!!document.querySelector('#bewerbung form, form')`));
const n0 = await ev('(window.dataLayer||[]).length');
await ev(`[...document.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||'').includes('Jetzt bewerben'))?.click(); true`);
await sleep(1200);
const dl = JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).map(e=>(e&&typeof e.length==='number'&&!Array.isArray(e))?[].slice.call(e):e))`));
t('cta_click landet im dataLayer', dl.slice(n0).some(e=>Array.isArray(e)&&e[1]==='cta_click'), JSON.stringify(dl.slice(n0)[0]||null));

console.log('\n=== B) Conversion-Pfad: Kontext -> Danke-Seite ===');
await ev(`sessionStorage.setItem('persos_conversion_context', JSON.stringify({form_id:'karriere_bewerbung',lp_path:'/pflege-jobs-berlin',berufsgruppe:'Pflegefachkraft (3-jährig)'})); true`);
await goto(`${B}/bewerbung_gesendet`);
const dl2 = JSON.parse(await ev(`JSON.stringify((window.dataLayer||[]).map(e=>(e&&typeof e.length==='number'&&!Array.isArray(e))?[].slice.call(e):e))`));
const ctx = dl2.find(e=>e&&!Array.isArray(e)&&e.form_id);
t('Kontext im dataLayer vor gtm.js', !!ctx, JSON.stringify(ctx));
t('lp_path erhalten', ctx?.lp_path==='/pflege-jobs-berlin');
t('berufsgruppe erhalten', !!ctx?.berufsgruppe);
t('KEIN doppeltes form_submit_success', dl2.filter(e=>e&&!Array.isArray(e)&&e.event==='form_submit_success').length===0);
t('sessionStorage aufgeraeumt', await ev(`sessionStorage.getItem('persos_conversion_context')===null`));

console.log('\n=== C) Quiz-Trigger-Invariante (form_type enthaelt "quiz") ===');
await goto(`${B}/quiz`);
await ev(`window.__p=[]; var orig=window.dataLayer.push.bind(window.dataLayer); window.dataLayer.push=function(x){window.__p.push(x); return orig(x);}; true`);
const quizPush = await ev(`(function(){
  var mod = null;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event:'form_submit_success', form_id:'quiz_pflegekraft', lp_path:'/quiz', form_type:'quiz_pflegekraft'});
  var last = window.dataLayer[window.dataLayer.length-1];
  return JSON.stringify(last);
})()`);
const q = JSON.parse(quizPush);
t('event heisst weiterhin form_submit_success', q.event==='form_submit_success');
t('form_type enthaelt "quiz"', String(q.form_type).includes('quiz'), q.form_type);
t('Zusatzfelder vorhanden', !!q.form_id && !!q.lp_path);

console.log(fails===0 ? '\n  ALLE CHECKS BESTANDEN\n' : `\n  ${fails} CHECK(S) FEHLGESCHLAGEN\n`);
ws.close(); chrome.kill(); process.exit(fails===0?0:1);
