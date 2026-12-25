/* Talist — saved progress: loading, migration, XP, streaks, spaced review. No DOM code here. */
(function () {
  var KEY = "talist-state-v2", OLD_KEY = "talist-state-v1";
  var STEPS = [1, 3, 7, 16, 35, 90]; // days until a remembered card returns
  var lessonIds = {}, questions = {}, caseIds = {};
  TALIST.lessons.forEach(function (l) {
    lessonIds[l.id] = l;
    l.quiz.forEach(function (q) { questions[q.id] = q; q.lesson = l.id; q.field = l.field; });
  });
  TALIST.cases.forEach(function (c) { caseIds[c.id] = c; });

  /* ---------- dates (always the user's local day) ---------- */
  function ymd(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function addDays(n, from) { var d = from ? new Date(from) : new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
  var isDay = function (s) { return typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s); };

  /* ---------- cleaning whatever we read ---------- */
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function int(v, max) { v = Math.floor(Number(v)); return isFinite(v) && v > 0 ? Math.min(v, max || 1e7) : 0; }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  function freshMemory() { var m = { day: "", dayRounds: 0, games: {} }; TALIST.memoryIds.forEach(function (id) { m.games[id] = { level: 1, best: 0, rounds: 0 }; }); return m; }
  function fresh() {
    return { v: 2, seen: TALIST.version, name: "", xp: 0, completed: {}, saved: [], reading: {}, q: {}, old: { n: 0, c: 0 }, cases: {}, cards: {},
      observe: { level: 1, best: 0, rounds: 0, day: "", dayRounds: 0 }, memory: freshMemory(), reviewed: 0, days: {}, streak: 0, best: 0, lastActive: null, lastOpen: "", log: [], ach: {} };
  }

  function clean(raw) {
    raw = obj(raw);
    var s = fresh(), k;
    if (raw.v !== 2) return fromV1(raw);
    s.seen = /^\d+\.\d+\.\d+$/.test(raw.seen) ? raw.seen : ""; // the version whose news you have seen
    s.name = typeof raw.name === "string" ? raw.name.slice(0, 24) : "";
    s.xp = int(raw.xp);
    for (k in obj(raw.completed)) if (has(lessonIds, k)) s.completed[k] = int(raw.completed[k], 1e14);
    s.saved = arr(raw.saved).filter(function (id, i, a) { return has(lessonIds, id) && a.indexOf(id) === i; });
    for (k in obj(raw.reading)) if (has(lessonIds, k)) s.reading[k] = int(raw.reading[k], 100);
    for (k in obj(raw.q)) if (has(questions, k)) { var q = obj(raw.q[k]); s.q[k] = { n: int(q.n), c: Math.min(int(q.c), int(q.n)), last: q.last === true, xp: q.xp === true }; }
    s.old = { n: int(obj(raw.old).n), c: Math.min(int(obj(raw.old).c), int(obj(raw.old).n)) };
    for (k in obj(raw.cases)) if (has(caseIds, k)) s.cases[k] = { best: int(obj(raw.cases[k]).best, caseIds[k].steps.length), t: int(obj(raw.cases[k]).t, 1e14) };
    for (k in obj(raw.cards)) { var c = obj(raw.cards[k]); if (cardExists(k) && isDay(c.due)) s.cards[k] = { box: int(c.box, STEPS.length), due: c.due }; }
    var o = obj(raw.observe);
    s.observe = { level: Math.max(1, int(o.level, 6)), best: int(o.best, 6), rounds: int(o.rounds), day: isDay(o.day) ? o.day : "", dayRounds: int(o.dayRounds) };
    var m = obj(raw.memory);
    s.memory.day = isDay(m.day) ? m.day : ""; s.memory.dayRounds = int(m.dayRounds);
    TALIST.memoryIds.forEach(function (id) { var g = obj(obj(m.games)[id]); s.memory.games[id] = { level: Math.max(1, int(g.level, 6)), best: int(g.best, 6), rounds: int(g.rounds) }; });
    s.reviewed = int(raw.reviewed);
    for (k in obj(raw.days)) if (isDay(k)) s.days[k] = int(raw.days[k], 1e5);
    s.streak = int(raw.streak, 1e5); s.best = Math.max(int(raw.best, 1e5), s.streak);
    s.lastActive = isDay(raw.lastActive) ? raw.lastActive : null;
    s.lastOpen = has(lessonIds, raw.lastOpen) ? raw.lastOpen : "";
    s.log = arr(raw.log).filter(function (e) { return e && ["lesson", "quiz", "case", "observe", "recall", "memory"].indexOf(e.k) >= 0 && int(e.t, 1e14); })
      .slice(-200).map(function (e) { return { t: int(e.t, 1e14), k: e.k, id: typeof e.id === "string" ? e.id.slice(0, 60) : "", xp: int(e.xp, 1e4), n: int(e.n, 1e4), of: int(e.of, 1e4) }; });
    for (k in obj(raw.ach)) if (achievements.some(function (a) { return a.id === k; })) s.ach[k] = int(raw.ach[k], 1e14);
    return s;
  }

  /* The first version of Talist kept a flat list of answers. Keep everything the person earned. */
  function fromV1(raw) {
    var s = fresh();
    arr(raw.completed).forEach(function (id) { if (has(lessonIds, id)) { s.completed[id] = 0; s.reading[id] = 100; } });
    s.saved = arr(raw.saved).filter(function (id, i, a) { return has(lessonIds, id) && a.indexOf(id) === i; });
    var ans = arr(raw.answers).filter(function (a) { return typeof a === "boolean"; });
    s.old = { n: ans.length, c: ans.filter(Boolean).length };
    // very old backups stored the question text instead of its id
    var texts = { "You believe a new study supports": "confirmation-bias-check", "Ice cream sales and swimming": "correlation-check", "You see a wet coat": "observation-check", "After a team wins": "hindsight-check", "Which statement best describes a sound": "deduction-check" };
    arr(raw.earnedQuestionXP).forEach(function (k) {
      if (typeof k !== "string") return;
      if (!has(questions, k)) for (var t in texts) if (k.indexOf(t) === 0) k = texts[t];
      if (has(questions, k)) { s.q[k] = { n: 1, c: 1, last: true, xp: true }; }
    });
    var earned = Object.keys(s.q).length; // these answers are already counted in s.q
    s.old.n = Math.max(0, s.old.n - earned); s.old.c = Math.max(0, s.old.c - earned);
    s.xp = int(raw.points); s.streak = int(raw.streak, 1e5); s.best = s.streak;
    s.lastActive = isDay(raw.lastActive) ? raw.lastActive : null; s.seen = "";
    return s;
  }

  /* ---------- storage ---------- */
  var state, storageOk = true;
  function load() {
    var raw = null;
    [KEY, OLD_KEY].forEach(function (k) { // the old key is left untouched as a safety copy
      try { raw = raw || JSON.parse(localStorage.getItem(k)); } catch (e) { /* unreadable or blocked storage */ }
    });
    state = raw ? clean(raw) : fresh();
    if (state.streak && state.lastActive !== ymd() && state.lastActive !== ymd(addDays(-1))) state.streak = 0;
    save();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); storageOk = true; } catch (e) { storageOk = false; }
  }

  /* ---------- levels ---------- */
  function floorOf(l) { return 50 * l * (l - 1); } // 0, 100, 300, 600, 1000 …
  function level(xp) {
    xp = xp === undefined ? state.xp : xp;
    var l = 1; while (xp >= floorOf(l + 1)) l++;
    return { n: l, name: TALIST.levels[Math.min(l, TALIST.levels.length) - 1], into: xp - floorOf(l), need: floorOf(l + 1) - floorOf(l) };
  }

  /* ---------- activity ---------- */
  function active(xp) {
    var today = ymd();
    if (state.lastActive !== today) {
      state.streak = state.lastActive === ymd(addDays(-1)) ? state.streak + 1 : 1;
      state.lastActive = today; state.best = Math.max(state.best, state.streak);
    }
    state.xp += xp; state.days[today] = (state.days[today] || 0) + xp;
  }
  function log(k, id, xp, n, of) { state.log.push({ t: Date.now(), k: k, id: id || "", xp: xp || 0, n: n || 0, of: of || 0 }); if (state.log.length > 200) state.log.shift(); }
  function doneToday(kinds) { var d = ymd(); return state.log.some(function (e) { return kinds.indexOf(e.k) >= 0 && ymd(new Date(e.t)) === d; }); }

  /* A question pays once: 10 XP if right the first time, 5 XP if learned on a later try. */
  function answer(id, ok) {
    var r = state.q[id] || (state.q[id] = { n: 0, c: 0, last: false, xp: false }), xp = 0;
    r.n++; if (ok) r.c++; r.last = ok;
    if (ok && !r.xp) { xp = r.n === 1 ? 10 : 5; r.xp = true; }
    active(xp); save(); return xp;
  }
  function completeLesson(id) {
    if (has(state.completed, id)) return 0;
    state.completed[id] = Date.now(); state.reading[id] = 100;
    active(20); log("lesson", id, 20); save(); return 20;
  }
  /* A case pays 10 XP for each step solved at the first try. Replays pay only for improvement. */
  function finishCase(id, right) {
    var old = has(state.cases, id) ? state.cases[id].best : 0, xp = Math.max(0, right - old) * 10;
    state.cases[id] = { best: Math.max(old, right), t: Date.now() };
    active(xp); log("case", id, xp, right, caseIds[id].steps.length); save(); return xp;
  }
  /* Observation pays for the first three rounds of the day, so it can't be farmed. */
  function finishObserve(lv, right, of) {
    var o = state.observe, today = ymd();
    if (o.day !== today) { o.day = today; o.dayRounds = 0; }
    var xp = o.dayRounds < 3 ? right * 3 : 0;
    o.dayRounds++; o.rounds++;
    if (right === of) { o.best = Math.max(o.best, lv); if (lv === o.level && lv < 6) o.level++; }
    active(xp); log("observe", String(lv), xp, right, of); save(); return xp;
  }

  /* Memory pays up to 12 XP a round, for the first three rounds of the day across all five exercises. */
  function finishMemory(id, lv, right, of) {
    var m = state.memory, g = m.games[id], today = ymd();
    if (m.day !== today) { m.day = today; m.dayRounds = 0; }
    var xp = m.dayRounds < 3 ? Math.round(12 * right / of) : 0;
    m.dayRounds++; g.rounds++;
    if (right === of) { g.best = Math.max(g.best, lv); if (lv === g.level && lv < 6) g.level++; }
    active(xp); log("memory", id, xp, right, of); save(); return xp;
  }

  /* ---------- spaced review ---------- */
  var notes = {}; TALIST.notes.forEach(function (n) { notes[n.id] = n; });
  function cardExists(id) {
    var p = id.split(":");
    return p[0] === "note" ? has(notes, p[1]) : p[0] === "term" && has(lessonIds, p[1]) && !!lessonIds[p[1]].terms[+p[2]];
  }
  function card(id) {
    var p = id.split(":");
    if (p[0] === "note") { var n = notes[p[1]]; return { id: id, topic: n.topic, q: n.q, a: n.a }; }
    var l = lessonIds[p[1]], t = l.terms[+p[2]];
    return { id: id, topic: l.title, q: TALIST.T("What does “{0}” mean?", t[0]), a: t[1], lesson: l.id };
  }
  function deck() {
    var ids = [];
    TALIST.lessons.forEach(function (l) { if (has(state.completed, l.id)) l.terms.forEach(function (_, i) { ids.push("term:" + l.id + ":" + i); }); });
    TALIST.notes.forEach(function (n) { ids.push("note:" + n.id); });
    return ids;
  }
  function due() { // cards to repeat, then up to 6 new ones a day
    var today = ymd(), all = deck();
    var repeat = all.filter(function (id) { return state.cards[id] && state.cards[id].due <= today; });
    var startedToday = Object.keys(state.cards).filter(function (id) { return state.cards[id].box <= 1 && state.cards[id].due === ymd(addDays(1)); }).length;
    var fresh = all.filter(function (id) { return !state.cards[id]; });
    // alternate lesson terms and field notes so that a session stays varied
    var terms = fresh.filter(function (i) { return i[0] === "t"; }), facts = fresh.filter(function (i) { return i[0] === "n"; }), mix = [];
    while (terms.length || facts.length) { if (terms.length) mix.push(terms.shift()); if (facts.length) mix.push(facts.shift()); }
    return { repeat: repeat, fresh: mix.slice(0, Math.max(0, 6 - startedToday)) };
  }
  function grade(id, knew) {
    var c = state.cards[id] || { box: 0, due: ymd() }, xp = knew ? 2 : 0;
    c.box = knew ? Math.min(c.box + 1, STEPS.length) : 0;
    c.due = ymd(addDays(knew ? STEPS[c.box - 1] : 1));
    state.cards[id] = c; state.reviewed++; active(xp); save(); return xp;
  }

  /* ---------- statistics ---------- */
  function accuracy() {
    var n = state.old.n, c = state.old.c;
    for (var k in state.q) { n += state.q[k].n; c += state.q[k].c; }
    return { n: n, c: c, pct: n ? Math.round(c / n * 100) : null };
  }
  function fieldProgress(f) {
    var ls = TALIST.lessons.filter(function (l) { return l.field === f; }), n = 0, c = 0;
    ls.forEach(function (l) { l.quiz.forEach(function (q) { var r = state.q[q.id]; if (r) { n += r.n; c += r.c; } }); });
    return { done: ls.filter(function (l) { return has(state.completed, l.id); }).length, of: ls.length, n: n, pct: n ? Math.round(c / n * 100) : null };
  }
  function nextLesson() { return TALIST.lessons.find(function (l) { return !has(state.completed, l.id); }) || null; }
  function resumeLesson() { // most recently opened and unfinished, otherwise next on the path
    var open = TALIST.lessons.filter(function (l) { return !has(state.completed, l.id) && state.reading[l.id] > 4; });
    var last = open.find(function (l) { return l.id === state.lastOpen; });
    return last || open[0] || nextLesson();
  }
  function stageDone(i) { return TALIST.lessons.every(function (l) { return l.stage !== i || has(state.completed, l.id); }); }

  /* ---------- achievements ---------- */
  var count = function (o) { return Object.keys(o).length; };
  var T = TALIST.T, achievements = [
    { id: "first", name: T("First clue"), what: T("Complete your first lesson"), ok: function (s) { return count(s.completed) >= 1; } },
    { id: "stage0", name: T("Eyes open"), what: T("Finish the Notice stage"), ok: function () { return stageDone(0); } },
    { id: "stage1", name: T("Self-sceptic"), what: T("Finish the Doubt yourself stage"), ok: function () { return stageDone(1); } },
    { id: "stage2", name: T("People reader"), what: T("Finish the Read people stage"), ok: function () { return stageDone(2); } },
    { id: "stage3", name: T("Reasoner"), what: T("Finish the Reason stage"), ok: function () { return stageDone(3); } },
    { id: "case1", name: T("Case closed"), what: T("Solve a case without a mistake"), ok: function (s) { return Object.keys(s.cases).some(function (k) { return s.cases[k].best === caseIds[k].steps.length; }); } },
    { id: "cases", name: T("Cold cases, warm brain"), what: T("Solve every case without a mistake"), ok: function (s) { return TALIST.cases.every(function (c) { return s.cases[c.id] && s.cases[c.id].best === c.steps.length; }); } },
    { id: "observe", name: T("Nothing escapes you"), what: T("Perfect round at observation level 4"), ok: function (s) { return s.observe.best >= 4; } },
    { id: "faces", name: T("Good with names"), what: T("Perfect round of Names and faces at level 4"), ok: function (s) { return s.memory.games.faces.best >= 4; } },
    { id: "memory", name: T("Five kinds of memory"), what: T("Perfect round at level 3 in every memory exercise"), ok: function (s) { return TALIST.memoryIds.every(function (id) { return s.memory.games[id].best >= 3; }); } },
    { id: "recall", name: T("Long memory"), what: T("Review 100 cards"), ok: function (s) { return s.reviewed >= 100; } },
    { id: "week", name: T("Seven days"), what: T("Learn seven days in a row"), ok: function (s) { return s.best >= 7; } }
  ];
  function newAchievements() {
    var got = achievements.filter(function (a) { return !has(state.ach, a.id) && a.ok(state); });
    got.forEach(function (a) { state.ach[a.id] = Date.now(); });
    if (got.length) save();
    return got;
  }

  /* ---------- backup ---------- */
  function exportText() { return JSON.stringify(Object.assign({ app: "Talist", exportedAt: new Date().toISOString() }, state), null, 2); }
  function readBackup(text) {
    var raw = JSON.parse(text);
    var v1 = raw && Array.isArray(raw.completed) && Array.isArray(raw.answers), v2 = raw && raw.v === 2 && raw.completed && !Array.isArray(raw.completed);
    if (!raw || raw.app !== "Talist" || !(v1 || v2)) throw new Error("Not a Talist backup");
    return clean(raw);
  }

  TALIST.store = {
    get s() { return state; }, get storageOk() { return storageOk; },
    load: load, save: save, clean: clean, replace: function (s) { s.seen = state.seen; state = s; save(); }, reset: function () { state = fresh(); save(); },
    level: level, floorOf: floorOf, answer: answer, completeLesson: completeLesson, finishCase: finishCase, finishObserve: finishObserve, finishMemory: finishMemory,
    due: due, card: card, grade: grade, deck: deck, log: log, doneToday: doneToday, accuracy: accuracy, fieldProgress: fieldProgress,
    nextLesson: nextLesson, resumeLesson: resumeLesson, achievements: achievements, newAchievements: newAchievements,
    exportText: exportText, readBackup: readBackup, ymd: ymd, addDays: addDays, lesson: function (id) { return has(lessonIds, id) ? lessonIds[id] : null; },
    caseById: function (id) { return has(caseIds, id) ? caseIds[id] : null; }, questions: questions, isDone: function (id) { return has(state.completed, id); }
  };
})();
