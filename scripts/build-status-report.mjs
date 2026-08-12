import { readFileSync, writeFileSync } from 'node:fs';
const D = '/Users/shawn/dev/persos/dist/_astro/';
const b64 = (f) => readFileSync(D + f).toString('base64');
const face = (fam, weight, file) => `@font-face{font-family:"${fam}";font-style:normal;font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${b64(file)}) format("woff2")}`;

const FONTS = [
  face('Plus Jakarta Sans', 800, 'plus-jakarta-sans-latin-800-normal.CusIZhrK.woff2'),
  face('Plus Jakarta Sans', 700, 'plus-jakarta-sans-latin-700-normal.CfpNZvy6.woff2'),
  face('DM Sans', 500, 'dm-sans-latin-500-normal.B9HHJjqV.woff2'),
  face('DM Sans', 400, 'dm-sans-latin-400-normal.CW0RaeGs.woff2'),
].join('');

const html = `<title>Persos · Was an der Website passiert ist</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
${FONTS}

/* ── Persos-Tokens. Neutrale sind blau gebrochen, nicht Grau von der Stange ── */
:root{
  --blue-deep:#1b5fad; --blue-lift:#2e86d6; --blue-dim:#7ba8d8;
  --orange:#fa6e10; --orange-soft:#fb9740;
  --ink:#0d1826; --ink-soft:#3f5570; --ink-faint:#6b819b;
  --paper:#f7f9fc; --card:#ffffff; --rule:rgba(27,95,173,.14);
  --good:#0f7a4d;
}
@media (prefers-color-scheme:dark){
  :root{
    --blue-deep:#5ea3e8; --blue-lift:#7cb8f0; --blue-dim:#4a6f9c;
    --orange:#ff8a3d; --orange-soft:#ffa866;
    --ink:#e8eef6; --ink-soft:#a8bcd4; --ink-faint:#7b91ab;
    --paper:#0b141f; --card:#111e2d; --rule:rgba(126,168,216,.18);
    --good:#4ec98d;
  }
}
:root[data-theme="light"]{
  --blue-deep:#1b5fad; --blue-lift:#2e86d6; --blue-dim:#7ba8d8;
  --orange:#fa6e10; --orange-soft:#fb9740;
  --ink:#0d1826; --ink-soft:#3f5570; --ink-faint:#6b819b;
  --paper:#f7f9fc; --card:#ffffff; --rule:rgba(27,95,173,.14);
  --good:#0f7a4d;
}
:root[data-theme="dark"]{
  --blue-deep:#5ea3e8; --blue-lift:#7cb8f0; --blue-dim:#4a6f9c;
  --orange:#ff8a3d; --orange-soft:#ffa866;
  --ink:#e8eef6; --ink-soft:#a8bcd4; --ink-faint:#7b91ab;
  --paper:#0b141f; --card:#111e2d; --rule:rgba(126,168,216,.18);
  --good:#4ec98d;
}

*{box-sizing:border-box}
body{
  margin:0; background:var(--paper); color:var(--ink);
  font-family:"DM Sans",system-ui,sans-serif; font-weight:400;
  line-height:1.65; -webkit-font-smoothing:antialiased;
}
/* padding-inline, NICHT padding: sonst ueberschreibt .wrap (Klasse) die
   vertikale Angabe von section (Element) und alle Abstaende fallen auf 0. */
.wrap{max-width:920px; margin:0 auto; padding-inline:24px}
h1,h2,h3{font-family:"Plus Jakarta Sans",system-ui,sans-serif; text-wrap:balance; margin:0}
.eyebrow{
  font-family:"DM Sans",sans-serif; font-weight:500; font-size:.72rem;
  letter-spacing:.13em; text-transform:uppercase; color:var(--ink-faint);
}

/* ── Kopfband: der Marken-Gradient erscheint genau hier und sonst nirgends ── */
/* Zwei Ebenen statt einem Blau-nach-Orange-Verlauf: die direkte Interpolation
   laeuft durch entsaettigte Braun-Grau-Toene und wird schlammig. Der warme
   Persos-Akzent kommt deshalb als eigener Schein aus der oberen Ecke. */
.band{
  background:
    radial-gradient(120% 150% at 100% 0%, rgba(251,151,64,.62) 0%, rgba(251,151,64,0) 58%),
    linear-gradient(135deg,#17538f 0%,#1b5fad 40%,#2b74c9 100%);
  color:#fff; padding-block:58px 62px; position:relative; overflow:hidden;
}
.band::after{
  content:""; position:absolute; inset:auto 0 0 0; height:1px;
  background:rgba(255,255,255,.28);
}
.band .eyebrow{color:rgba(255,255,255,.72)}
.band h1{
  font-weight:800; letter-spacing:-.035em; margin:14px 0 0;
  font-size:clamp(2rem,5.2vw,3.15rem); line-height:1.08; max-width:17ch;
}
.band p{
  margin:18px 0 0; max-width:54ch; color:rgba(255,255,255,.9);
  font-size:clamp(1rem,2.1vw,1.12rem);
}

section{padding-block:60px}
section + section{border-top:1px solid var(--rule)}
h2{
  font-weight:800; letter-spacing:-.022em; margin:0 0 6px;
  font-size:clamp(1.4rem,3.2vw,1.85rem);
}
.lede{color:var(--ink-soft); max-width:62ch; margin:0 0 34px}

/* ── Anzeigetafel: kleiner Vorher-Wert, darunter die grosse Zahl ── */
.board{display:grid; grid-template-columns:repeat(auto-fit,minmax(178px,1fr)); gap:2px; background:var(--rule)}
.cell{background:var(--paper); padding:26px 22px 24px}
.was{
  font-family:"DM Sans",sans-serif; font-weight:500; font-size:.82rem;
  color:var(--ink-faint); font-variant-numeric:tabular-nums;
}
.was s{text-decoration-color:var(--orange); text-decoration-thickness:1.5px}
.now{
  font-family:"Plus Jakarta Sans",sans-serif; font-weight:800;
  font-size:clamp(2.4rem,6vw,3.4rem); line-height:1; letter-spacing:-.04em;
  color:var(--blue-deep); margin:6px 0 2px; font-variant-numeric:tabular-nums;
}
.now small{font-size:.4em; font-weight:700; letter-spacing:-.01em; color:var(--ink-soft)}
.cap{font-size:.88rem; color:var(--ink-soft); margin-top:8px; line-height:1.45}
.delta{
  display:inline-block; margin-top:12px; font-family:"DM Sans",sans-serif;
  font-weight:500; font-size:.76rem; letter-spacing:.04em;
  color:var(--good); background:color-mix(in srgb,var(--good) 12%,transparent);
  padding:3px 9px; border-radius:3px;
}

.perfect{
  display:flex; flex-wrap:wrap; gap:10px 40px; margin-top:34px;
  padding-top:26px; border-top:1px solid var(--rule);
}
.perfect div{display:flex; align-items:baseline; gap:10px}
.perfect b{
  font-family:"Plus Jakarta Sans",sans-serif; font-weight:800; font-size:1.6rem;
  letter-spacing:-.03em; color:var(--blue-deep); font-variant-numeric:tabular-nums;
}
.perfect span{color:var(--ink-soft); font-size:.94rem}

/* ── Die vier Defekte: ein Set, keine Reihenfolge → Chip statt Nummer ── */
.finds{display:grid; gap:2px; background:var(--rule)}
.find{background:var(--card); padding:24px 24px 22px; display:grid; gap:8px}
.chip{
  justify-self:start; font-family:"DM Sans",sans-serif; font-weight:500;
  font-size:.7rem; letter-spacing:.11em; text-transform:uppercase;
  color:var(--orange); border:1px solid color-mix(in srgb,var(--orange) 38%,transparent);
  padding:3px 9px; border-radius:2px;
}
.find h3{font-weight:700; font-size:1.06rem; letter-spacing:-.012em}
.find p{margin:0; color:var(--ink-soft); font-size:.96rem; max-width:66ch}
.fix{
  margin-top:4px; font-size:.9rem; color:var(--ink); font-weight:500;
  display:flex; gap:9px; align-items:baseline;
}
.fix::before{content:"→"; color:var(--good); font-weight:700}

.more{display:grid; gap:14px; margin-top:4px}
.more li{
  list-style:none; display:grid; grid-template-columns:auto 1fr; gap:14px;
  align-items:baseline; color:var(--ink-soft); font-size:.98rem;
}
.more b{
  font-family:"Plus Jakarta Sans",sans-serif; font-weight:800; color:var(--blue-deep);
  font-variant-numeric:tabular-nums; white-space:nowrap; letter-spacing:-.02em;
}
ul.more{margin:0; padding:0}

/* ── Offene Punkte ── */
.open{display:grid; gap:2px; background:var(--rule)}
.item{
  background:var(--card); padding:20px 22px; display:grid;
  grid-template-columns:1fr auto; gap:6px 18px; align-items:start;
}
.item h3{font-weight:700; font-size:1rem; letter-spacing:-.01em}
.item p{grid-column:1/-1; margin:0; color:var(--ink-soft); font-size:.94rem; max-width:64ch}
.who{
  font-family:"DM Sans",sans-serif; font-weight:500; font-size:.72rem;
  letter-spacing:.09em; text-transform:uppercase; color:var(--ink-faint);
  border:1px solid var(--rule); padding:3px 9px; border-radius:2px; white-space:nowrap;
}

footer{padding-block:40px 64px; color:var(--ink-faint); font-size:.86rem; border-top:1px solid var(--rule)}
footer b{color:var(--ink-soft); font-weight:500}
@media (max-width:560px){
  .item{grid-template-columns:1fr}
  .perfect{gap:14px 28px}
}
@media (prefers-reduced-motion:no-preference){
  .band h1,.band p,.cell{animation:rise .55s cubic-bezier(.16,1,.3,1) both}
  .cell:nth-child(2){animation-delay:.06s} .cell:nth-child(3){animation-delay:.12s} .cell:nth-child(4){animation-delay:.18s}
  .band p{animation-delay:.08s}
  @keyframes rise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
}
</style>

<header class="band">
  <div class="wrap">
    <div class="eyebrow">Persos Personal · Statusbericht Website</div>
    <h1>Schneller, sichtbarer — und misst endlich richtig.</h1>
    <p>Zwei Wochen Arbeit an der Website. Das Sichtbare: sie lädt spürbar schneller. Das Wichtigere: vier Fehler, die niemand sehen konnte, sind gefunden und behoben.</p>
  </div>
</header>

<section class="wrap">
  <div class="eyebrow">Die Bilanz</div>
  <h2>Was sich messbar geändert hat</h2>
  <p class="lede">Alle Werte an der echten Live-Seite gemessen, jeweils als Mittelwert aus fünf Durchläufen — nicht aus einem Glückstreffer.</p>

  <div class="board">
    <div class="cell">
      <div class="was">vorher <s>2,7 s</s></div>
      <div class="now">1,9<small> s</small></div>
      <div class="cap">bis das große Bild sichtbar ist</div>
      <div class="delta">−30 %</div>
    </div>
    <div class="cell">
      <div class="was">vorher <s>95</s></div>
      <div class="now">99<small> /100</small></div>
      <div class="cap">Googles Tempo-Bewertung</div>
      <div class="delta">+4 Punkte</div>
    </div>
    <div class="cell">
      <div class="was">vorher <s>1.647 KB</s></div>
      <div class="now">992<small> KB</small></div>
      <div class="cap">Gewicht einer Anzeigen-Seite</div>
      <div class="delta">−40 %</div>
    </div>
    <div class="cell">
      <div class="was">vorher <s>786 KB</s></div>
      <div class="now">154<small> KB</small></div>
      <div class="cap">Bilder auf Anzeigen-Seiten</div>
      <div class="delta">−80 %</div>
    </div>
  </div>

  <div class="perfect">
    <div><b>100</b><span>Barrierefreiheit</span></div>
    <div><b>100</b><span>Technische Qualität</span></div>
    <div><b>100</b><span>Suchmaschinen</span></div>
  </div>
</section>

<section class="wrap">
  <div class="eyebrow">Der eigentliche Fund</div>
  <h2>Vier Dinge waren kaputt — unsichtbar</h2>
  <p class="lede">Keines davon hätte ein Test-Werkzeug gemeldet. Die Seite sah die ganze Zeit gesund aus.</p>

  <div class="finds">
    <article class="find">
      <span class="chip">Daten</span>
      <h3>Das Tracking hat nichts gesendet</h3>
      <p>An 30 Stellen im Code war eingebaut, dass Klicks, Anrufe und Formular-Starts gemeldet werden. In Wirklichkeit kam nie etwas an. Wir haben monatelang blind gemessen.</p>
      <div class="fix">Läuft jetzt — ohne dass am Google-Konto etwas geändert werden musste</div>
    </article>

    <article class="find">
      <span class="chip">Anzeigen</span>
      <h3>Die Cookie-Zustimmung erreichte Google nie</h3>
      <p>Wer auf „Alle akzeptieren" klickte, stimmte für Google faktisch nicht zu — erst der nächste Seitenaufruf holte das nach. Bei einem Anzeigenklick ist das genau die Landingpage. Die Zuordnung bezahlter Klicks zu Bewerbungen war dadurch schwächer als nötig.</p>
      <div class="fix">Zustimmung kommt jetzt sofort an, nachweislich</div>
    </article>

    <article class="find">
      <span class="chip">Anzeigen</span>
      <h3>Eine eigene Sicherheitsregel blockierte Google-Werbung</h3>
      <p>Ein Google-Skript für Werbe-Zielgruppen wurde von unserer eigenen Seite ausgesperrt — auf jeder einzelnen Seite, seit jeher. Nebenwirkung: eine Fehlermeldung, die uns Bewertungspunkte gekostet hat.</p>
      <div class="fix">Freigegeben — keine Blockierung mehr, Fehlerkonsole sauber</div>
    </article>

    <article class="find">
      <span class="chip">Tempo</span>
      <h3>Eine unsichtbare Komponente lud überall mit</h3>
      <p>Auf allen 63 Seiten wurde ein Baustein geladen und gestartet, den nie jemand benutzt hat. Er hat nichts angezeigt und nichts getan — nur Zeit gekostet.</p>
      <div class="fix">Entfernt — vier Ladevorgänge weniger auf jeder Seite</div>
    </article>
  </div>
</section>

<section class="wrap">
  <div class="eyebrow">Nebenbei</div>
  <h2>Was sonst noch passiert ist</h2>
  <p class="lede">Kleinteiliger, aber es zahlt direkt auf Sichtbarkeit und Nutzbarkeit ein.</p>
  <ul class="more">
    <li><b>15 → 0</b><span>Seiten hatten Titel oder Beschreibungen, die Google abschneidet. Jetzt keine einzige mehr — von 63 Seiten.</span></li>
    <li><b>33</b><span>Stellenanzeigen so aufbereitet, dass Google sie als echte Jobs erkennt und in der Jobsuche anzeigen kann.</span></li>
    <li><b>−72 %</b><span>Dateigröße des Logos, ohne sichtbaren Unterschied. Es liegt auf jeder Seite.</span></li>
    <li><b>www</b><span>ist jetzt die eine offizielle Adresse. Vorher konkurrierten zwei Varianten derselben Seite bei Google.</span></li>
    <li><b>4</b><span>Prüfprogramme, die den kompletten Weg vom Anzeigenklick bis zur Bewerbung automatisch testen — ohne dabei Testdaten in den Konten zu erzeugen.</span></li>
  </ul>
</section>

<section class="wrap">
  <div class="eyebrow">Nächste Schritte</div>
  <h2>Was noch offen ist</h2>
  <p class="lede">Am Code der Website ist die Arbeit abgeschlossen. Was jetzt noch Tempo bringt, liegt außerhalb.</p>

  <div class="open">
    <div class="item">
      <h3>Einen überflüssigen Google-Baustein entfernen</h3>
      <span class="who">Google-Ads-Betreuung</span>
      <p>Es laden drei Google-Bausteine, zwei würden reichen. Der dritte kostet 141 KB und spürbar Rechenzeit auf dem Handy. Das ist der letzte große Tempo-Hebel — und er liegt nicht bei uns, sondern im Google-Konto. Kein Eingriff an der Conversion-Messung nötig.</p>
    </div>
    <div class="item">
      <h3>Anzeigen-Zieladressen prüfen</h3>
      <span class="who">Google-Ads-Betreuung</span>
      <p>Zeigen die Anzeigen auf die Adresse ohne „www", kostet jeder bezahlte Klick 135 Millisekunden Umweg. Reine Sichtprüfung im Konto.</p>
    </div>
    <div class="item">
      <h3>Suchdaten aus der Google Search Console</h3>
      <span class="who">Persos</span>
      <p>Für die Frage „welche Suchbegriffe bringen wirklich Bewerbungen" brauchen wir den Datenexport. Ohne ihn wäre jede Antwort geraten.</p>
    </div>
    <div class="item">
      <h3>Eine Testbewerbung im Posteingang bestätigen</h3>
      <span class="who">Persos</span>
      <p>Der gesamte Weg ist automatisch geprüft — bis zu dem Punkt, an dem HubSpot die Bewerbung annimmt. Diesen letzten Schritt kann kein Testprogramm ersetzen.</p>
    </div>
  </div>
</section>

<footer class="wrap">
  <b>Stand: 12. August 2026.</b> Alle Zahlen an der Live-Seite gemessen, jeweils Mittelwert aus fünf Durchläufen.
  Die vier Fehler wurden gefunden, indem der komplette Weg vom Anzeigenklick bis zur abgeschickten Bewerbung
  im Browser nachgestellt und mitgeschnitten wurde.
</footer>
`;

writeFileSync('/Users/shawn/dev/persos/docs/STATUS-2026-08.html', html);
console.log('geschrieben:', (html.length / 1024).toFixed(0), 'KB (inkl. eingebetteter Schriften)');
