(function () {
  const D = QY.DATA, $ = (id) => document.getElementById(id);
  const LS = {
    get: (k, d) => { try { const v = localStorage.getItem("qy_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: (k, v) => { try { localStorage.setItem("qy_" + k, JSON.stringify(v)); } catch (e) {} },
    del: (k) => { try { localStorage.removeItem("qy_" + k); } catch (e) {} },
  };
  const SHORT = { 0: "None", 1: "Limited", 2: "Developing", 3: "Good", 4: "Excellent" };
  let state = { group: null, scores: Array(7).fill(null), notes: Array(7).fill(""), strong: "", improve: "" };
  let device = LS.get("device", null);
  if (!device) { device = Math.random().toString(36).slice(2) + Date.now().toString(36); LS.set("device", device); }

  // code from QR link (#k=CODE), then strip it from the address bar
  const m = location.hash.match(/k=([^&]+)/);
  if (m) { LS.set("code", decodeURIComponent(m[1]).trim().toUpperCase()); history.replaceState(null, "", location.pathname + location.search); }

  function toast(t, ms = 3200) { const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }
  function show(id) { document.querySelectorAll("section").forEach((s) => s.classList.add("hide")); $(id).classList.remove("hide"); window.scrollTo(0, 0); }
  function err(id, t) { const e = $(id); if (!t) { e.classList.add("hide"); return; } e.textContent = t; e.classList.remove("hide"); }

  /* ---------- code ---------- */
  async function checkCode(code) {
    const ok = await QY.rpc("check_code", { p_code: code });
    return ok === true;
  }
  $("code-go").onclick = async () => {
    const code = $("code").value.trim().toUpperCase();
    if (!code) return err("code-err", "Please enter the event code.");
    $("code-go").disabled = true;
    try {
      if (await checkCode(code)) { LS.set("code", code); err("code-err"); goName(); }
      else err("code-err", "That code is not correct. Please check with the organizers.");
    } catch (e) { err("code-err", e.message); }
    $("code-go").disabled = false;
  };

  /* ---------- name ---------- */
  function goName() {
    $("name").value = LS.get("name", "");
    show("s-name");
  }
  $("name-go").onclick = () => {
    const n = QY.clean($("name").value);
    if (n.length < 3) return err("name-err", "Please type your full name.");
    err("name-err"); LS.set("name", n); goPick();
  };
  $("name").addEventListener("keydown", (e) => { if (e.key === "Enter") $("name-go").click(); });
  $("code").addEventListener("keydown", (e) => { if (e.key === "Enter") $("code-go").click(); });
  $("change-name").onclick = goName;

  /* ---------- pick ---------- */
  function goPick() {
    $("hello").textContent = "Judge: " + LS.get("name", "");
    const done = LS.get("done", {});
    const box = $("groups"); box.innerHTML = "";
    D.groups.forEach((g) => {
      const b = document.createElement("button"); b.className = "gcard";
      b.innerHTML = `<div class="n">GROUP 0${g.n}</div><div class="t"></div>`;
      b.querySelector(".t").textContent = g.title;
      if (done[g.n]) { const s = document.createElement("span"); s.className = "done"; s.textContent = "✓ Scored"; b.appendChild(s); }
      b.onclick = () => openGroup(g.n);
      box.appendChild(b);
    });
    show("s-pick");
  }

  /* ---------- score ---------- */
  function saveDraft() { LS.set("draft_" + state.group, { scores: state.scores, notes: state.notes, strong: $("strong").value, improve: $("improve").value }); }
  function openGroup(n) {
    const g = D.groups.find((x) => x.n === n);
    const draft = LS.get("draft_" + n, null) || LS.get("last_" + n, null);
    state = { group: n, scores: draft ? draft.scores.slice() : Array(7).fill(null), notes: draft && draft.notes ? draft.notes.slice() : Array(7).fill(""), };
    $("sg-n").textContent = "GROUP 0" + n; $("sg-t").textContent = g.title;
    $("qs").innerHTML = ""; g.questions.forEach((q) => { const li = document.createElement("li"); li.textContent = q; $("qs").appendChild(li); });
    $("strong").value = draft ? draft.strong || "" : ""; $("improve").value = draft ? draft.improve || "" : "";
    renderCrits(); updateProg(); show("s-score");
  }
  function lvlText(c, s) { return s === null ? "Tap a score. The description for that level appears here." : s === 0 ? "Not addressed: the criterion is missing from the presentation." : c["l" + s]; }
  function renderCrits() {
    const box = $("crits"); box.innerHTML = "";
    D.criteria.forEach((c, i) => {
      const card = document.createElement("div"); card.className = "card crit";
      card.innerHTML = `<div class="head"><div class="num">${c.n}</div><div><div class="nm"></div><div class="q"></div></div></div>
        <div class="scale">${[0, 1, 2, 3, 4].map((s) => `<button class="sbtn" data-s="${s}" aria-label="Score ${s} ${SHORT[s]}">${s}<small>${SHORT[s]}</small></button>`).join("")}</div>
        <div class="lvl"></div>
        <div class="row" style="gap:16px"><button class="linkish lv-t">See all levels</button><button class="linkish nt-t">Add a note</button></div>
        <div class="lvls hide"></div>
        <textarea class="in nt hide" maxlength="600" placeholder="Note on this criterion (optional)" style="margin-top:8px;min-height:70px"></textarea>`;
      card.querySelector(".nm").innerHTML = QY.esc(c.name) + `<span class="w">${c.w}%</span>`;
      card.querySelector(".q").textContent = c.q;
      const lv = card.querySelector(".lvls");
      [4, 3, 2, 1].forEach((s) => { const d = document.createElement("div"); d.innerHTML = `<b>${s} ${D.levels.find((l) => l.s === s).name}</b>`; d.append(document.createTextNode(c["l" + s])); lv.appendChild(d); });
      const d0 = document.createElement("div"); d0.innerHTML = "<b>0 Not addressed</b>"; d0.append(document.createTextNode("Missing from the presentation. Earns no points.")); lv.appendChild(d0);
      card.querySelector(".lv-t").onclick = (e) => { lv.classList.toggle("hide"); e.target.textContent = lv.classList.contains("hide") ? "See all levels" : "Hide levels"; };
      const nt = card.querySelector(".nt"); nt.value = state.notes[i] || "";
      if (nt.value) { nt.classList.remove("hide"); card.querySelector(".nt-t").textContent = "Note"; }
      card.querySelector(".nt-t").onclick = () => { nt.classList.remove("hide"); nt.focus(); };
      nt.oninput = () => { state.notes[i] = nt.value; saveDraft(); };
      const paint = () => {
        card.querySelectorAll(".sbtn").forEach((b) => b.classList.toggle("on", Number(b.dataset.s) === state.scores[i]));
        card.querySelector(".lvl").textContent = lvlText(c, state.scores[i]);
      };
      card.querySelectorAll(".sbtn").forEach((b) => b.onclick = () => { state.scores[i] = Number(b.dataset.s); paint(); updateProg(); saveDraft(); if (navigator.vibrate) navigator.vibrate(8); });
      paint(); box.appendChild(card);
    });
  }
  $("strong").oninput = saveDraft; $("improve").oninput = saveDraft;
  function updateProg() {
    const n = state.scores.filter((s) => s !== null).length;
    $("prog").style.width = (n / 7) * 100 + "%";
    $("prog-t").textContent = n === 7 ? "All seven criteria scored" : `${n} of 7 criteria scored`;
    $("to-review").disabled = n < 7;
  }
  $("back-pick").onclick = () => { saveDraft(); goPick(); };

  /* ---------- review ---------- */
  $("to-review").onclick = () => {
    const g = D.groups.find((x) => x.n === state.group);
    $("rv-n").textContent = "GROUP 0" + g.n + "  ·  REVIEW"; $("rv-t").textContent = g.title;
    const total = QY.judgeTotal(state.scores), gr = QY.grade(total);
    $("rv-total").textContent = total.toFixed(1); $("rv-grade").textContent = gr; $("rv-grade").className = "pill " + QY.gradeClass(gr);
    $("rv-rows").innerHTML = D.criteria.map((c, i) => `<tr><td>${c.n}. ${QY.esc(c.name)} <span class="tiny muted">(${c.w}%)</span></td><td class="s">${state.scores[i]}</td></tr>`).join("");
    err("sub-err"); show("s-review");
  };
  $("edit").onclick = () => show("s-score");

  /* ---------- submit (with offline queue) ---------- */
  function payload() {
    return { p_code: LS.get("code", ""), p_judge: LS.get("name", ""), p_group: state.group, p_scores: state.scores,
      p_strongest: $("strong").value.trim(), p_improve: $("improve").value.trim(), p_notes: state.notes.map((x) => (x || "").trim()), p_device: device };
  }
  async function send(p) { return QY.rpc("submit_score", p); }
  async function flush() {
    const q = LS.get("pending", []); if (!q.length) return;
    const left = [];
    for (const p of q) { try { await send(p); } catch (e) { if (e.network) left.push(p); } }
    LS.set("pending", left);
    if (q.length && !left.length) toast("Saved scores have now been sent.");
  }
  window.addEventListener("online", flush);
  $("submit").onclick = async () => {
    const p = payload(); $("submit").disabled = true; $("submit").textContent = "Saving…";
    try {
      await send(p); finish(p, false);
    } catch (e) {
      if (e.network) { const q = LS.get("pending", []); q.push(p); LS.set("pending", q); finish(p, true); }
      else err("sub-err", e.message);
    }
    $("submit").disabled = false; $("submit").textContent = "Submit scores";
  };
  function finish(p, queued) {
    const done = LS.get("done", {}); done[p.p_group] = { at: Date.now(), total: QY.judgeTotal(p.p_scores) }; LS.set("done", done);
    LS.set("last_" + p.p_group, { scores: p.p_scores, notes: p.p_notes, strong: p.p_strongest, improve: p.p_improve });
    LS.del("draft_" + p.p_group);
    const g = D.groups.find((x) => x.n === p.p_group);
    $("done-t").textContent = queued
      ? "No connection right now, so your scores are kept on this phone. They will be sent automatically when you are back online."
      : `Group 0${g.n}: ${g.title}. Thank you.`;
    show("s-done");
  }
  $("another").onclick = goPick;
  $("edit-again").onclick = () => openGroup(state.group);

  /* ---------- start ---------- */
  if (!QY.ready()) { show("s-code"); err("code-err", "The scoring system is being set up. Please try again in a few minutes."); return; }
  flush();
  if (!LS.get("code", "")) show("s-code");
  else if (!LS.get("name", "")) goName();
  else goPick();
  // quietly confirm a QR code is still valid
  const c = LS.get("code", "");
  if (c) checkCode(c).then((ok) => { if (!ok) { LS.del("code"); show("s-code"); err("code-err", "That event code is no longer valid. Please enter the current code."); } }).catch(() => {});
})();
