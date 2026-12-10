/* Qiyadi capstone: shared data, scoring and API */
window.QY = window.QY || {};
QY.DATA = {
 "groups": [
  {
   "n": 1,
   "title": "National Framework for Health Education and Awareness Materials",
   "short": "Health Education Framework",
   "questions": [
    "Who approves health awareness materials under your framework, and how long will approval take?",
    "How will the framework cover content from other health authorities, private providers and social media?",
    "How will you measure whether a campaign changes behavior, beyond views and reach?"
   ]
  },
  {
   "n": 2,
   "title": "Brain Health",
   "short": "Brain Health",
   "questions": [
    "How do you define brain health in this project, and what is in and out of scope?",
    "Which group did you prioritize first, and why that group?",
    "Which KPI will show that prevention or early detection is improving?"
   ]
  },
  {
   "n": 3,
   "title": "Emiratization and Sustainability of the Nursing Workforce in the UAE",
   "short": "Nursing Workforce",
   "questions": [
    "Where does the pipeline lose the most Emirati nurses: attracting students, graduation or the first years in the job?",
    "What will make an Emirati nurse stay beyond the first three years?",
    "What will your plan cost, who funds it, and how does that compare with recruiting from abroad?"
   ]
  }
 ],
 "levels": [
  {
   "s": 4,
   "name": "Excellent",
   "desc": "Meets the full description. Ready for a leadership decision."
  },
  {
   "s": 3,
   "name": "Good",
   "desc": "Meets the standard with minor gaps."
  },
  {
   "s": 2,
   "name": "Developing",
   "desc": "Partly meets the standard. Important gaps remain."
  },
  {
   "s": 1,
   "name": "Limited",
   "desc": "Attempted, but weak or unclear."
  },
  {
   "s": 0,
   "name": "Not addressed",
   "desc": "Missing from the presentation."
  }
 ],
 "bands": [
  {
   "min": 85,
   "label": "85 to 100",
   "name": "Excellent"
  },
  {
   "min": 70,
   "label": "70 to 84.9",
   "name": "Good"
  },
  {
   "min": 55,
   "label": "55 to 69.9",
   "name": "Satisfactory"
  },
  {
   "min": 0,
   "label": "Below 55",
   "name": "Needs improvement"
  }
 ],
 "criteria": [
  {
   "n": 1,
   "name": "Understanding of the challenge",
   "w": 15,
   "q": "Is this a real Ministry problem, and do we see why it matters now?",
   "l4": "The challenge is specific, real and linked to Ministry priorities. The team shows its scale, who it affects and its root causes.",
   "l3": "The challenge is clear and relevant. Causes are explained, with small gaps in scale or impact.",
   "l2": "The challenge is described in general terms. The causes or the reason it matters are unclear.",
   "l1": "The challenge is vague or only loosely linked to the Ministry.",
   "ask": [
    "How big is this problem today, and how do you know?",
    "Why should the Ministry act on it now?"
   ]
  },
  {
   "n": 2,
   "name": "Evidence and analysis",
   "w": 20,
   "q": "Is the case built on reliable data, and does the analysis lead to the answer?",
   "l4": "Strong, relevant data from reliable sources, with sources cited. A clear method, such as root cause analysis or benchmarking, leads directly to the recommendations.",
   "l3": "Good data with sources. The analysis is sound and the link to the solution is mostly clear.",
   "l2": "Some data, but sources are missing or figures are unclear. The analysis is thin.",
   "l1": "Little evidence. Claims rest mainly on opinion.",
   "ask": [
    "Which piece of evidence convinced you most, and where is it from?",
    "What data would change your recommendation?"
   ]
  },
  {
   "n": 3,
   "name": "Leadership thinking",
   "w": 15,
   "q": "Does the team think like senior leaders about people, stakeholders, change and trade-offs?",
   "l4": "A strategic view. The team maps key stakeholders and how to win their support, plans for the people side of change, weighs other options and applies models from the program.",
   "l3": "Leadership thinking shows in most parts. Stakeholders and change are considered.",
   "l2": "Mostly operational or technical. Little attention to people, stakeholders or change.",
   "l1": "Leadership thinking is hard to see.",
   "ask": [
    "Who is most likely to resist this, and how will you bring them with you?",
    "Which option did you reject, and why?"
   ]
  },
  {
   "n": 4,
   "name": "Recommendations",
   "w": 15,
   "q": "Is it clear what leadership is asked to approve, and would it work?",
   "l4": "Specific, practical and backed by the evidence. They answer the challenge directly, show fresh thinking and end with a clear decision request to leadership.",
   "l3": "Practical and linked to the challenge. Some details or the decision request need sharpening.",
   "l2": "General or hard to apply. The request to leadership is unclear.",
   "l1": "Vague, unrealistic or not linked to the challenge.",
   "ask": [
    "If leadership approves one thing today, what should it be?",
    "What makes this different from what has been tried before?"
   ]
  },
  {
   "n": 5,
   "name": "Implementation plan",
   "w": 15,
   "q": "Is the plan ready to act on: who does what, by when and at what cost?",
   "l4": "Clear phases, owners and timeline, with early wins. Resources, cost, risks and governance are covered. The plan is realistic.",
   "l3": "Steps, owners and timeline are shown. Risks or cost are only partly covered.",
   "l2": "A broad plan. Owners, timeline, risks or cost are missing.",
   "l1": "A list of ideas with no real plan.",
   "ask": [
    "What happens in the first 90 days, and who owns it?",
    "What is the biggest risk, and what will you do if it happens?"
   ]
  },
  {
   "n": 6,
   "name": "Expected impact",
   "w": 10,
   "q": "Will the Ministry know whether it worked?",
   "l4": "Clear benefits for the Ministry and the public. Each KPI has a baseline, a target and a date, linked to Ministry goals.",
   "l3": "Benefits are clear. KPIs are listed, but some baselines or targets are missing.",
   "l2": "Benefits are general. KPIs are weak or missing.",
   "l1": "Impact is claimed with no way to measure it.",
   "ask": [
    "Which KPI will tell us this worked, and what are its baseline and target?",
    "What will success look like for the public in one year?"
   ]
  },
  {
   "n": 7,
   "name": "Presentation and answers",
   "w": 10,
   "q": "Did the team present clearly and handle tough questions with evidence?",
   "l4": "A clear story, confident delivery and on time. Slides are easy to read and all members contribute. Answers are direct and backed by evidence.",
   "l3": "Clear and well organized. Most questions are answered well.",
   "l2": "Hard to follow in places, over time, or slides are crowded. Answers are weak.",
   "l1": "Unclear and poorly organized. Questions go unanswered.",
   "ask": [
    "Can you give us your recommendation in one sentence?",
    "What did your team learn that changed your first idea?"
   ]
  }
 ]
};

