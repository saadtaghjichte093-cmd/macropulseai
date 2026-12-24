// ===== MacroPulse AI : lecture des données mises à jour automatiquement (data/latest.json) =====
(function () {
  var L = window.LIVE = { on: false, err: "", label: "" };
  function badge(t) {
    var b = document.getElementById("livebadge");
    if (!b) { b = document.createElement("span"); b.id = "livebadge"; b.className = "chip"; var n = document.getElementById("nav"); if (n) n.insertBefore(b, n.querySelector(".links")); }
    b.textContent = L.on ? "● AUTO · maj " + t : "○ DÉMO"; b.style.color = L.on ? "var(--up)" : "var(--mu)";
    b.title = L.err || (L.on ? "Données mises à jour automatiquement toutes les heures" : "Pas encore de données automatiques : lance le workflow GitHub");
  }
  function apply(d) {
    if (!d || !d.updated) return false;
    var now = Date.now() / 1000, first = !L.on, seen = {};
    S.feed.forEach(function (f) { seen[f.h] = 1; });
    Object.keys(d.quotes || {}).forEach(function (k) { var a = ASSETS[k], q = d.quotes[k]; if (a && q && q.px > 0) { a.px = q.px; a.ch = q.ch; a.pc = q.pc; a.live = true; } });
    Object.keys(d.macro || {}).forEach(function (k) { if (COUNTRIES[k]) Object.assign(COUNTRIES[k], d.macro[k]); });
    if (d.feed && d.feed.length) S.feed = d.feed.map(function (n) { var o = Object.assign({}, n); o.t = Math.max(1, Math.round(now - n.ts)); if (!first && !seen[n.h]) o.t = 1; return o; });
    var dt = new Date(d.updated);
    L.on = true; L.label = "mis à jour " + dt.toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    L.t = dt.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    return true;
  }
  function load() {
    return fetch("data/latest.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status + " data/latest.json"); return r.json(); })
      .then(function (d) { if (apply(d)) { L.err = ""; badge(L.t); M.key = ""; render(); if (ROUTE.cur === "markets") mkHead(); } else badge(); })
      .catch(function (e) { L.err = e.message + " (ouvre le site via http://, pas en double-clic)"; badge(); });
  }
  badge(); load(); setInterval(load, 5 * 60 * 1000);
})();
