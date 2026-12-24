// ===== MacroPulse AI : moteur de classification des actualités (règles, sans IA externe) =====
// Utilisé par scripts/update.mjs (Node). Expose MPClassify.classify(item, nowSec).
(function (root) {
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  // ---------- Moteur de classification des actualités (règles, sans IA externe) ----------
    var CTRY = [
      ["US", /(\bfed\b|federal reserve|fomc|white house|washington|u\.s\.|united states|wall street|trump|congress|treasury|nasdaq|s&p 500|powell|warsh|american)/i],
      ["CN", /(china|chinese|beijing|pboc|yuan|hong kong|shanghai|xi jinping)/i],
      ["EU", /(\becb\b|eurozone|euro zone|euro area|europe|european|brussels|german|france|french|lagarde)/i],
      ["JP", /(japan|\bboj\b|bank of japan|\byen\b|tokyo|nikkei)/i],
      ["IN", /(india|\brbi\b|rupee|mumbai|new delhi|sensex|nifty)/i]];
    var TAGS = [
      ["Taux d'intérêt", /(interest rate|rate (hike|cut|decision)|central bank|\bfed\b|\becb\b|\bboj\b|\brbi\b|fomc|treasury yield|bond yield|monetary policy)/i],
      ["Inflation", /(inflation|\bcpi\b|consumer prices|\bpce\b|price pressures)/i],
      ["PIB", /(\bgdp\b|economic growth|recession|economy (grew|shrank|expanded|contracted)|jobs report|payrolls|unemployment)/i],
      ["Guerre commerciale", /(tariff|trade war|trade deal|export control|entity list|embargo|import dut)/i],
      ["Sanctions", /(sanction|blacklist|asset freeze)/i],
      ["Géopolitique", /(\bwar\b|conflict|military|missile|invasion|geopolit|ceasefire|strait|attack|tension)/i],
      ["Élections", /(election|\bvote\b|ballot|campaign|\bpolls?\b)/i],
      ["Réglementation", /(regulat|antitrust|lawsuit|\bftc\b|\bsec\b|\bdoj\b|ruling|\blaw\b|legislation|\bbill\b|probe)/i],
      ["Chaîne d'approvisionnement", /(supply chain|shipping|freight|\bport\b|rare earth|chip shortage|foundry|logistics|factory)/i],
      ["Devises", /(dollar|\byen\b|yuan|\beuro\b|currency|forex|exchange rate)/i]];
    var SENS = {
      "Taux d'intérêt": { tech: 1.1, semi: 1.1, auto: 1.2, lux: .8 }, "Inflation": { tech: .8, semi: .8, auto: 1, lux: 1.2 },
      "PIB": { tech: 1, semi: 1, auto: 1.1, lux: 1.1 }, "Guerre commerciale": { tech: 1, semi: 1.4, auto: 1.2, lux: .8 },
      "Sanctions": { tech: 1, semi: 1.3, auto: .9, lux: .9 }, "Géopolitique": { tech: 1, semi: 1.3, auto: 1, lux: 1 },
      "Élections": { tech: .8, semi: .8, auto: 1, lux: .7 }, "Réglementation": { tech: 1.3, semi: 1, auto: 1, lux: .6 },
      "Chaîne d'approvisionnement": { tech: 1, semi: 1.4, auto: 1.2, lux: .5 }, "Devises": { tech: .7, semi: .7, auto: 1, lux: 1 } };
    var POS = new Set("surge surges soar soars rally rallies jump jumps gain gains rise rises rose boost boosts strong beat beats record upgrade upgrades approve approves approved deal agreement ease eases cooled cools rebound rebounds recover recovers stimulus accelerates".split(" "));
    var NEG = new Set("plunge plunges fall falls fell drop drops slump slumps miss misses weak crash crashes fear fears war ban bans banned sanction sanctions tariff tariffs lawsuit probe fine fined recession downgrade downgrades tension tensions attack shortage blacklist".split(" "));
    var SEC = ["tech", "semi", "auto", "lux"], hot = ["Taux d'intérêt", "Guerre commerciale", "Sanctions", "Élections", "Réglementation", "Géopolitique"];
  
    function classify(x, now) {
      var raw = String(x.headline || "").trim();
      if (!raw || !x.datetime) return null;
      var tags = TAGS.filter(function (t) { return t[1].test(raw); }).map(function (t) { return t[0]; });
      if (!tags.length) return null; // on ne garde que les actualités macro
      var c = "US", best = 1e9;
      CTRY.forEach(function (k) { var m = raw.search(k[1]); if (m >= 0 && m < best) { best = m; c = k[0]; } });
      var sc = 0;
      (raw.toLowerCase().match(/[a-z']+/g) || []).forEach(function (w) { if (POS.has(w)) sc++; if (NEG.has(w)) sc--; });
      if (tags.indexOf("Taux d'intérêt") >= 0) {
        if (/(rate cut|cuts? (interest )?rates?|lower(s|ed)? rates?|ease[sd]? rates?)/i.test(raw)) sc += 2;
        else if (/(hike[sd]?|raise[sd]? (interest )?rates?|lift[sd]? rates?|rate (rise|increase))/i.test(raw)) sc -= 2;
      }
      sc = Math.max(-3, Math.min(3, sc));
      var s = /(\bwar\b|invasion|sanction|crash|collapse|default|emergency|blacklist|entity list|embargo|plunge)/i.test(raw) || sc === -3 ? 3
        : (tags.some(function (t) { return hot.indexOf(t) >= 0; }) || Math.abs(sc) >= 2 ? 2 : 1);
      var i = {};
      SEC.forEach(function (sec) {
        var avg = tags.reduce(function (a, t) { return a + SENS[t][sec]; }, 0) / tags.length;
        i[sec] = Math.round(Math.max(-10, Math.min(10, sc * (0.5 + 0.5 * s) * avg * 1.2)));
      });
      return {
        h: esc(raw), hr: raw, s: s, c: c, i: i, tg: tags,
        t: Math.max(1, Math.round(now - x.datetime)),
        url: /^https:\/\//i.test(x.url || "") ? esc(x.url) : "", src: esc(x.source || "")
      };
    }
    
  root.MPClassify = { classify: classify, esc: esc };
})(typeof window !== "undefined" ? window : globalThis);