QY.MAX = 4;          // highest score on the scale
QY.GAP = 2;          // judge gap that flags "Discuss"
QY.round1 = (x) => Math.round((x + 1e-9) * 10) / 10;
QY.norm = (s) => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
QY.clean = (s) => String(s || "").trim().replace(/\s+/g, " ");
QY.grade = (t) => { for (const b of QY.DATA.bands) if (t >= b.min) return b.name; return QY.DATA.bands[QY.DATA.bands.length - 1].name; };
QY.gradeClass = (g) => (g || "").split(" ")[0];
QY.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
QY.judgeTotal = (scores) => QY.round1(scores.reduce((a, s, i) => a + s * QY.DATA.criteria[i].w, 0) / QY.MAX);

/* ---------- API (Supabase RPC) ---------- */
QY.ready = () => !!(window.QY_CONFIG && QY_CONFIG.url && QY_CONFIG.key && !/PASTE/.test(QY_CONFIG.url));
QY.rpc = async (fn, body) => {
  if (!QY.ready()) throw new Error("The scoring database is not connected yet.");
  const h = { "Content-Type": "application/json", apikey: QY_CONFIG.key };
  if (!QY_CONFIG.key.startsWith("sb_")) h.Authorization = "Bearer " + QY_CONFIG.key;
  let r;
  try {
    r = await fetch(QY_CONFIG.url.replace(/\/$/, "") + "/rest/v1/rpc/" + fn, { method: "POST", headers: h, body: JSON.stringify(body) });
  } catch (e) { const err = new Error("No connection. Check the Wi-Fi or mobile data and try again."); err.network = true; throw err; }
  const txt = await r.text();
  if (!r.ok) {
    let msg = txt; try { const j = JSON.parse(txt); msg = j.message || j.hint || txt; } catch (e) {}
    if (/invalid (event|admin) code/i.test(msg)) msg = "That code is not correct.";
    throw new Error(msg || ("Error " + r.status));
  }
  return txt ? JSON.parse(txt) : null;
};

