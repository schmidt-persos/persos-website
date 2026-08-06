import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Check, MapPin, Star } from "lucide-react";

type AnswerMap = Record<string, string>;
interface QuizResult { quiz: "pflegekraft" | "einrichtung"; answers: AnswerMap; vorname: string; nachname?: string; }
interface Profil { label: string; vergütung: string; headline: string[]; subline: string; vorteile: string[]; jobHref: string; jobLabel: string; isFachkraft: boolean; }

const PAIN_ANTWORTEN: Record<string, string> = {
  dienstplan: "Dein Dienstplan. Deine Regeln. Ab Tag 1.",
  einspringen: "Kein Anruf mehr wenn du frei hast. Garantiert.",
  gehalt: "Außertariflich – weit über dem was du jetzt bekommst.",
  wertschaetzung: "Du bist keine Nummer. Persönliche Betreuung durch Team Persos.",
  stress: "Planbare Einsätze. 200+ Einrichtungen = immer eine Lösung.",
  entwicklung: "200+ Einrichtungen. Neue Bereiche. Echter Erfahrungszuwachs.",
};

function getProfil(answers: AnswerMap): Profil {
  const b = answers.beruf || "other";
  const g = answers.gkkp_typ || answers.fgkp_typ || "";
  if (b === "fgkp") {
    const m: Record<string, Profil> = {
      its: { label: "Fachpfleger/in ITS", vergütung: "Außertarifliche Vergütung", headline: ["Intensivstation.", "Außertariflich vergütet."], subline: "ITS-Erfahrung ist Gold wert. Wir zahlen es dir zurück.", vorteile: ["Außertarifliche Vergütung", "Top Berliner ITS-Kliniken", "Wunschdienstplan", "Kein Einspringen"], jobHref: "/jobs/fgkp-its", jobLabel: "ITS-Jobs ansehen", isFachkraft: true },
      anaesthesie: { label: "Fachpfleger/in Anästhesie", vergütung: "Außertarifliche Vergütung", headline: ["Anästhesie.", "Außertariflich in Berlin."], subline: "Deine Spezialisierung. Dein Marktpreis.", vorteile: ["Außertarifliche Vergütung", "Führende Berliner OP-Häuser", "Wunschdienstplan", "Kein Einspringen"], jobHref: "/jobs/fgkp-anaesthesie", jobLabel: "Anästhesie-Jobs", isFachkraft: true },
      op: { label: "OTA / Fachpfleger OP", vergütung: "Außertariflich · Funktionsdienst", headline: ["OP-Pflege.", "Außertariflich bezahlt."], subline: "Viele Berliner OP-Einrichtungen. Du wählst.", vorteile: ["Außertarifliche Vergütung", "Führende Berliner OP-Einrichtungen", "Wunschdienstplan ab Tag 1", "Kein Einspringen"], jobHref: "/jobs/job-als-ota-op-schwester", jobLabel: "OP-Jobs ansehen", isFachkraft: true },
    };
    return m[g] || m["its"];
  }
  if (b === "gkkp") {
    const m: Record<string, Profil> = {
      imc: { label: "GKKP IMC", vergütung: "Außertarifliche Vergütung", headline: ["GKKP IMC.", "Außertariflich in Berlin."], subline: "Deine IMC-Erfahrung öffnet die besten Berliner Kliniken.", vorteile: ["Außertarifliche Vergütung", "Kinderkliniken & IMC-Einsätze", "Wunschdienstplan", "200+ Einrichtungen"], jobHref: "/jobs/gkkp-imc", jobLabel: "GKKP IMC-Jobs", isFachkraft: true },
      allgemein: { label: "GKKP", vergütung: "Außertarifliche Vergütung", headline: ["GKKP.", "Außertariflich bezahlt."], subline: "Kinderkrankenpflege in ganz Berlin. Dein Wunschdienstplan.", vorteile: ["Außertarifliche Vergütung", "Alle Berliner Kinderkliniken", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen"], jobHref: "/jobs/job-als-examinierte-gesundheits-kinderkrankenschwester-gkkp", jobLabel: "GKKP-Jobs ansehen", isFachkraft: true },
    };
    return m[g] || m["allgemein"];
  }
  const map: Record<string, Profil> = {
    gkp: { label: "GKP", vergütung: "Bis zu 60% über Tariflohn", headline: ["Außertariflich.", "Bis zu 60% über Tarif."], subline: "Wunschdienstplan. Kein Einspringen. Nachtdienste steuerfrei.", vorteile: ["Außertariflich – bis zu 60% über TV GVP", "Wunschdienstplan: du entscheidest", "Kein ungeplantes Einspringen", "Nachtdienste brutto = netto (§ 3 EStG)"], jobHref: "/jobs/job-als-examinierte-r-gesundheits-krankenpfleger-in-gkp", jobLabel: "GKP-Jobs ansehen", isFachkraft: true },
    ap: { label: "Altenpfleger/in", vergütung: "Bis zu 60% über Tariflohn", headline: ["Außertariflich.", "Altenpflege ohne Dauerstress."], subline: "Dein Plan, deine Einrichtung, deine Bedingungen. Ab Tag 1.", vorteile: ["Außertariflich – bis zu 60% über TV GVP", "Pflegeheime & ambulant: deine Wahl", "Wunschdienstplan – du entscheidest", "Kein ungeplantes Einspringen"], jobHref: "/jobs/job-als-examinierte-altenpfleger-in-ap", jobLabel: "AP-Jobs ansehen", isFachkraft: true },
    ota: { label: "OTA", vergütung: "Außertariflich · Funktionsdienst", headline: ["OTA.", "Außertariflich in Berlin."], subline: "Viele Berliner OP-Einrichtungen. Wunschdienstplan. Du wählst.", vorteile: ["Außertarifliche Vergütung", "Führende Berliner OP-Einrichtungen", "Wunschdienstplan ab Tag 1", "Kein Einspringen"], jobHref: "/jobs/job-als-ota-op-schwester", jobLabel: "OTA-Jobs ansehen", isFachkraft: true },
    rettung: { label: "Rettungsdienst", vergütung: "Außertarifliche Bezahlung", headline: ["Rettungsdienst.", "Außertariflich bezahlt."], subline: "Notaufnahmen, ZNA, Rettung – planbar und fair vergütet.", vorteile: ["Außertarifliche Vergütung", "Notaufnahmen & ZNA in ganz Berlin", "Planbare Schichten nach Wunsch", "200+ Berliner Einrichtungen"], jobHref: "/jobs/job-als-rettungssanitaeter-in", jobLabel: "Rettungsdienst-Jobs", isFachkraft: true },
    hilfskraft: { label: "Pflegeassistent/in", vergütung: "Top Bezahlung über Markt", headline: ["Top Bezahlung.", "Direkt. Ohne Umwege."], subline: "Kein Lebenslauf. Kein Warten. Einstieg oft in 48 Stunden.", vorteile: ["Top Bezahlung über Marktdurchschnitt", "Kein Lebenslauf nötig", "Planbare Einsätze, kein Dauerstress", "Persönliche Betreuung durch Team Persos"], jobHref: "/jobs/job-als-pflegehelfer-in-ph", jobLabel: "Hilfskraft-Jobs ansehen", isFachkraft: false },
    mfa: { label: "MFA", vergütung: "Top Bezahlung über Markt", headline: ["MFA.", "Top Bezahlt in Berlin."], subline: "MVZ, Praxen, ambulante Einrichtungen – flexible Einsätze nach deinem Plan.", vorteile: ["Top Bezahlung über Marktdurchschnitt", "MVZ, Praxen & ambulant in Berlin", "Flexible Arbeitszeiten nach Wunsch", "Persönliche Betreuung durch Team Persos"], jobHref: "/jobs/medizinische-fachangestellte-mfa", jobLabel: "MFA-Jobs ansehen", isFachkraft: false },
    other: { label: "Pflegekraft", vergütung: "Außertarifliche Bezahlung", headline: ["Außertariflich.", "In Berlin richtig bezahlt."], subline: "Wir finden das passende Angebot – egal welche Qualifikation.", vorteile: ["Außertarifliche oder Top-Bezahlung", "Wunschdienstplan ab Tag 1", "Kein ungeplantes Einspringen", "200+ Berliner Einrichtungen"], jobHref: "/pflegekraefte", jobLabel: "Alle Jobs ansehen", isFachkraft: true },
  };
  return map[b] || map["other"];
}

const Noise = () => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none", zIndex: 0 }}>
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
    <rect width="100%" height="100%" filter="url(#n)" />
  </svg>
);

const S = {
  page: { minHeight: "100vh", background: "#050508", position: "relative" as const, overflow: "hidden" as const },
  inner: { maxWidth: 560, margin: "0 auto", padding: "48px 20px 80px", position: "relative" as const, zIndex: 1 },
  logo: { textAlign: "center" as const, marginBottom: 48, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: 14, letterSpacing: "0.28em", color: "rgba(255,255,255,0.28)", textTransform: "uppercase" as const },
  tag: (active: boolean) => ({ display: "inline-block", fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: 12, letterSpacing: "0.3em", textTransform: "uppercase" as const, padding: "7px 18px", borderRadius: 999, border: `1px solid rgba(249,115,22,${active ? 0.4 : 0.25})`, background: `rgba(249,115,22,${active ? 0.1 : 0.06})`, color: `rgba(249,115,22,${active ? 1 : 0.7})`, marginBottom: 20 }),
  h1: { fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: "clamp(36px,8vw,56px)", lineHeight: 1.06, letterSpacing: "-0.03em", color: "#fff" },
  grad: { background: "linear-gradient(135deg,#93c5fd 0%,#f97316 100%)", WebkitBackgroundClip: "text" as const, WebkitTextFillColor: "transparent" as const },
  card: { borderRadius: 20, border: "1px solid rgba(255,255,255,0.09)", background: "rgba(255,255,255,0.04)", padding: "24px 24px" },
  cardBlue: { borderRadius: 20, border: "1px solid rgba(37,99,235,0.22)", background: "linear-gradient(135deg,rgba(37,99,235,0.16),rgba(37,99,235,0.06))", padding: "24px 24px" },
  cardOrange: { borderRadius: 20, border: "1px solid rgba(249,115,22,0.2)", background: "rgba(249,115,22,0.07)", padding: "16px 20px" },
  label: { fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 10, fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.2)", marginBottom: 14 },
  ctaMain: { display: "flex" as const, alignItems: "center" as const, justifyContent: "center" as const, gap: 8, height: 54, borderRadius: 14, background: "linear-gradient(135deg,#f97316,#ea580c)", boxShadow: "0 4px 32px rgba(249,115,22,0.35)", fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: 15, color: "#fff", textDecoration: "none" as const },
  ctaGhost: { display: "flex" as const, alignItems: "center" as const, justifyContent: "center" as const, gap: 8, height: 48, borderRadius: 14, border: "1px solid rgba(255,255,255,0.11)", background: "rgba(255,255,255,0.03)", fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: 14, color: "rgba(255,255,255,0.45)", textDecoration: "none" as const },
};

const ease = [0.16, 1, 0.3, 1];
const fade = (delay: number, y = 20) => ({ initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.65, delay, ease } });

