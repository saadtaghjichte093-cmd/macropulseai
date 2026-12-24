// MacroPulse AI : mise à jour automatique des données (lancé par GitHub Actions)
// Sources : Finnhub (prix + actualités), FRED (macro US), BCE (macro zone euro), Federal Register (nouvelles règles US).
// Chaque source est isolée : si l'une échoue, les autres continuent et l'ancienne valeur est conservée.
import fs from "node:fs";
import "../classify.js";
const { classify } = globalThis.MPClassify;
const FK = process.env.FINNHUB_KEY, FRED = process.env.FRED_KEY, AV = process.env.ALPHAVANTAGE_KEY;
const OUT = "data/latest.json";
const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const out = { updated: new Date().toISOString(), quotes: prev.quotes || {}, macro: prev.macro || {}, feed: prev.feed || [], log: [] };
const log = (m) => { console.log(m); out.log.push(m); };
const j = async (u) => { const r = await fetch(u, { headers: { "User-Agent": "MacroPulseAI/1.0" } }); if (!r.ok) throw new Error(r.status + " " + u.split("?")[0]); return r.json(); };
const step = async (name, fn) => { try { await fn(); log("OK   " + name); } catch (e) { log("ERR  " + name + " : " + e.message); } };
const setMacro = (k, o) => { out.macro[k] = Object.assign(out.macro[k] || {}, o); };
const round = (v, d = 2) => +Number(v).toFixed(d);

// 1) Prix des actions (Finnhub ; LVMH via Alpha Vantage si clé)
if (FK) for (const k of ["AAPL", "TSLA", "NVDA", "TSM"])
  await step("prix " + k, async () => { const q = await j(`https://finnhub.io/api/v1/quote?symbol=${k}&token=${FK}`); if (!(q.c > 0)) throw new Error("prix vide"); out.quotes[k] = { px: q.c, ch: round(q.dp || 0), pc: q.pc }; });
else log("SKIP prix (FINNHUB_KEY absente)");
if (AV) await step("prix MC (LVMH)", async () => { const r = await j(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=MC.PAR&apikey=${AV}`); const q = r["Global Quote"]; if (!q || !q["05. price"]) throw new Error("réponse vide"); out.quotes.MC = { px: +q["05. price"], ch: round(parseFloat(q["10. change percent"])) }; });

// 2) Macro manuelle (Chine, Japon, Inde) : data/manual.json
await step("macro manuelle", async () => { const m = JSON.parse(fs.readFileSync("data/manual.json", "utf8")); for (const k of Object.keys(m)) if (k !== "_note") setMacro(k, m[k]); });

// 3) Macro États-Unis (FRED)
if (FRED) {
  const fred = async (id, n = 1) => (await j(`https://api.stlouisfed.org/fred/series/observations?series_id=${id}&api_key=${FRED}&file_type=json&sort_order=desc&limit=${n}`)).observations.filter((o) => o.value !== ".").map((o) => +o.value);
  await step("US taux directeur", async () => { const [u] = await fred("DFEDTARU"), [l] = await fred("DFEDTARL"); setMacro("US", { rate: round((u + l) / 2) }); });
  await step("US inflation (CPI sur 12 mois)", async () => { const o = await fred("CPIAUCSL", 14); if (o.length < 13) throw new Error("pas assez de points"); setMacro("US", { infl: round((o[0] / o[12] - 1) * 100, 1) }); });
  await step("US PIB (trimestriel annualisé)", async () => { const [g] = await fred("A191RL1Q225SBEA"); setMacro("US", { gdp: round(g, 1) }); });
} else log("SKIP macro US (FRED_KEY absente)");

// 4) Macro zone euro (BCE, sans clé)
const ecb = async (p) => { const d = await j(`https://data-api.ecb.europa.eu/service/data/${p}?lastNObservations=1&format=jsondata`); const s = Object.values(d.dataSets[0].series)[0]; return Object.values(s.observations)[0][0]; };
await step("EU taux de dépôt", async () => setMacro("EU", { rate: round(await ecb("FM/D.U2.EUR.4F.KR.DFR.LEV")) }));
await step("EU inflation (IPCH)", async () => setMacro("EU", { infl: round(await ecb("ICP/M.U2.N.000000.4.ANR"), 1) }));
await step("EU PIB (sur un an)", async () => setMacro("EU", { gdp: round(await ecb("MNA/Q.Y.I9.W2.S1.S1.B.B1GQ._Z._Z._Z.EUR.LR.GY"), 1) }));

// 5) Actualités + nouvelles règles
const raw = [];
if (FK) for (const c of ["general", "forex"]) await step("actualités " + c, async () => { for (const x of await j(`https://finnhub.io/api/v1/news?category=${c}&token=${FK}`)) raw.push(x); });
for (const term of ["export controls", "tariff", "sanctions", "semiconductor"])
  await step("Federal Register : " + term, async () => {
    const r = await j(`https://www.federalregister.gov/api/v1/documents.json?per_page=6&order=newest&conditions[term]=${encodeURIComponent(term)}`);
    for (const d of r.results || []) raw.push({ headline: d.title, datetime: Math.floor(Date.parse(d.publication_date) / 1000), source: "Federal Register", url: d.html_url });
  });
const now = Date.now() / 1000, dup = new Set();
const items = raw.map((x) => classify(x, now)).filter((n) => n && !dup.has(n.hr.toLowerCase()) && dup.add(n.hr.toLowerCase()))
  .map((n) => { const ts = Math.round(now - n.t); delete n.t; return { ...n, ts }; }).sort((a, b) => b.ts - a.ts).slice(0, 14);
if (items.length) out.feed = items; else log("WARN aucune actualité classée : ancien flux conservé");

fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
log(`Terminé : ${Object.keys(out.quotes).length} prix, ${Object.keys(out.macro).length} zones macro, ${out.feed.length} actualités`);