/* ---------- Scoring engine ---------- */
// rows: raw submissions [{id, created_at, judge_name, group_no, scores:[7], strongest, improve, notes:[7]}]
QY.compute = (rows) => {
  const C = QY.DATA.criteria, G = QY.DATA.groups;
  const sorted = [...rows].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  const latest = new Map();
  for (const r of sorted) latest.set(QY.norm(r.judge_name) + "|" + r.group_no, r);
  const live = new Set([...latest.values()].map((r) => r.id));
  const valid = [...latest.values()];
  const judgeNames = new Map();
  for (const r of valid) if (!judgeNames.has(QY.norm(r.judge_name))) judgeNames.set(QY.norm(r.judge_name), QY.clean(r.judge_name));
  const groups = G.map((g) => {
    const subs = valid.filter((r) => r.group_no === g.n).sort((a, b) => QY.norm(a.judge_name).localeCompare(QY.norm(b.judge_name)));
    const crit = C.map((c, i) => {
      const vals = subs.map((s) => s.scores[i]);
      if (!vals.length) return { ...c, avg: null, pts: null, gap: null, flag: false, vals };
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      const gap = Math.max(...vals) - Math.min(...vals);
      return { ...c, avg, pts: (avg / QY.MAX) * c.w, gap, flag: vals.length > 1 && gap >= QY.GAP, vals };
    });
    const total = subs.length ? QY.round1(crit.reduce((a, c) => a + c.pts, 0)) : null;
    const scored = crit.filter((c) => c.avg !== null);
    const strongest = scored.length ? scored.reduce((a, b) => (b.avg > a.avg ? b : a)) : null;
    const weakest = scored.length ? scored.reduce((a, b) => (b.avg < a.avg ? b : a)) : null;
    return { ...g, subs, crit, total, grade: total === null ? null : QY.grade(total), judges: subs.length,
      evidence: crit[1].pts, strongest, weakest, flags: crit.filter((c) => c.flag).length,
      judgeTotals: subs.map((s) => ({ name: QY.clean(s.judge_name), key: QY.norm(s.judge_name), total: QY.judgeTotal(s.scores), sub: s })) };
  });
  const ranked = groups.filter((g) => g.total !== null).sort((a, b) => b.total - a.total || b.evidence - a.evidence);
  ranked.forEach((g, i) => { g.rank = i + 1; });
  // judges
  const allAvg = valid.length ? valid.reduce((a, r) => a + r.scores.reduce((x, y) => x + y, 0) / 7, 0) / valid.length : null;
  const judges = [...judgeNames.entries()].map(([key, name]) => {
    const mine = valid.filter((r) => QY.norm(r.judge_name) === key);
    const per = G.map((g) => {
      const s = mine.find((r) => r.group_no === g.n);
      const grp = groups.find((x) => x.n === g.n);
      if (!s) return null;
      const diff = s.scores.map((v, i) => v - grp.crit[i].avg);
      return { sub: s, total: QY.judgeTotal(s.scores), panel: grp.total, delta: QY.round1(QY.judgeTotal(s.scores) - grp.total), diff };
    });
    const given = mine.reduce((a, r) => a + r.scores.reduce((x, y) => x + y, 0), 0) / (mine.length * 7);
    // leniency: average gap between this judge's total and the panel total, across groups scored
    const deltas = per.filter(Boolean).map((p) => p.total - p.panel);
    const lean = deltas.length ? deltas.reduce((a, b) => a + b, 0) / deltas.length : 0;
    return { key, name, per, count: mine.length, given, lean: QY.round1(lean),
      style: Math.abs(lean) < 3 ? "In line with panel" : lean > 0 ? "More generous" : "Stricter",
      last: mine.reduce((a, r) => (new Date(r.created_at) > a ? new Date(r.created_at) : a), new Date(0)) };
  }).sort((a, b) => a.name.localeCompare(b.name));
  return { groups, ranked, judges, valid, live, all: sorted, allAvg };
};

/* ---------- SVG radar ---------- */
QY.radar = (series, size = 320) => {
  const C = QY.DATA.criteria, n = C.length, cx = size / 2, cy = size / 2 + 6, R = size * 0.34;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + Math.cos(a) * R * (v / QY.MAX), cy + Math.sin(a) * R * (v / QY.MAX)]; };
  let s = `<svg viewBox="0 0 ${size} ${size + 12}" class="radar" role="img" aria-label="Radar chart of average scores by criterion">`;
  for (let k = 1; k <= 4; k++) s += `<polygon points="${C.map((_, i) => pt(i, k).join(",")).join(" ")}" fill="none" stroke="currentColor" stroke-opacity="${k === 4 ? .35 : .14}" />`;
  C.forEach((c, i) => { const [x, y] = pt(i, 4); s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="currentColor" stroke-opacity=".14"/>`;
    const [lx, ly] = pt(i, 4.75); s += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="700" fill="#2BB4CD">${c.n}</text>`; });
  for (const se of series) {
    if (se.values.some((v) => v === null)) continue;
    s += `<polygon points="${se.values.map((v, i) => pt(i, v).join(",")).join(" ")}" fill="${se.color}" fill-opacity=".18" stroke="${se.color}" stroke-width="2.5"/>`;
    se.values.forEach((v, i) => { const [x, y] = pt(i, v); s += `<circle cx="${x}" cy="${y}" r="3.5" fill="${se.color}"/>`; });
  }
  return s + "</svg>";
};
QY.COLORS = ["#2BB4CD", "#367BBF", "#F2A541"];