function PflegekraftErgebnis({ result }: { result: QuizResult }) {
  const profil = getProfil(result.answers);
  const pains = (result.answers.pain || "").split(",").filter(Boolean);
  const socialCount = 247 + (Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000) % 31) + Math.floor(Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000) / 7) * 3;

  return (
    <div style={S.page}>
      <Noise />
      <div style={{ position: "absolute", top: "-25%", left: "50%", transform: "translateX(-50%)", width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle,rgba(37,99,235,0.11) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-15%", right: "-15%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(249,115,22,0.07) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={S.inner}>
        <motion.p {...fade(0)} style={S.logo}>PERSOS · BERLIN</motion.p>

        <motion.div {...fade(0.15)} style={{ textAlign: "center", marginBottom: 36 }}>
          <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
            {result.vorname} · Dein persönliches Ergebnis
          </p>
          <motion.span {...fade(0.3)} style={S.tag(true)}>{profil.label}</motion.span>
          <motion.h1 {...fade(0.45, 24)} style={{ ...S.h1, marginTop: 8 }}>
            {profil.headline[0]}<br />
            <span style={S.grad}>{profil.headline[1]}</span>
          </motion.h1>
        </motion.div>

        <motion.div {...fade(0.65)} style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 999, padding: "8px 16px" }}>
            <div style={{ display: "flex" }}>{["🧑‍⚕️","👩‍⚕️","🩺"].map((e,i) => <span key={i} style={{ fontSize: 13, width: 24, height: 24, borderRadius: "50%", background: "rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)", marginLeft: i > 0 ? -5 : 0 }}>{e}</span>)}</div>
            <span style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 12, color: "rgba(255,255,255,0.4)" }}><strong style={{ color: "rgba(255,255,255,0.8)" }}>{socialCount}</strong> Pflegekräfte diese Woche</span>
          </div>
        </motion.div>

        <motion.div {...fade(0.8)} style={{ ...S.cardBlue, marginBottom: 14 }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, borderRadius: "50%", background: "rgba(249,115,22,0.12)", filter: "blur(40px)" }} />
          <p style={S.label}>Deine Vergütung als {profil.label}</p>
          <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: "clamp(20px,4vw,28px)", color: "#fff", letterSpacing: "-0.02em", marginBottom: 20, lineHeight: 1.2 }}>{profil.vergütung}</p>
          <div style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
            {profil.vorteile.map((v, i) => (
              <motion.div key={v} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 1.0 + i * 0.07 }} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(52,211,153,0.13)", border: "1px solid rgba(52,211,153,0.28)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Check size={11} color="#34d399" strokeWidth={3} /></div>
                <span style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.78)" }}>{v}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {pains.length > 0 && (
          <motion.div {...fade(1.1)} style={{ marginBottom: 14 }}>
            <p style={{ ...S.label, textAlign: "center" as const, marginBottom: 10 }}>Was das für dich bedeutet</p>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 8 }}>
              {pains.slice(0, 3).filter(p => PAIN_ANTWORTEN[p]).map((p, i) => (
                <motion.div key={p} whileHover={{ rotate: 0, scale: 1.01 }} initial={{ rotate: i % 2 === 0 ? -0.3 : 0.3 }}
                  style={{ padding: "13px 18px", borderRadius: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: 12, marginLeft: i % 2 !== 0 ? 8 : 0, marginRight: i % 2 === 0 ? 8 : 0 }}>
                  <span style={{ color: "rgba(249,115,22,0.7)", fontWeight: 700, flexShrink: 0 }}>→</span>
                  <span style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.72)", lineHeight: 1.4 }}>{PAIN_ANTWORTEN[p]}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div {...fade(1.3)} style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 28 }}>
          {[{ i: <Star size={10} />, t: "4,9 Google" }, { i: <MapPin size={10} />, t: "Berlin seit 2017" }, { i: <span style={{ fontSize: 10 }}>✓</span>, t: "TV GVP + außertariflich" }].map(({ i, t }) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 5, color: "rgba(255,255,255,0.22)" }}>{i}<span style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 11, fontWeight: 600 }}>{t}</span></div>
          ))}
        </motion.div>

        <motion.div {...fade(1.45)} style={{ ...S.cardBlue, display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 900, fontSize: 18, color: "#fff" }}>P</div>
          <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, lineHeight: 1.55, color: "rgba(255,255,255,0.65)", margin: 0 }}>
            <strong style={{ color: "#fff" }}>Team Persos</strong> bereitet jetzt dein Angebot vor – mit passendem Job als {profil.label} und deinen Wunschbedingungen. Meldung innerhalb von <strong style={{ color: "#fff" }}>24h</strong>.
          </p>
        </motion.div>

        <motion.div {...fade(1.6)} style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
          <a href="/pflegekraefte" style={S.ctaMain}>Jetzt Stelle finden <ArrowRight size={16} /></a>
          <a href="tel:+4930208475040" style={S.ctaGhost}><Phone size={14} /> Direkt anrufen</a>
          <a href={`https://wa.me/?text=${encodeURIComponent(`Ich hab gerade rausgefunden was mir als ${profil.label} bei Persos Berlin zusteht – Wunschdienstplan, kein Einspringen. Mach den Check: https://www.persos-personal.de/quiz`)}`} target="_blank" rel="noopener noreferrer"
            style={{ ...S.ctaGhost, border: "1px solid rgba(52,211,153,0.2)", color: "rgba(52,211,153,0.65)" }}>📲 Ergebnis teilen</a>
        </motion.div>

        <motion.p {...fade(1.8, 0)} style={{ textAlign: "center" as const, fontSize: 11, color: "rgba(255,255,255,0.16)", marginTop: 28, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", lineHeight: 1.6 }}>
          Außertarifliche Vergütung nach TV GVP + individuelle Vereinbarung.<br />Unverbindlich. Kostenlos. Kein Spam.
        </motion.p>
      </div>
    </div>
  );
}

function EinrichtungErgebnis({ result }: { result: QuizResult }) {
  const isUrgent = result.answers.dringlichkeit === "sofort";
  const hasNegExp = result.answers.erfahrung === "negativ";

  return (
    <div style={S.page}>
      <Noise />
      <div style={{ position: "absolute", top: "-20%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(249,115,22,0.09) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={S.inner}>
        <motion.p {...fade(0)} style={S.logo}>PERSOS · BERLIN</motion.p>

        <motion.div {...fade(0.2)} style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ position: "relative", width: 88, height: 88, margin: "0 auto 20px" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: isUrgent ? "rgba(249,115,22,0.18)" : "rgba(37,99,235,0.18)" }} />
            <div style={{ position: "absolute", inset: 4, borderRadius: "50%", background: "#0a0d14", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>{isUrgent ? "⚡" : "✅"}</div>
          </div>
          <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase" as const, color: "rgba(255,255,255,0.3)", marginBottom: 14 }}>
            {result.vorname} {result.nachname} · Ihre Anfrage
          </p>
          <motion.h1 {...fade(0.4, 18)} style={S.h1}>
            {isUrgent ? <><span style={S.grad}>Björn meldet sich</span><br />in 2 Stunden</> : <><span style={S.grad}>Anfrage erfolgreich</span><br />übermittelt</>}
          </motion.h1>
        </motion.div>

        <motion.p {...fade(0.6)} style={{ textAlign: "center" as const, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 15, lineHeight: 1.65, color: "rgba(255,255,255,0.48)", marginBottom: 32 }}>
          {isUrgent ? "Ihr Bedarf ist dringend – Björn prüft sofort verfügbare Fachkräfte und meldet sich persönlich bei Ihnen." : "Björn erstellt Ihnen ein individuelles Angebot mit vorqualifizierten Kandidatenprofilen."}
        </motion.p>

        {hasNegExp && (
          <motion.div {...fade(0.75)} style={{ ...S.cardOrange, marginBottom: 16 }}>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 700, fontSize: 13, color: "rgba(249,163,22,0.9)", marginBottom: 6 }}>⚠️ Wir haben Ihre Erfahrung gelesen</p>
            <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, color: "rgba(255,255,255,0.58)", lineHeight: 1.6 }}>Schlechte Erfahrungen entstehen meist durch fehlende Qualitätskontrolle. Bei Persos wird jede Fachkraft persönlich geprüft.</p>
          </motion.div>
        )}

        <motion.div {...fade(0.9)} style={{ ...S.card, marginBottom: 14 }}>
          <p style={S.label}>Was als nächstes passiert</p>
          {[
            { icon: "📞", text: isUrgent ? "Björn ruft innerhalb von 2h an" : "Björn meldet sich innerhalb von 24h", hi: true },
            { icon: "📋", text: "Bedarfsanalyse & Kandidatenprofile", hi: false },
            { icon: "⚡", text: "Einsatzstart i.d.R. innerhalb 48h", hi: false },
          ].map(({ icon, text, hi }, i) => (
            <motion.div key={text} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 1.1 + i * 0.1 }}
              style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: i < 2 ? 14 : 0 }}>
              <span style={{ fontSize: 20, width: 32, textAlign: "center" as const, flexShrink: 0 }}>{icon}</span>
              <span style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 14, fontWeight: 700, color: hi ? "rgba(147,197,253,0.88)" : "rgba(255,255,255,0.55)" }}>{text}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div {...fade(1.2)} style={{ ...S.cardBlue, display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 22 }}>👨‍💼</div>
          <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, lineHeight: 1.55, color: "rgba(255,255,255,0.62)", margin: 0 }}>
            <strong style={{ color: "#fff" }}>Björn</strong> – Ihr persönlicher Ansprechpartner für Personallösungen in Berlin.
          </p>
        </motion.div>

        <motion.div {...fade(1.35)} style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
          <a href="/einrichtungen#anfrage" style={S.ctaMain}>Weitere Anfrage stellen <ArrowRight size={16} /></a>
          <a href="/einrichtungen" style={S.ctaGhost}>Alle Leistungen ansehen</a>
        </motion.div>
      </div>
    </div>
  );
}

