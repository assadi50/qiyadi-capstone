(function () {
  const D = QY.DATA, $ = (id) => document.getElementById(id), E = QY.esc;
  const getAdmin = () => { try { return localStorage.getItem("qy_admin") || ""; } catch (e) { return ""; } };
  const setAdmin = (v) => { try { v ? localStorage.setItem("qy_admin", v) : localStorage.removeItem("qy_admin"); } catch (e) {} };
  let RAW = [], R = null, active = "final", timer = null;

  const fmt1 = (v) => (v === null || v === undefined ? "–" : Number(v).toFixed(1));
  const fmt2 = (v) => (v === null || v === undefined ? "–" : Number(v).toFixed(2));
  const hm = (v, digits = 0) => v === null || v === undefined ? `<td class="c muted">–</td>` :
    `<td class="c"><div class="hm${v / 4 > .55 ? " hi" : ""}" style="--t:${(v / 4).toFixed(3)};padding:7px 4px">${digits ? Number(v).toFixed(digits) : v}</div></td>`;
  const pill = (g) => (g ? `<span class="pill ${QY.gradeClass(g)}">${E(g)}</span>` : "");
  const time = (d) => new Date(d).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const printHead = (label) => `<div class="print-head"><img src="assets/qiyadi.webp" alt="Qiyadi"><div class="mid">${E(label)}</div><div style="display:flex;gap:14px;align-items:center"><img src="assets/kg.webp" style="height:26px" alt="Knowledge Group"><img src="assets/mohap.webp" alt="Ministry of Health and Prevention"></div></div>`;
  const method = () => `<div class="method">Method: each judge scores seven criteria from 0 to 4. Points for a criterion = average judge score ÷ 4 × weight. Totals are out of 100, rounded to one decimal. Grades: ${D.bands.map((b) => `${b.label} ${b.name}`).join(", ")}. If two teams tie, more points on Evidence and analysis ranks higher. A judge's latest submission for a team replaces earlier ones. Report generated ${new Date().toLocaleString()}.</div>`;

  /* ---------- gate ---------- */
  async function load(code) {
    const rows = await QY.rpc("get_results", { p_admin: code });
    RAW = (rows || []).map((r) => ({ ...r, scores: r.scores.map(Number), group_no: Number(r.group_no), notes: r.notes || [] }));
    R = QY.compute(RAW);
    render();
    const pl = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
    $("live-t").textContent = `Live · ${pl(R.valid.length, "scorecard")} from ${pl(R.judges.length, "judge")} · updated ${new Date().toLocaleTimeString()}`;
  }
  $("admin-go").onclick = async () => {
    const c = $("admin").value.trim(); if (!c) return;
    $("admin-go").disabled = true;
    try { await load(c); setAdmin(c); openDash(); }
    catch (e) { const el = $("admin-err"); el.textContent = e.message; el.classList.remove("hide"); }
    $("admin-go").disabled = false;
  };
  $("admin").addEventListener("keydown", (e) => { if (e.key === "Enter") $("admin-go").click(); });
  function openDash() {
    $("gate").classList.add("hide"); $("dash").classList.remove("hide");
    clearInterval(timer);
    timer = setInterval(() => { if (document.visibilityState === "visible" && !document.body.dataset.printing) load(getAdmin()).catch(() => {}); }, 20000);
  }

  /* ---------- render ---------- */
  const TABS = [["final", "Final results"], ...D.groups.map((g) => ["g" + g.n, "Group 0" + g.n]), ["judges", "Judges"], ["subs", "Submissions"]];
  function render() {
    $("tabs").innerHTML = TABS.map(([id, t]) => `<button class="tab${id === active ? " on" : ""}" data-id="${id}">${t}</button>`).join("");
    $("tabs").querySelectorAll(".tab").forEach((b) => (b.onclick = () => { active = b.dataset.id; render(); }));
    $("panels").innerHTML = [panelFinal(), ...R.groups.map(panelGroup), panelJudges(), panelSubs()].join("");
    document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("on", p.id === "p-" + active));
    document.querySelectorAll("[data-print-one]").forEach((b) => (b.onclick = () => doPrint(b.dataset.printOne)));
    document.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => del(b.dataset.del)));
    document.querySelectorAll("[data-goto]").forEach((b) => (b.onclick = () => { active = b.dataset.goto; render(); window.scrollTo(0, 0); }));
  }

  function panelFinal() {
    const gs = R.groups;
    if (!R.valid.length) return `<div class="panel printable" id="p-final">${printHead("Final results")}<div class="card empty">No scores yet. They appear here as soon as the first judge submits.</div></div>`;
    const order = [...gs].sort((a, b) => (a.rank || 9) - (b.rank || 9));
    const pods = order.map((g) => `<div class="card pod${g.rank === 1 ? " r1" : ""}"><div class="rk">${g.rank ? "#" + g.rank : ""}</div>
      <div class="gn">GROUP 0${g.n}${g.rank ? ` · RANK ${g.rank}` : ""}</div><div class="tt">${E(g.title)}</div>
      <div class="row" style="justify-content:space-between;align-items:flex-end"><div><div class="big">${fmt1(g.total)}</div><div class="tiny muted">out of 100</div></div>${pill(g.grade)}</div>
      <div class="meta"><span>${g.judges} judge${g.judges === 1 ? "" : "s"}</span>${g.flags ? `<span class="badge warn">${g.flags} to discuss</span>` : `<span class="badge">Judges aligned</span>`}</div>
      <div style="margin-top:12px" class="no-print"><button class="btn ghost small" data-goto="g${g.n}">Open report</button></div></div>`).join("");
    const bars = order.map((g) => `<div class="hbar"><div class="l"><span><b>Group 0${g.n}</b> · ${E(g.short)}</span><b>${fmt1(g.total)}</b></div>
      <div class="tr"><i style="width:${g.total || 0}%"></i><b style="left:55%"></b><b style="left:70%"></b><b style="left:85%"></b></div></div>`).join("");
    const crit = D.criteria.map((c, i) => `<tr><td><b style="color:#2BB4CD">${c.n}</b>&nbsp; ${E(c.name)}</td><td class="c">${c.w}%</td>${gs.map((g) => hm(g.crit[i].avg, 2)).join("")}</tr>`).join("");
    const radar = QY.radar(gs.map((g, k) => ({ color: QY.COLORS[k], values: g.crit.map((c) => c.avg) })));
    return `<div class="panel printable" id="p-final">${printHead("Final results")}
      <div class="row" style="justify-content:space-between"><div class="sec-t" style="margin-top:6px">Final ranking</div><button class="btn ghost small no-print" data-print-one="final">Print this page</button></div>
      <div class="grid g3">${pods}</div>
      <div class="grid g2" style="margin-top:14px">
        <div class="card"><div class="sec-t" style="margin-top:0">Totals out of 100</div>${bars}<div class="scale-k"><span>0</span><span>55 Satisfactory</span><span>70 Good</span><span>85 Excellent</span><span>100</span></div></div>
        <div class="card"><div class="sec-t" style="margin-top:0">Profile by criterion (0 to 4)</div>${radar}
          <div class="legend">${gs.map((g, k) => `<span><i style="background:${QY.COLORS[k]}"></i>Group 0${g.n}</span>`).join("")}</div></div>
      </div>
      <div class="card" style="margin-top:14px"><div class="sec-t" style="margin-top:0">Average score by criterion (0 to 4)</div>
        <div class="scroll"><table class="t"><thead><tr><th>Criterion</th><th class="c">Weight</th>${gs.map((g) => `<th class="c">Group 0${g.n}</th>`).join("")}</tr></thead>
        <tbody>${crit}<tr class="avg"><td>Total out of 100</td><td class="c">100%</td>${gs.map((g) => `<td class="c">${fmt1(g.total)}</td>`).join("")}</tr></tbody></table></div></div>
      ${method()}</div>`;
  }

  function panelGroup(g) {
    const id = "g" + g.n;
    if (!g.judges) return `<div class="panel printable" id="p-${id}">${printHead("Group 0" + g.n + " report")}<div class="banner"><div class="eyebrow">Group 0${g.n}</div><div class="t">${E(g.title)}</div></div><div class="card empty">No scores yet for this team.</div></div>`;
    const all = R.groups.filter((x) => x.judges);
    const avgAll = D.criteria.map((c, i) => { const v = all.map((x) => x.crit[i].avg); return v.reduce((a, b) => a + b, 0) / v.length; });
    const critRows = g.crit.map((c) => `<tr><td><b style="color:#2BB4CD">${c.n}</b>&nbsp; ${E(c.name)}</td><td class="c">${c.w}%</td>${hm(c.avg, 2)}
      <td><div class="ptsbar"><div class="tr"><i style="width:${(c.pts / c.w) * 100}%"></i></div><b>${fmt1(c.pts)}</b><span class="tiny muted">/ ${c.w}</span></div></td>
      <td class="c">${c.gap}</td><td class="c">${c.flag ? `<span class="flag">Discuss</span>` : `<span class="muted tiny">OK</span>`}</td></tr>`).join("");
    const jRows = g.judgeTotals.map((j) => `<tr><td><b>${E(j.name)}</b><div class="tiny muted">${time(j.sub.created_at)}</div></td>${j.sub.scores.map((s) => hm(s)).join("")}<td class="c"><b>${fmt1(j.total)}</b></td></tr>`).join("");
    const avgRow = `<tr class="avg"><td>Team average</td>${g.crit.map((c) => `<td class="c">${fmt2(c.avg)}</td>`).join("")}<td class="c">${fmt1(g.total)}</td></tr>`;
    const fb = g.subs.map((s) => {
      const notes = (s.notes || []).map((n, i) => (n ? `<p><b>${D.criteria[i].n}. ${E(D.criteria[i].name)}:</b> ${E(n)}</p>` : "")).join("");
      return `<div class="fbc"><div class="who"><span>${E(QY.clean(s.judge_name))}</span><span class="badge">Total ${fmt1(QY.judgeTotal(s.scores))}</span></div>
        <div class="lab">Strongest point</div><p>${E(s.strongest) || '<span class="muted">No comment</span>'}</p>
        <div class="lab">Priority to improve</div><p>${E(s.improve) || '<span class="muted">No comment</span>'}</p>
        ${notes ? `<div class="lab">Notes by criterion</div>${notes}` : ""}</div>`;
    }).join("");
    const radar = QY.radar([{ color: "#F2A541", values: avgAll }, { color: "#2BB4CD", values: g.crit.map((c) => c.avg) }]);
    return `<div class="panel printable" id="p-${id}">${printHead("Group 0" + g.n + " report")}
      <div class="banner"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px"><div><div class="eyebrow">Group 0${g.n} · Team report</div><div class="t">${E(g.title)}</div></div>
        <button class="btn small no-print" data-print-one="${id}" style="flex:0 0 auto">Print this report</button></div></div>
      <div class="kpis">
        <div class="kpi"><div class="k">Total</div><div class="v">${fmt1(g.total)}<span class="tiny muted"> / 100</span></div></div>
        <div class="kpi"><div class="k">Final grade</div><div class="v" style="font-size:18px;margin-top:10px">${pill(g.grade)}</div></div>
        <div class="kpi"><div class="k">Rank</div><div class="v">${g.rank ? g.rank + " of " + R.ranked.length : "–"}</div></div>
        <div class="kpi"><div class="k">Judges</div><div class="v">${g.judges}</div></div>
        <div class="kpi"><div class="k">To discuss</div><div class="v">${g.flags}</div></div>
      </div>
      <div class="grid g2" style="margin-top:14px">
        <div class="card"><div class="sec-t" style="margin-top:0">Score by criterion</div><div class="scroll"><table class="t">
          <thead><tr><th>Criterion</th><th class="c">Weight</th><th class="c">Avg (0 to 4)</th><th>Points</th><th class="c">Judge gap</th><th class="c">Check</th></tr></thead>
          <tbody>${critRows}<tr class="avg"><td>Total out of 100</td><td class="c">100%</td><td></td><td><b>${fmt1(g.total)}</b></td><td></td><td></td></tr></tbody></table></div>
          <div class="row" style="gap:10px;margin-top:12px;flex-wrap:wrap"><span class="badge">Strongest: ${E(g.strongest.name)}</span><span class="badge warn">Weakest: ${E(g.weakest.name)}</span></div></div>
        <div class="card"><div class="sec-t" style="margin-top:0">This team vs the average of all teams</div>${radar}
          <div class="legend"><span><i style="background:#2BB4CD"></i>Group 0${g.n}</span><span><i style="background:#F2A541"></i>All teams</span></div>
          <div class="tiny muted" style="text-align:center;margin-top:6px">Axis numbers are the criteria 1 to 7.</div></div>
      </div>
      <div class="card" style="margin-top:14px"><div class="sec-t" style="margin-top:0">Every judge's scores</div><div class="scroll"><table class="t">
        <thead><tr><th>Judge</th>${D.criteria.map((c) => `<th class="c" title="${E(c.name)}">${c.n}</th>`).join("")}<th class="c">Total</th></tr></thead>
        <tbody>${jRows}${avgRow}</tbody></table></div>
        <div class="tiny muted" style="margin-top:8px">${D.criteria.map((c) => `${c.n} ${E(c.name)}`).join(" · ")}</div></div>
      <div class="sec-t">Judges' feedback</div><div class="fb">${fb}</div>
      ${method()}</div>`;
  }

  function panelJudges() {
    if (!R.judges.length) return `<div class="panel" id="p-judges"><div class="card empty">No judges have submitted yet.</div></div>`;
    const rows = R.judges.map((j) => `<tr><td><b>${E(j.name)}</b></td><td class="c">${j.count} of 3</td>
      ${j.per.map((p) => (p ? `<td class="c"><b>${fmt1(p.total)}</b> <span class="tiny delta ${p.delta >= 0 ? "up" : "dn"}">${p.delta >= 0 ? "+" : ""}${fmt1(p.delta)}</span></td>` : `<td class="c muted">–</td>`)).join("")}
      <td class="c">${fmt2(j.given)}</td><td class="c"><span class="tiny delta ${j.lean >= 0 ? "up" : "dn"}">${j.lean >= 0 ? "+" : ""}${fmt1(j.lean)}</span></td>
      <td><span class="badge${j.style === "In line with panel" ? "" : " warn"}">${j.style}</span></td><td class="c tiny muted">${time(j.last)}</td></tr>`).join("");
    const detail = R.judges.map((j) => `<details class="card" style="margin-top:10px"><summary style="cursor:pointer;font:700 16px Poppins">${E(j.name)} <span class="tiny muted">· scored ${j.count} of 3 teams</span></summary>
      <div class="scroll" style="margin-top:10px"><table class="t"><thead><tr><th>Criterion</th>${D.groups.map((g) => `<th class="c">Group 0${g.n}<div class="tiny muted" style="letter-spacing:0;text-transform:none">judge (vs team avg)</div></th>`).join("")}</tr></thead><tbody>
      ${D.criteria.map((c, i) => `<tr><td><b style="color:#2BB4CD">${c.n}</b>&nbsp; ${E(c.name)}</td>${j.per.map((p) => (p ? `<td class="c"><b>${p.sub.scores[i]}</b> <span class="tiny delta ${p.diff[i] >= 0 ? "up" : "dn"}">(${p.diff[i] >= 0 ? "+" : ""}${p.diff[i].toFixed(1)})</span></td>` : `<td class="c muted">–</td>`)).join("")}</tr>`).join("")}
      <tr class="avg"><td>Total out of 100</td>${j.per.map((p) => (p ? `<td class="c">${fmt1(p.total)} <span class="tiny muted">team ${fmt1(p.panel)}</span></td>` : `<td class="c">–</td>`)).join("")}</tr></tbody></table></div></details>`).join("");
    const matrix = `<table class="t"><thead><tr><th>Judge</th>${D.groups.map((g) => `<th class="c">Group 0${g.n}</th>`).join("")}</tr></thead><tbody>
      ${R.judges.map((j) => `<tr><td>${E(j.name)}</td>${j.per.map((p) => (p ? `<td class="c"><div class="hm${p.total > 55 ? " hi" : ""}" style="--t:${(p.total / 100).toFixed(3)};padding:7px 4px">${fmt1(p.total)}</div></td>` : `<td class="c muted">–</td>`)).join("")}</tr>`).join("")}
      <tr class="avg"><td>Team total</td>${R.groups.map((g) => `<td class="c">${fmt1(g.total)}</td>`).join("")}</tr></tbody></table>`;
    return `<div class="panel" id="p-judges"><div class="sec-t" style="margin-top:6px">How each judge scored</div>
      <div class="card scroll"><table class="t"><thead><tr><th>Judge</th><th class="c">Teams scored</th>${D.groups.map((g) => `<th class="c">Group 0${g.n}<div class="tiny muted" style="letter-spacing:0;text-transform:none">total (vs team)</div></th>`).join("")}<th class="c">Avg score given</th><th class="c">Vs panel</th><th>Style</th><th class="c">Last</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="tiny muted" style="margin-top:8px">"Vs panel" is the average gap between this judge's totals and the team totals. Within 3 points counts as in line with the panel.</div></div>
      <div class="grid g2" style="margin-top:14px"><div class="card scroll"><div class="sec-t" style="margin-top:0">Totals by judge and team</div>${matrix}</div>
      <div class="card"><div class="sec-t" style="margin-top:0">Where judges disagree</div>${R.groups.map((g) => g.crit.filter((c) => c.flag).map((c) => `<div class="hbar"><div class="l"><span>Group 0${g.n} · ${E(c.name)}</span><span class="flag">scores ${Math.min(...c.vals)} to ${Math.max(...c.vals)}</span></div></div>`).join("")).join("") || '<div class="muted">No gaps of 2 points or more. The judges are aligned.</div>'}</div></div>
      <div class="sec-t">Each judge in detail</div>${detail}</div>`;
  }

  function panelSubs() {
    const rows = [...R.all].reverse().map((s) => `<tr class="${R.live.has(s.id) ? "" : "old"}"><td class="tiny">${new Date(s.created_at).toLocaleString()}</td><td><b>${E(QY.clean(s.judge_name))}</b></td><td class="c">0${s.group_no}</td>
      <td class="c" style="font-family:Poppins;letter-spacing:.1em">${s.scores.join(" ")}</td><td class="c"><b>${fmt1(QY.judgeTotal(s.scores))}</b></td>
      <td>${R.live.has(s.id) ? '<span class="badge">Counted</span>' : '<span class="tiny muted">Replaced by a later one</span>'}</td>
      <td class="c"><button class="btn danger small" data-del="${E(s.id)}">Remove</button></td></tr>`).join("");
    return `<div class="panel" id="p-subs"><div class="sec-t" style="margin-top:6px">All submissions (${R.all.length})</div>
      <div class="card scroll">${R.all.length ? `<table class="t"><thead><tr><th>Time</th><th>Judge</th><th class="c">Group</th><th class="c">Scores 1 to 7</th><th class="c">Total</th><th>Status</th><th></th></tr></thead><tbody>${rows}</tbody></table>` : '<div class="empty">Nothing submitted yet.</div>'}
      <div class="tiny muted" style="margin-top:8px">When a judge submits again for the same team, only the latest one counts. Remove test entries or duplicates here.</div></div></div>`;
  }

  /* ---------- actions ---------- */
  async function del(id) {
    if (!confirm("Remove this submission? This cannot be undone.")) return;
    try { await QY.rpc("admin_delete", { p_admin: getAdmin(), p_id: id }); await load(getAdmin()); } catch (e) { alert(e.message); }
  }
  function doPrint(which) {
    document.body.dataset.printing = which;
    const prev = active;
    setTimeout(() => { window.print(); }, 50);
    const done = () => { delete document.body.dataset.printing; active = prev; window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
  }
  $("print-all").onclick = () => doPrint("all");
  $("refresh").onclick = () => load(getAdmin()).catch((e) => alert(e.message));
  $("csv").onclick = () => {
    const head = ["time", "judge", "group", ...D.criteria.map((c) => "c" + c.n + "_" + c.name.replace(/\s+/g, "_")), "total", "counted", "strongest", "improve", ...D.criteria.map((c) => "note_c" + c.n)];
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [head.map(q).join(",")].concat(R.all.map((s) => [s.created_at, QY.clean(s.judge_name), s.group_no, ...s.scores, QY.judgeTotal(s.scores), R.live.has(s.id) ? "yes" : "replaced", s.strongest, s.improve, ...D.criteria.map((_, i) => (s.notes || [])[i] || "")].map(q).join(",")));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "qiyadi-capstone-scores.csv"; a.click();
  };

  /* ---------- start ---------- */
  if (!QY.ready()) { $("gate").classList.remove("hide"); const el = $("admin-err"); el.textContent = "The database is not connected yet."; el.classList.remove("hide"); return; }
  const saved = getAdmin();
  if (saved) load(saved).then(openDash).catch(() => { setAdmin(""); $("gate").classList.remove("hide"); });
  else $("gate").classList.remove("hide");
})();