function GenericDanke() {
  return (
    <div style={{ ...S.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Noise />
      <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translateX(-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(249,115,22,0.08) 0%,transparent 70%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "48px 20px", textAlign: "center", position: "relative" as const, zIndex: 1 }}>
        <motion.p {...fade(0)} style={S.logo}>PERSOS · BERLIN</motion.p>

        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          style={{ width: 96, height: 96, borderRadius: "50%", background: "linear-gradient(135deg,#f97316,#ea580c)", boxShadow: "0 0 60px rgba(249,115,22,0.4)", margin: "0 auto 32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <motion.path d="M10 22l9 9 16-16" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.5 }} />
          </motion.svg>
        </motion.div>

        <motion.h1 {...fade(0.35, 18)} style={{ ...S.h1, marginBottom: 16 }}>Vielen Dank! 🎉</motion.h1>

        <motion.p {...fade(0.5)} style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 16, lineHeight: 1.65, color: "rgba(255,255,255,0.5)", marginBottom: 36 }}>
          Deine Anfrage ist bei uns eingegangen. Wir melden uns innerhalb von{" "}
          <span style={{ color: "rgba(249,163,22,0.9)", fontWeight: 700 }}>24 Stunden</span> persönlich bei dir.
        </motion.p>

        <motion.div {...fade(0.65)} style={{ ...S.card, marginBottom: 28, textAlign: "left" as const }}>
          <p style={S.label}>Deine nächsten Schritte</p>
          {["Wir melden uns innerhalb von 24 Stunden persönlich.", "Per Telefon, WhatsApp oder E-Mail – du entscheidest.", "Viele Einsätze starten kurzfristig – oft schon in 48h."].map((step, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: i < 2 ? 12 : 0 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontWeight: 800, fontSize: 11, color: "#fff", marginTop: 1 }}>{i + 1}</div>
              <p style={{ fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)", fontSize: 13, lineHeight: 1.55, color: "rgba(255,255,255,0.58)" }}>{step}</p>
            </div>
          ))}
        </motion.div>

        <motion.div {...fade(0.8)} style={{ display: "flex", gap: 10 }}>
          <a href="/pflegekraefte" style={{ ...S.ctaMain, flex: 1 }}>Jobs ansehen <ArrowRight size={15} /></a>
          <a href="tel:+4930208475040" style={{ ...S.ctaGhost, flex: 1 }}><Phone size={14} /> Anrufen</a>
        </motion.div>

        <motion.p {...fade(1.0, 0)} style={{ marginTop: 24, fontSize: 11, color: "rgba(255,255,255,0.17)", fontFamily: "var(--font-heading,'Plus Jakarta Sans',sans-serif)" }}>
          Keine Weitergabe · Kostenlos · Berlin
        </motion.p>
      </div>
    </div>
  );
}

const DankePage = () => {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("persosQuizResult");
      if (raw) { setResult(JSON.parse(raw) as QuizResult); sessionStorage.removeItem("persosQuizResult"); }
    } catch (_) {}
    setReady(true);
  }, []);

  if (!ready) return null;
  if (result?.quiz === "pflegekraft") return <PflegekraftErgebnis result={result} />;
  if (result?.quiz === "einrichtung") return <EinrichtungErgebnis result={result} />;
  return <GenericDanke />;
};

export default DankePage;
