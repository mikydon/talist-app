/* Talist — screens and interaction. Every screen is a function that returns HTML for a #/route. */
(function () {
  var S = TALIST.store, A = TALIST.art, U = TALIST.update, PIC = TALIST.pictures, T = TALIST.T, icon = A.icon;
  var view = document.getElementById("view"), nav = document.getElementById("nav"), toasts = document.getElementById("toasts"), ask = document.getElementById("ask");
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var md = function (s) { return esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>"); };
  var paras = function (s) { return s.split("\n\n").map(function (p) { return "<p>" + md(p).replace(/\n/g, "<br>") + "</p>"; }).join(""); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var field = function (id) { return TALIST.fields.find(function (f) { return f.id === id; }); };
  var fold = function (s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u00a0/g, " "); }; // search without accents
  var ui = { filter: "all", search: "", scroll: {} }; // remembered while the app is open
  var run = null;     // the exercise in progress
  var timer = null;

  /* ---------- small pieces ---------- */
  function bar(value, max, label) { var p = max ? Math.min(100, value / max * 100) : 0; return '<div class="bar" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="' + max + '" aria-valuenow="' + value + '"><span style="width:' + p + '%"></span></div>'; }
  function top(title, back, extra) { return '<header class="top"><a class="round" href="#/' + back + '" aria-label="' + T("Back") + '">' + icon("back") + "</a><span>" + esc(title) + "</span>" + (extra || '<i class="round-gap"></i>') + "</header>"; }
  function toast(html) { var t = document.createElement("div"); t.className = "toast"; t.innerHTML = html; toasts.appendChild(t); setTimeout(function () { t.classList.add("out"); setTimeout(function () { t.remove(); }, 300); }, 2600); }
  function teaser(c) { return c.scene[0].split(/[.?!] /)[0].replace(/:? [“„][^”“]*$/, "").replace(/[.:]$/, ""); } // the first sentence, without a quotation that it only opens
  function reward(xp, before) { // before = level number before the reward
    if (xp) toast("<b>+" + xp + " XP</b>");
    var now = S.level(); if (now.n > before) toast(icon("star") + "<span>" + T("Level {0}", now.n) + ": <b>" + esc(now.name) + "</b></span>");
    S.newAchievements().forEach(function (a) { toast(icon("star") + "<span>" + T("Achievement") + ": <b>" + esc(a.name) + "</b></span>"); });
    if (!S.storageOk) toast(T("Your browser is blocking storage, so progress won't be kept."));
  }
  function confirmBox(title, text, yes, act) {
    ask.innerHTML = '<h2 id="ask-title">' + esc(title) + "</h2><p>" + esc(text) + '</p><div class="row"><button class="btn quiet" data-do="close">' + T("Cancel") + '</button><button class="btn" data-do="yes">' + esc(yes) + "</button></div>";
    ask.onclick = function (e) { var b = e.target.closest("[data-do]"); if (!b) return; ask.close(); if (b.dataset.do === "yes") act(); };
    ask.showModal();
  }
  function when(t) {
    if (!t) return ""; var d = S.ymd(new Date(t));
    if (d === S.ymd()) return T("today"); if (d === S.ymd(S.addDays(-1))) return T("yesterday");
    return T.date(new Date(t), { day: "numeric", month: "short" });
  }

  /* ---------- home ---------- */
  function home() {
    var s = S.s, lv = S.level(), hour = new Date().getHours(), done = Object.keys(s.completed).length, all = TALIST.lessons.length;
    var hello = T(hour < 5 ? "Good evening" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening") + (s.name ? ", " + s.name : "");
    var cur = S.resumeLesson(), pct = cur ? s.reading[cur.id] || 0 : 0, d = S.due(), cards = d.repeat.length + d.fresh.length;
    var week = []; for (var i = 6; i >= 0; i--) { var day = S.addDays(-i), k = S.ymd(day); week.push('<i class="' + (k in s.days ? "on" : "") + '"><b>' + T("SMTWTFS")[day.getDay()] + "</b></i>"); }
    var openCase = TALIST.cases.find(function (c) { return !s.cases[c.id]; });
    var today = [
      { done: S.doneToday(["lesson"]), href: cur ? "lesson/" + cur.id : "explore", ic: "book", t: T("Finish a lesson"), d: cur ? cur.title : T("All read. Revisit any of them") },
      { done: S.doneToday(["recall"]), href: "recall", ic: "cards", t: T("Recall"), d: cards ? T("{0} waiting", T.n(cards, "card")) : T("Nothing due until tomorrow") },
      { done: S.doneToday(["observe", "case", "quiz", "memory"]), href: openCase ? "case/" + openCase.id : "observe", ic: "lens", t: T("Train your eye"), d: openCase ? T("Case: {0}", openCase.title) : T("A round of observation") }
    ];
    return '<div class="page home"><div id="notice">' + notice() + '</div><header class="hello"><div><h1>' + esc(hello) + "</h1><p>" + T(done ? "What will you notice today?" : "Start by learning to notice.") + '</p></div>' + gear() + '</header>' +
      '<div class="cols"><div>' +
      '<a class="journey" href="#/progress" aria-label="' + T("Level {0}", lv.n) + ", " + esc(lv.name) + ". " + T("Open progress") + '">' + A.map(false) +
        '<div class="journey-info"><div><span>' + T("Level {0}", lv.n) + "</span><h2>" + esc(lv.name) + '</h2></div><strong>' + done + "<small> " + T("of {0} lessons", all) + "</small></strong></div>" +
        bar(lv.into, lv.need, T("XP to next level")) + '<p class="between"><span>' + T.num(s.xp) + " XP</span><span>" + T("{0} to level {1}", lv.need - lv.into, lv.n + 1) + "</span></p></a>" +
      (cur ? '<section class="span"><h2 class="sec">' + T(pct > 4 ? "Continue" : done ? "Next on your path" : "Start here") + '</h2><a class="continue" href="#/lesson/' + cur.id + '"><span class="emblem">' + A.lessonIcon(cur) + '</span><div><small>' + esc(field(cur.field).name) + ", " + cur.min + " min</small><h3>" + esc(cur.title) + "</h3><p>" + esc(cur.summary) + "</p></div><span class=\"go\">" + icon("next") + "</span>" + (pct > 4 ? bar(pct, 100, T("Read")) : "") + "</a></section>" : "") +
      '</div><div><div class="pair"><div class="stat"><span>' + icon("flame") + T("Streak") + "</span><strong>" + s.streak + "<small> " + T.n(s.streak, "day").replace(/^\d+\s/, "") + '</small></strong><div class="week" aria-hidden="true">' + week.join("") + '</div></div><div class="stat"><span>' + icon("practice") + T("Accuracy") + "</span>" + (function (a) { return a.n ? "<strong>" + a.pct + "<small> %</small></strong><p>" + T("{0} of {1} answers right", a.c, a.n) + "</p>" : "<strong>–</strong><p>" + T("Answer a question to see it") + "</p>"; })(S.accuracy()) + "</div></div>" +
      '<section><h2 class="sec">' + T("Today") + '</h2><div class="list">' + today.map(function (t) { return '<a class="item' + (t.done ? " done" : "") + '" href="#/' + t.href + '"><span class="ic">' + icon(t.done ? "check" : t.ic) + "</span><span><b>" + t.t + "</b><small>" + esc(t.done ? T("Done for today") : t.d) + "</small></span>" + icon("next") + "</a>"; }).join("") + "</div></section>" +
      '<section><h2 class="sec">' + T("Recent activity") + '</h2>' + history(4) + "</section></div></div></div>";
  }
  function notice() { // a new version is waiting, or has just been installed
    if (U.state === "ready" && !ui.later) return '<section class="notice" role="status"><div><h2>' + T("Talist {0} is ready", esc(U.next)) + "</h2><p>" + T("Your progress stays. If you wait, it starts by itself the next time you open Talist.") + '</p></div><div class="row"><button class="btn" data-act="update">' + T("Update now") + '</button><button class="btn quiet" data-act="later">' + T("Later") + '</button></div></section>';
    if (S.s.seen !== TALIST.version) return '<section class="notice"><div><h2>' + T("Updated to {0}", TALIST.version) + "</h2><p>" + esc(TALIST.news[0].title) + '.</p></div><div class="row"><a class="btn" href="#/news">' + T("See what\'s new") + '</a><button class="btn quiet" data-act="seen">' + T("Close") + '</button></div></section>';
    return "";
  }
  function about() {
    var line = { checking: T("Looking for a new version…"), loading: T("Downloading a new version…"), latest: T("You have the newest version."), ready: T("Version {0} is downloaded and ready.", esc(U.next)), offline: T("Couldn't check. Are you online?"), failed: T("The update couldn't be downloaded. Talist will try again later.") }[U.state] || "";
    return '<p role="status"><b>Talist ' + TALIST.version + "</b>" + (line ? "<br>" + line : "") + '</p><div class="row">' + (U.state === "ready" ? '<button class="btn" data-act="update">' + T("Update now") + '</button>' : U.on ? '<button class="btn quiet" data-act="check-update"' + (U.state === "checking" || U.state === "loading" ? " disabled" : "") + ">" + T("Check for updates") + "</button>" : "") + '<a class="btn quiet" href="#/news">' + T("What\'s new") + '</a></div>';
  }
  function news() {
    S.s.seen = TALIST.version; S.save();
    return top(T("What's new"), here === "" ? "" : "settings") + '<div class="page narrow">' + TALIST.news.map(function (n, i) {
      return '<section class="version"><p class="meta">' + T("Version {0}", n.v) + ", " + T.date(new Date(n.day + "T12:00"), { day: "numeric", month: "long", year: "numeric" }) + "</p><h" + (i ? 2 : 1) + ">" + esc(n.title) + "</h" + (i ? 2 : 1) + "><dl>" + n.items.map(function (x) { return "<div><dt>" + icon(x[2]) + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl></section>";
    }).join("") + "</div>";
  }
  function quizName(f) { return f ? T("{0} quiz", f.name) : T("Mixed quiz"); }
  function history(n) {
    var log = S.s.log.slice(-n).reverse();
    if (!log.length) return '<p class="empty">' + T("Lessons, cases and rounds you finish will appear here.") + "</p>";
    return '<ul class="list log">' + log.map(function (e) {
      var l = S.lesson(e.id), c = S.caseById(e.id), f = field(e.id);
      var x = { lesson: ["book", l ? l.title : T("Lesson"), T("Lesson completed")], case: ["folder", c ? c.title : T("Case"), T("{0} of {1} steps right", e.n, e.of)], quiz: ["quiz", quizName(f), T("{0} of {1} right", e.n, e.of)], observe: ["eye", T("Observation, level {0}", e.id), T("{0} of {1} right", e.n, e.of)], recall: ["cards", T("Recall"), T("{0} of {1} remembered", e.n, e.of)], memory: ["mind", M.name(e.id), T("{0} of {1} right", e.n, e.of)] }[e.k];
      return '<li class="item"><span class="ic">' + icon(x[0]) + "</span><span><b>" + esc(x[1]) + "</b><small>" + esc(x[2]) + ", " + when(e.t) + "</small></span>" + (e.xp ? "<em>+" + e.xp + " XP</em>" : "") + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- explore ---------- */
  function explore() {
    var chips = [["all", T("All")]].concat(TALIST.fields.map(function (f) { return [f.id, f.name]; }), [["saved", T("Saved")]]);
    return '<div class="page"><header class="head"><h1>' + T("Explore") + "</h1><p>" + T("One path in four stages. Follow it, or go wherever you are curious.") + "</p></header>" +
      '<label class="search">' + icon("lens") + '<input id="search" type="search" placeholder="' + T("Search lessons and terms") + '" aria-label="' + T("Search lessons and terms") + '" value="' + esc(ui.search) + '"></label>' +
      '<div class="chips" role="group" aria-label="' + T("Filter") + '">' + chips.map(function (c) { return '<button class="chip" data-act="filter" data-v="' + c[0] + '" aria-pressed="' + (ui.filter === c[0]) + '">' + c[1] + "</button>"; }).join("") + '</div><div id="lessons">' + lessonList() + "</div></div>";
  }
  function lessonList() {
    var q = fold(ui.search.trim()), next = S.nextLesson(), any = false;
    var html = TALIST.stages.map(function (st, i) {
      var inStage = TALIST.lessons.filter(function (l) { return l.stage === i; });
      var ls = inStage.filter(function (l) {
        if (ui.filter === "saved" ? S.s.saved.indexOf(l.id) < 0 : ui.filter !== "all" && l.field !== ui.filter) return false;
        return !q || [l.title, l.summary, field(l.field).name].concat(l.terms.map(function (t) { return t[0]; })).map(fold).join(" ").indexOf(q) >= 0;
      });
      if (!ls.length) return ""; any = true;
      var done = inStage.filter(function (l) { return S.isDone(l.id); }).length;
      return '<section class="stage"><header><h2>' + esc(st.name) + "</h2><span>" + T("{0} of {1}", done, inStage.length) + "</span><p>" + esc(st.blurb) + '</p></header><div class="lessons">' + ls.map(function (l) {
        var isDone = S.isDone(l.id), p = S.s.reading[l.id] || 0;
        return '<a class="lesson ' + (isDone ? "done" : l === next ? "next" : "") + '" href="#/lesson/' + l.id + '"><span class="node">' + A.lessonIcon(l) + (isDone ? "<i>" + icon("check") + "</i>" : "") + "</span><span><h3>" + esc(l.title) + "</h3><p>" + esc(l.summary) + "</p><small>" + esc(field(l.field).name) + ", " + l.min + " min" + (isDone ? ", " + T("completed") : p > 4 ? ", " + T("{0}% read", p) : l === next ? ", " + T("next on your path") : "") + "</small></span></a>";
      }).join("") + "</div></section>";
    }).join("");
    return any ? html : '<p class="empty">' + (ui.filter === "saved" && !q ? T("Nothing saved yet. Use the bookmark at the top of a lesson to keep it here.") : T("No lesson matches. Try a shorter word or another field.")) + "</p>";
  }

  /* ---------- lesson ---------- */
  function lesson(id) {
    var l = S.lesson(id); if (!l) return notFound();
    var i = TALIST.lessons.indexOf(l), saved = S.s.saved.indexOf(id) >= 0;
    S.s.lastOpen = id; S.save();
    run = { kind: "check", id: id, queue: l.quiz.map(prepare), total: l.quiz.length, i: 0, started: false };
    return '<div class="reading" aria-hidden="true"><span id="read-bar"></span></div>' + top(field(l.field).name, "explore", '<button class="round" data-act="save" data-v="' + id + '" aria-pressed="' + saved + '" aria-label="' + T("Save lesson") + '">' + icon("save") + "</button>") +
      '<div class="split"><nav class="path" aria-label="' + T("All lessons") + '">' + pathList(id) + "</nav>" +
      '<article class="article"><header><span class="emblem">' + A.lessonIcon(l) + '</span><p class="meta">' + esc(TALIST.stages[l.stage].name) + ", " + T("lesson {0} of {1}", i + 1, TALIST.lessons.length) + ", " + l.min + " min</p><h1>" + esc(l.title) + '</h1><p class="lead">' + md(l.lead) + "</p></header>" +
      l.body.map(function (b, k) { return "<section><h2>" + esc(b[0]) + "</h2>" + paras(b[1]) + (k === 1 ? PIC.figure(id) : "") + "</section>"; }).join("") +
      '<section class="paper"><h2>' + T("In real life") + "</h2>" + paras(l.example) + "</section>" +
      '<section><h2>' + T("Put it to use") + '</h2><ol class="apply">' + l.apply.map(function (a) { return "<li><span>" + md(a) + "</span></li>"; }).join("") + "</ol></section>" +
      '<section><h2>' + T("Key terms") + '</h2><dl>' + l.terms.map(function (t) { return "<div><dt>" + esc(t[0]) + "</dt><dd>" + md(t[1]) + "</dd></div>"; }).join("") + "</dl></section>" +
      "<section><h2>" + T("Know the limits") + "</h2>" + paras(l.limits) + "</section>" +
      '<section class="check" id="check" aria-live="polite">' + check() + "</section>" +
      '<section class="refs"><h2>' + T("Sources") + '</h2><ul>' + l.refs.map(function (r) { return "<li>" + (r[1] ? '<a href="' + esc(r[1]) + '" target="_blank" rel="noopener">' + esc(r[0]) + "</a>" : esc(r[0])) + "</li>"; }).join("") + "</ul></section></article></div>";
  }
  function pathList(id) { // shown beside the lesson where there is room for it
    var next = S.nextLesson();
    return TALIST.stages.map(function (st, i) {
      return "<h2>" + esc(st.name) + "</h2><ol>" + TALIST.lessons.filter(function (l) { return l.stage === i; }).map(function (l) {
        var done = S.isDone(l.id);
        return '<li><a class="' + (done ? "done" : l === next ? "next" : "") + '" href="#/lesson/' + l.id + '"' + (l.id === id ? ' aria-current="page"' : "") + "><i>" + (done ? icon("check") : "") + "</i><span>" + esc(l.title) + "</span></a></li>";
      }).join("") + "</ol>";
    }).join("");
  }
  function check() {
    var r = run, l = S.lesson(r.id), done = S.isDone(r.id), n = TALIST.lessons[TALIST.lessons.indexOf(l) + 1];
    if (r.finished) return "<h2>" + T(r.first ? "Lesson completed" : "Good, still there") + "</h2><p>" + T(r.first ? "Its key terms have joined your Recall cards. They will come back just before you would forget them." : "You answered all three correctly.") + '</p><div class="row">' + (n ? '<a class="btn" href="#/lesson/' + n.id + '">' + T("Next: {0}", esc(n.title)) + "</a>" : '<a class="btn" href="#/cases">' + T("Open a case file") + "</a>") + '<a class="btn quiet" href="#/explore">' + T("All lessons") + "</a></div>";
    if (!r.started) return "<h2>" + T("Knowledge check") + "</h2><p>" + T(done ? "You have completed this lesson. Take the three questions again whenever you like." : "Answer three questions to complete the lesson. If you miss one, it comes back.") + '</p><button class="btn" data-act="check-start">' + T(done ? "Try again" : "Start the check") + "</button>";
    return "<h2>" + T("Knowledge check") + "</h2>" + question(r.queue[r.i], T("{0} left", T.n(r.queue.length - r.i, "question")), "check-next");
  }

  /* ---------- questions (shared) ---------- */
  function prepare(q) { return { q: q, order: shuffle(q.a.map(function (_, i) { return i; })), pick: null }; } // the right answer is always number 0
  function question(it, meta, next, label) {
    var q = it.q, answered = it.pick !== null;
    return '<div class="q"><p class="meta">' + esc(meta) + "</p><h3>" + md(q.q) + '</h3><div class="answers">' + it.order.map(function (o) {
      var c = !answered ? "" : o === 0 ? " right" : o === it.pick ? " wrong" : " dim";
      return '<button class="answer' + c + '" data-act="answer" data-v="' + o + '"' + (answered ? " disabled" : "") + "><span>" + md(q.a[o]) + "</span>" + (c === " right" ? icon("check") : c === " wrong" ? icon("cross") : "") + "</button>";
    }).join("") + "</div>" + (answered ? '<div class="why ' + (it.pick === 0 ? "ok" : "no") + '"><b>' + T(it.pick === 0 ? "Correct." : "Not quite.") + "</b> " + md(q.why) + '</div><button class="btn" data-act="' + next + '" id="go-on">' + (label || T("Continue")) + "</button>" : "") + "</div>";
  }

  /* ---------- practice ---------- */
  function practice() {
    var d = S.due(), n = d.repeat.length + d.fresh.length, solved = Object.keys(S.s.cases).length, o = S.s.observe;
    var c = TALIST.cases.find(function (x) { return !S.s.cases[x.id]; }) || TALIST.cases[0], first = n && S.card(d.repeat.concat(d.fresh)[0]); // previews for large screens
    return '<div class="page"><header class="head"><h1>' + T("Practice") + "</h1><p>" + T("Knowing about a skill is not the skill. This is the training room.") + '</p></header><div class="modes">' +
      '<a class="mode m-observe" href="#/observe"><div class="mini-tray" aria-hidden="true">' + [["key", "yellow"], ["cup", "red"], ["glasses", "white"], ["watch", "blue"], ["pen", "green"], ["die", "white"]].map(function (t) { return A.thing(t[0], t[1]); }).join("") + "</div><h2>" + T("Observe") + "</h2><p>" + T("Study a tray for a few seconds, then say what was on it.") + "</p><small>" + T("Level {0} of 6", o.level) + "</small></a>" +
      '<a class="mode m-memory" href="#/memory"><div class="faces" aria-hidden="true">' + A.sample.map(A.portrait).join("") + "</div><h2>" + T("Memory") + "</h2><p>" + T("Names, routes, numbers, changes and a witness statement.") + "</p><small>" + T("Five exercises") + "</small></a>" +
      '<a class="mode m-cases" href="#/cases"><div class="peek"><b>' + esc(c.title) + "</b>" + esc(teaser(c)) + ".</div><h2>" + T("Case files") + "</h2><p>" + T("Small scenes. Separate what you see from what you assume, then conclude.") + "</p><small>" + T("{0} of {1} opened", solved, TALIST.cases.length) + "</small></a>" +
      '<a class="mode m-recall" href="#/recall">' + (first ? '<div class="peek">' + md(first.q) + "</div>" : "") + "<h2>" + T("Recall") + "</h2><p>" + T("Field notes and key terms, repeated at growing intervals.") + "</p><small>" + (n ? T("{0} waiting", T.n(n, "card")) : T("Done until tomorrow")) + "</small></a>" +
      '<section class="mode m-quiz"><h2>' + T("Quiz") + "</h2><p>" + T("Eight questions. The ones you missed come first.") + '</p><div class="chips"><a class="chip" href="#/quiz/all">' + T("Mixed") + "</a>" + TALIST.fields.map(function (f) { return '<a class="chip" href="#/quiz/' + f.id + '">' + esc(f.name) + "</a>"; }).join("") + "</div></section></div></div>";
  }

  /* quiz */
  function quiz(f) {
    if (f !== "all" && !field(f)) return notFound();
    var pool = shuffle(Object.keys(S.questions).map(function (k) { return S.questions[k]; }).filter(function (q) { return f === "all" || q.field === f; }));
    var rank = function (q) { var r = S.s.q[q.id]; return r ? r.last ? 3 : 0 : S.isDone(q.lesson) ? 1 : 2; }; // missed, then studied but new, then new, then known
    pool.sort(function (a, b) { return rank(a) - rank(b); });
    run = { kind: "quiz", field: f, items: shuffle(pool.slice(0, 8)).map(prepare), i: 0, right: 0, xp: 0 };
    return top(quizName(field(f)), "practice") + '<div class="page narrow" id="stage">' + quizBody() + "</div>";
  }
  function quizBody() {
    var r = run, it = r.items[r.i];
    if (it) return bar(r.i + (it.pick !== null ? 1 : 0), r.items.length, T("Quiz progress")) + question(it, T("Question {0} of {1}", r.i + 1, r.items.length), "quiz-next", T(r.i + 1 === r.items.length ? "See result" : "Next question"));
    var missed = r.items.filter(function (x) { return x.pick !== 0; });
    return result(r.right, r.items.length, T(r.right === r.items.length ? "Every one right." : missed.length < 4 ? "Solid. Look at what slipped." : "Good. Now you know what to read."), r.xp) +
      (missed.length ? '<h2 class="sec">' + T("Worth another look") + '</h2><div class="list">' + missed.map(function (x) { return x.q.lesson; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).map(function (id) { var l = S.lesson(id); return '<a class="item" href="#/lesson/' + id + '"><span class="ic">' + icon("book") + "</span><span><b>" + esc(l.title) + "</b><small>" + esc(l.summary) + "</small></span>" + icon("next") + "</a>"; }).join("") + "</div>" : "") +
      '<div class="row"><button class="btn" data-act="again">' + T("Another quiz") + '</button><a class="btn quiet" href="#/practice">' + T("Practice") + "</a></div>";
  }
  function result(right, of, line, xp) { return '<div class="result"><strong>' + right + "<small> " + T("of {0}", of) + "</small></strong><h1>" + esc(line) + "</h1><p>" + (xp ? "+" + xp + " XP" : T("No new XP this time. Repeating still strengthens the memory.")) + "</p></div>"; }

  /* cases */
  function cases() {
    return top(T("Case files"), "practice") + '<div class="page"><header class="head"><h1>' + T("Case files") + "</h1><p>" + T("Invented scenes with real reasoning. Take your time; there is no clock.") + '</p></header><div class="files">' + TALIST.cases.map(function (c) {
      var r = S.s.cases[c.id];
      return '<a class="file" href="#/case/' + c.id + '"><small>' + esc(field(c.field).name) + ", " + T(["", "easy", "medium", "hard"][c.level]) + "</small><h2>" + esc(c.title) + "</h2>" + PIC.scene(c.id, true) + "<p>" + esc(teaser(c)) + '.</p><span class="' + (r ? "stamp" : "") + '">' + (r ? T("{0} of {1} right", r.best, c.steps.length) : T("Open the file")) + "</span></a>";
    }).join("") + "</div></div>";
  }
  function caseFile(id) {
    var c = S.caseById(id); if (!c) return notFound();
    run = { kind: "case", id: id, i: 0, right: 0, steps: c.steps.map(function (s) { return s.type === "pick" ? prepare(s) : { sort: s, order: shuffle(s.items.map(function (_, i) { return i; })), said: {}, checked: false }; }) };
    return top(T("Case file"), "cases") + '<div class="page narrow case"><section class="paper scene"><div class="view-of">' + PIC.scene(id) + TALIST.space.button(id) + "</div><h1>" + esc(c.title) + "</h1>" + c.scene.map(paras).join("") + '</section><div id="stage">' + caseBody() + "</div></div>";
  }
  function caseBody() {
    var r = run, st = r.steps[r.i], meta = T("Step {0} of {1}", r.i + 1, r.steps.length), last = T(r.i + 1 === r.steps.length ? "Close the case" : "Next step");
    if (!st) {
      var c = S.caseById(r.id), n = TALIST.cases[(TALIST.cases.indexOf(c) + 1) % TALIST.cases.length];
      return result(r.right, r.steps.length, T(r.right === r.steps.length ? "Clean reasoning." : "Case closed, with lessons."), r.xp) + '<div class="row"><a class="btn" href="#/case/' + n.id + '">' + T("Next: {0}", esc(n.title)) + '</a><button class="btn quiet" data-act="again">' + T("Work it again") + "</button></div>";
    }
    if (!st.sort) return question(st, meta, "case-next", last);
    var ready = Object.keys(st.said).length === st.sort.items.length;
    return '<div class="q"><p class="meta">' + meta + "</p><h3>" + esc(st.sort.q) + '</h3><div class="sort">' + st.order.map(function (k) {
      var it = st.sort.items[k], said = st.said[k], cls = st.checked ? said === it[1] ? " right" : " wrong" : "";
      return '<div class="claim' + cls + '"><p>' + esc(it[0]) + '</p><div role="group" aria-label="' + esc(it[0]) + '">' + [["o", T("Observed")], ["i", T("Inferred")]].map(function (b) { return '<button data-act="sort" data-k="' + k + '" data-v="' + b[0] + '" aria-pressed="' + (said === b[0]) + '"' + (st.checked ? " disabled" : "") + (st.checked && it[1] === b[0] ? ' class="truth"' : "") + ">" + b[1] + "</button>"; }).join("") + "</div></div>";
    }).join("") + "</div>" + (st.checked ? '<div class="why ' + (st.ok ? "ok" : "no") + '"><b>' + T(st.ok ? "Correct." : "Not quite.") + "</b> " + md(st.sort.why) + '</div><button class="btn" data-act="case-next" id="go-on">' + last + "</button>" : '<button class="btn" data-act="sort-check"' + (ready ? "" : " disabled") + ">" + T("Check") + "</button>") + "</div>";
  }

  /* observe */
  var OBS = [null, { n: 4, s: 20, cols: 3, cells: 6 }, { n: 5, s: 18, cols: 3, cells: 6 }, { n: 6, s: 18, cols: 3, cells: 9 }, { n: 7, s: 16, cols: 3, cells: 9 }, { n: 9, s: 16, cols: 3, cells: 9 }, { n: 10, s: 14, cols: 3, cells: 12 }];
  function observe() {
    var o = S.s.observe; run = { kind: "observe", level: Math.min(o.level, 6), phase: "intro" };
    return top(T("Observe"), "practice") + '<div class="page narrow" id="stage">' + observeBody() + "</div>";
  }
  function levels(now, open, act) { return '<div class="levels" role="group" aria-label="' + T("Level") + '">' + [1, 2, 3, 4, 5, 6].map(function (n) { var no = n > open; return '<button data-act="' + act + '" data-v="' + n + '" aria-pressed="' + (n === now) + '"' + (no ? ' disabled aria-label="' + T("Level {0}, locked", n) + '"' : ' aria-label="' + T("Level {0}", n) + '"') + ">" + (no ? icon("lock") : n) + "</button>"; }).join("") + "</div>"; }
  function observeBody() {
    var r = run, cfg = OBS[r.level], o = S.s.observe;
    if (r.phase === "intro") return '<header class="head"><h1>' + T("What was on the tray?") + "</h1><p>" + T("You get {0} and {1}. Note shape, colour and place. Then the tray is covered and you answer four questions.", T.n(cfg.s, "second"), T.n(cfg.n, "object")) + "</p></header>" + levels(r.level, o.level, "obs-level") + '<p class="hint">' + T("Answer all four correctly to unlock the next level. The first three rounds each day earn XP.") + '</p><button class="btn wide" data-act="obs-start">' + T("Show the tray") + '</button><div class="tip"><h2>' + T("A tip that works") + "</h2><p>" + T("Don't stare at the whole. Go row by row and say each object to yourself: “red key, blue cup”. Words hold a scene together.") + "</p></div>";
    if (r.phase === "look") return '<div class="look"><div class="timer"><span id="left">' + cfg.s + '</span><div class="bar"><span id="left-bar" style="width:100%"></span></div></div><div class="tray" style="--cols:' + cfg.cols + ";--rows:" + cfg.cells / cfg.cols + '" role="img" aria-label="' + esc(r.cells.map(function (c, i) { return c ? T("objectAt", c, place(i, r)) : ""; }).filter(Boolean).join(", ")) + '">' + r.cells.map(function (c) { return "<div>" + (c ? A.thing(c.name, c.colour) : "") + "</div>"; }).join("") + '</div><button class="btn wide" data-act="obs-cover">' + T("I'm ready, cover it") + "</button></div>";
    var it = r.items[r.i];
    if (it) return bar(r.i + (it.pick !== null ? 1 : 0), r.items.length, T("Round progress")) + question(it, T("Question {0} of {1}", r.i + 1, r.items.length), "obs-next", T(r.i + 1 === r.items.length ? "Uncover the tray" : "Next question"));
    return result(r.right, r.items.length, r.up ? T("Perfect. Level {0} is open.", S.s.observe.level) : T(r.right === r.items.length ? "Nothing escaped you." : "Here is the tray again. What slipped?"), r.xp) + '<div class="tray small" style="--cols:' + cfg.cols + '">' + r.cells.map(function (c) { return "<div>" + (c ? A.thing(c.name, c.colour) + "<small>" + T("object", c) + "</small>" : "") + "</div>"; }).join("") + '</div><div class="row"><button class="btn" data-act="obs-again">' + T("Another round") + '</button><a class="btn quiet" href="#/practice">' + T("Practice") + "</a></div>";
  }
  function place(i, r) { var cols = OBS[r.level].cols; return [r.cells.length / cols, Math.floor(i / cols), i % cols]; } // [rows, row, column]
  function setTray() {
    var r = run, cfg = OBS[r.level], names = shuffle(A.things), used = names.slice(0, cfg.n), absent = names.slice(cfg.n);
    var objs = used.map(function (n) { return { name: n, colour: A.colours[Math.floor(Math.random() * A.colours.length)] }; });
    var cells = []; for (var i = 0; i < cfg.cells; i++) cells.push(objs[i] || null); cells = r.cells = shuffle(cells);
    var idx = shuffle(cells.map(function (c, i) { return c ? i : -1; }).filter(function (i) { return i >= 0; }));
    var others = function (list, not, n) { return shuffle(list.filter(function (x) { return x !== not; })).slice(0, n); };
    var named = function (list) { return list.map(function (n) { return T("thing", n); }); };
    var a = cells[idx[0]], b = idx[1], c = cells[idx[2]], qs = [];
    qs.push({ q: T("colourQ", a.name), a: [a.colour].concat(others(A.colours, a.colour, 3)).map(function (x) { return T("colour", x); }), why: T("colourWhy", a.name, a.colour) });
    qs.push({ q: T("placeQ", place(b, r)), a: named([cells[b].name].concat(others(used, cells[b].name, 3))), why: T("placeWhy", cells[b]) });
    qs.push(Math.random() < .5 ? { q: T("Which of these was *not* on the tray?"), a: named([absent[0]].concat(others(used, "", 3))), why: T("noneWhy", absent[0]) } : { q: T("Which of these *was* on the tray?"), a: named([c.name].concat(absent.slice(0, 3))), why: T("onlyWhy", c.name) });
    var col = objs[Math.floor(Math.random() * objs.length)].colour, same = objs.filter(function (o) { return o.colour === col; }), n = same.length;
    qs.push({ q: T("countQ", col), a: [n].concat(shuffle([n - 1, n + 1, n + 2, n + 3].filter(function (x) { return x >= 0; })).slice(0, 3)).map(String), why: T("countWhy", col, same.map(function (o) { return o.name; })) });
    r.items = shuffle(qs).map(prepare); r.i = 0; r.right = 0; r.phase = "look";
    toasts.innerHTML = ""; // nothing may cover the tray
    var end = Date.now() + cfg.s * 1000; draw();
    timer = setInterval(function () { var left = end - Date.now(); if (left <= 0) return cover(); $("#left").textContent = Math.ceil(left / 1000); $("#left-bar").style.width = left / cfg.s / 10 + "%"; }, 100);
  }
  function cover() { clearInterval(timer); run.phase = "ask"; draw(); }

  /* recall */
  function recall() {
    var d = S.due(); run = { kind: "recall", queue: d.repeat.concat(d.fresh).slice(0, 20), i: 0, open: false, knew: 0, seen: 0, xp: 0, again: {} };
    return top(T("Recall"), "practice") + '<div class="page narrow" id="stage">' + recallBody() + "</div>";
  }
  function recallBody() {
    var r = run, id = r.queue[r.i];
    if (!id) return (r.seen ? result(r.knew, r.seen, T("Done for now."), r.xp) : '<header class="head"><h1>' + T("Nothing due today") + "</h1><p>" + T("Your cards are resting. They come back when you are about to forget them, because that is when recalling helps most.") + "</p></header>") + '<div class="row"><a class="btn" href="#/explore">' + T(r.seen ? "Read a lesson" : "Finish a lesson for new cards") + '</a><a class="btn quiet" href="#/practice">' + T("Practice") + "</a></div>";
    var c = S.card(id);
    return bar(r.i, r.queue.length, T("Cards")) + '<div class="card' + (r.open ? " open" : "") + '"><p class="meta">' + esc(c.topic) + "</p><h1>" + md(c.q) + "</h1>" + (r.open ? '<div class="back">' + paras(c.a) + "</div>" : "") + "</div>" +
      (r.open ? '<div class="row two"><button class="btn quiet" data-act="card-no" id="go-on">' + T("Not yet") + '</button><button class="btn" data-act="card-yes">' + T("I knew it") + "</button></div>" : '<p class="hint">' + T("Answer in your head first, then turn the card.") + '</p><button class="btn wide" data-act="card-open" id="go-on">' + T("Show the answer") + "</button>");
  }

  /* memory: the exercises live in memory.js */
  var M = TALIST.memory({ S: S, A: A, icon: icon, esc: esc, shuffle: shuffle, $: $, prepare: prepare, question: question, bar: bar, top: top, result: result, levels: levels, reward: reward, draw: function () { draw(); }, run: function () { return run; }, setRun: function (r) { run = r; }, quiet: function () { toasts.innerHTML = ""; } });
  function memory(id) { return M.page(id) || notFound(); }

  /* ---------- progress ---------- */
  function progress() {
    var s = S.s, lv = S.level(), a = S.accuracy(), cells = [], today = S.addDays(0), start = S.addDays(-((today.getDay() + 6) % 7) - 7 * 9);
    for (var i = 0; i < 70; i++) { var d = S.addDays(i, start), k = S.ymd(d), xp = s.days[k], f = d > today; cells.push('<i class="' + (f ? "future" : xp === undefined ? "" : xp < 20 ? "l1" : xp < 60 ? "l2" : "l3") + '" title="' + T.date(d, { day: "numeric", month: "long" }) + (f ? "" : ": " + (xp || 0) + " XP") + '"></i>'); }
    var act = Object.keys(s.days).filter(function (k) { return k >= S.ymd(start); }).length;
    return '<div class="page"><header class="head with-gear"><div><h1>' + T("Progress") + "</h1><p>" + T("Level {0}", lv.n) + ", " + esc(lv.name) + ". " + T("{0} XP to the next.", lv.need - lv.into) + "</p></div>" + gear() + "</header>" + bar(lv.into, lv.need, T("XP to next level")) +
      '<div class="figures"><div><strong>' + T.num(s.xp) + "</strong><span>XP</span></div><div><strong>" + Object.keys(s.completed).length + "<small>/" + TALIST.lessons.length + "</small></strong><span>" + T("Lessons") + "</span></div><div><strong>" + (a.n ? a.pct + "<small>%</small>" : "–") + "</strong><span>" + T("Accuracy") + "</span></div><div><strong>" + s.best + "</strong><span>" + T("Best streak") + "</span></div></div>" +
      '<div class="cols"><div><section class="span"><h2 class="sec">' + T("Knowledge map") + '</h2><div class="mapbox">' + A.map(true) + '</div><p class="hint">' + T("Each pin is a lesson. The bright one is next. Tap any to open it.") + "</p></section>" +
      '<section><h2 class="sec">' + T("Fields") + '</h2><div class="list fields">' + TALIST.fields.map(function (f) { var p = S.fieldProgress(f.id); return '<div class="item"><span class="ic">' + icon(f.icon) + "</span><span><b>" + esc(f.name) + "</b><small>" + T("{0} of {1} lessons", p.done, p.of) + (p.n ? ", " + T("{0}% right", p.pct) : "") + "</small>" + bar(p.done, p.of, f.name) + "</span></div>"; }).join("") + "</div></section></div><div>" +
      '<section><h2 class="sec">' + T("Last ten weeks") + '</h2><div class="heat" role="img" aria-label="' + T.n(act, "active day") + '">' + cells.join("") + '</div><p class="hint">' + T.n(act, "active day") + ". " + T("Brighter means more XP.") + "</p></section>" +
      '<section class="span"><h2 class="sec">' + T("Achievements") + '</h2><div class="ach">' + S.achievements.map(function (x) { var got = x.id in s.ach; return '<div class="' + (got ? "got" : "") + '">' + icon(got ? "star" : "lock") + "<b>" + esc(x.name) + "</b><small>" + esc(x.what) + "</small></div>"; }).join("") + "</div></section>" +
      '<section><h2 class="sec">' + T("History") + '</h2>' + history(12) + "</section></div></div></div>";
  }

  /* ---------- settings ---------- */
  function gear() { return '<a class="round gear" href="#/settings" aria-label="' + T("Settings") + '">' + icon("gear") + "</a>"; }
  function settings() {
    if (here !== "news") ui.from = here && here !== "settings" ? here : ""; // Back returns to where the page was opened
    return top(T("Settings"), ui.from) + '<div class="page narrow settings"><header class="head"><h1>' + T("Settings") + "</h1></header>" +
      '<section><h2 class="sec">' + T("Language") + '</h2><div class="data"><div class="langs" role="group" aria-label="' + T("Language") + '">' + [["sk", "Slovenčina"], ["en", "English"]].map(function (l) { return '<button lang="' + l[0] + '" data-act="lang" data-v="' + l[0] + '" aria-pressed="' + (T.lang === l[0]) + '">' + l[1] + (T.lang === l[0] ? icon("check") : "") + "</button>"; }).join("") + "</div><p>" + T("Until you choose here, Talist follows the language of your device.") + "</p></div></section>" +
      '<section><h2 class="sec">' + T("Your name") + '</h2><div class="data"><label for="name">' + T("What should Talist call you?") + '</label><input id="name" type="text" maxlength="24" autocomplete="given-name" placeholder="' + T("Optional") + '" value="' + esc(S.s.name) + '"></div></section>' +
      '<section><h2 class="sec">' + T("Your data") + '</h2><div class="data"><p>' + T("Everything stays in this browser, on this device. Clearing browser data deletes it, so save a backup now and then.") + '</p><div class="row"><button class="btn quiet" data-act="export">' + T("Save backup") + '</button><button class="btn quiet" data-act="import">' + T("Restore backup") + '</button></div><button class="link" data-act="reset">' + T("Delete all progress") + "</button></div></section>" +
      '<section><h2 class="sec">' + T("App version") + '</h2><div class="data" id="about">' + about() + "</div></section></div>";
  }

  function notFound() { return '<div class="page narrow"><header class="head"><h1>' + T("That page isn't here") + "</h1><p>" + T("The link may be old or mistyped.") + '</p></header><a class="btn" href="#/">' + T("Go to Home") + "</a></div>"; }

  /* ---------- routing ---------- */
  var tabs = [["", T("Home"), "home"], ["explore", T("Explore"), "explore"], ["practice", T("Practice"), "practice"], ["progress", T("Progress"), "progress"]];
  var parent = { lesson: "explore", quiz: "practice", cases: "practice", case: "practice", observe: "practice", recall: "practice", memory: "practice", news: "settings" };
  var routes = { "": home, explore: explore, lesson: lesson, practice: practice, quiz: quiz, cases: cases, case: caseFile, observe: observe, recall: recall, memory: memory, progress: progress, settings: settings, news: news };
  var here = null;
  function go() {
    var path = location.hash.replace(/^#\/?/, ""), p = path.split("/");
    if (location.hash === "#view") return;
    if (U.reload) return location.reload(); // a new version took over during the last exercise
    if (here !== null) ui.scroll[here] = window.scrollY;
    clearInterval(timer); M.stop(); run = null;
    var page = Object.prototype.hasOwnProperty.call(routes, p[0]) ? routes[p[0]] : notFound;
    view.innerHTML = page(p[1]); view.className = "enter-" + (p[0] || "home");
    view.style.animation = "none"; void view.offsetWidth; view.style.animation = "";
    var tab = parent[p[0]] || p[0];
    nav.innerHTML = '<a class="brand" href="#/" aria-label="Talist"><img src="icons/icon.svg" alt="" width="40" height="40"></a>' + tabs.map(function (t) { return '<a class="tab" href="#/' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : "") + ">" + icon(t[2]) + "<span>" + t[1] + "</span></a>"; }).join("") + '<a class="tab set" href="#/settings"' + (tab === "settings" ? ' aria-current="page"' : "") + ">" + icon("gear") + "<span>" + T("Settings") + "</span></a>";
    var h = $("h1", view); document.title = (p[0] && h ? h.textContent + " · " : "") + "Talist";
    var first = here === null, keep = !p[1] && p[0] !== "" ? ui.scroll[path] || 0 : 0; // lists remember where you were
    var now = $(".path [aria-current]"), side = $(".path"); if (now) side.scrollTop = now.offsetTop - side.clientHeight / 2;
    here = path; window.scrollTo(0, keep); if (!first) view.focus({ preventScroll: true });
  }
  function draw() { // repaint only the exercise
    var r = run, box = $(r.kind === "check" ? "#check" : "#stage"), y = box.getBoundingClientRect().top;
    box.innerHTML = { check: check, quiz: quizBody, case: caseBody, observe: observeBody, recall: recallBody, memory: M.body }[r.kind]();
    if (y < 0 && !$("#go-on", box)) box.scrollIntoView({ block: "start" });
    var f = $("#go-on", box) || $(".answer, .sort button, .btn", box); if (f) f.focus({ preventScroll: true });
    var g = $(".why", box); if (g) g.scrollIntoView({ block: "nearest" });
    var b = $("#go-on", box); if (b) { var over = b.getBoundingClientRect().bottom - (window.innerHeight - 100); if (over > 0) window.scrollBy(0, over); }
  }

  /* ---------- actions ---------- */
  var acts = {
    look: function (el) { TALIST.space.open(el.dataset.v); },
    filter: function (b) { ui.filter = b.dataset.v; b.parentNode.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b); }); $("#lessons").innerHTML = lessonList(); },
    save: function (b) { var a = S.s.saved, i = a.indexOf(b.dataset.v); if (i < 0) a.push(b.dataset.v); else a.splice(i, 1); S.save(); b.setAttribute("aria-pressed", i < 0); toast(T(i < 0 ? "Saved. Find it in Explore under Saved." : "Removed from Saved")); },
    "check-start": function () { run.started = true; draw(); },
    answer: function (b) {
      var r = run, it = (r.queue && r.kind === "check" ? r.queue : r.kind === "case" ? r.steps : r.items)[r.i], lv = S.level().n;
      if (!it || it.pick !== null) return;
      it.pick = +b.dataset.v; var ok = it.pick === 0, xp = 0;
      if (r.kind === "check" || r.kind === "quiz") { xp = S.answer(it.q.id, ok); r.xp = (r.xp || 0) + xp; }
      if (ok && r.kind !== "check") r.right++;
      if (r.kind === "check" && !ok) r.queue.push(prepare(it.q)); // a missed question comes back
      draw(); reward(xp, lv);
    },
    "check-next": function () {
      var r = run, lv = S.level().n; r.i++;
      if (r.i >= r.queue.length) { r.finished = true; r.first = !S.isDone(r.id); var xp = S.completeLesson(r.id); $(".path").innerHTML = pathList(r.id); draw(); reward(xp, lv); } else draw();
    },
    "quiz-next": function () { var r = run; r.i++; if (r.i === r.items.length) { S.log("quiz", r.field, r.xp, r.right, r.items.length); S.save(); } draw(); },
    again: function () { go(); },
    lang: function (b) { if (b.dataset.v !== T.lang) { if (T.set(b.dataset.v)) location.reload(); else toast(T("Your browser is blocking storage, so progress won't be kept.")); } },
    update: U.apply, "check-update": U.check,
    later: function () { ui.later = true; $("#notice").innerHTML = ""; }, seen: function () { S.s.seen = TALIST.version; S.save(); $("#notice").innerHTML = ""; },
    sort: function (b) {
      var st = run.steps[run.i]; st.said[b.dataset.k] = b.dataset.v;
      b.parentNode.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      $('[data-act="sort-check"]').disabled = Object.keys(st.said).length < st.sort.items.length;
    },
    "sort-check": function () { var st = run.steps[run.i]; st.checked = true; st.ok = st.sort.items.every(function (it, k) { return st.said[k] === it[1]; }); if (st.ok) run.right++; draw(); },
    "case-next": function () { var r = run, lv = S.level().n; r.i++; if (r.i === r.steps.length) { r.xp = S.finishCase(r.id, r.right); draw(); reward(r.xp, lv); } else draw(); },
    "obs-level": function (b) { run.level = +b.dataset.v; draw(); },
    "obs-start": setTray, "obs-cover": cover,
    "obs-next": function () { var r = run, lv = S.level().n, was = S.s.observe.level; r.i++; if (r.i === r.items.length) { r.xp = S.finishObserve(r.level, r.right, r.items.length); r.up = S.s.observe.level > was; draw(); reward(r.xp, lv); } else draw(); },
    "obs-again": function () { run = { kind: "observe", level: S.s.observe.level, phase: "intro" }; draw(); },
    "card-open": function () { run.open = true; draw(); },
    "card-yes": function () { grade(true); }, "card-no": function () { grade(false); },
    export: function () {
      var a = document.createElement("a"), u = URL.createObjectURL(new Blob([S.exportText()], { type: "application/json" }));
      a.href = u; a.download = "talist-backup-" + S.ymd() + ".json"; a.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000); toast(T("Backup saved to your downloads"));
    },
    import: function () { $("#backup-file").click(); },
    reset: function () { confirmBox(T("Delete all progress?"), T("XP, completed lessons, cards and history on this device will be gone. This can't be undone. Save a backup first if you are unsure."), T("Delete everything"), function () { S.reset(); go(); toast(T("All progress deleted")); }); }
  };
  Object.assign(acts, M.acts);
  function grade(knew) {
    var r = run, id = r.queue[r.i], lv = S.level().n;
    if (!r.again[id]) { var xp = S.grade(id, knew); r.xp += xp; r.seen++; if (knew) r.knew++; }
    if (!knew && (r.again[id] || 0) < 2) { r.again[id] = (r.again[id] || 0) + 1; r.queue.push(id); } // see it once or twice more today
    r.i++; r.open = false;
    if (r.i === r.queue.length) { S.log("recall", "", r.xp, r.knew, r.seen); S.save(); draw(); reward(r.xp, lv); } else draw();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (b && !b.disabled) acts[b.dataset.act](b);
    if (e.target.closest(".skip")) { e.preventDefault(); view.focus(); }
  });
  document.addEventListener("input", function (e) {
    if (e.target.id === "search") { ui.search = e.target.value; $("#lessons").innerHTML = lessonList(); }
    if (e.target.id === "name") { S.s.name = e.target.value.trim(); S.save(); }
  });
  $("#backup-file").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return; e.target.value = "";
    f.text().then(function (t) {
      var s = S.readBackup(t);
      confirmBox(T("Restore this backup?"), T("It holds {0} XP and {1}. It will replace the progress now on this device ({2} XP).", s.xp, T.n(Object.keys(s.completed).length, "completed lesson"), S.s.xp), T("Restore"), function () { S.replace(s); go(); toast(T("Backup restored")); });
    }).catch(function () { toast(T("That file isn't a Talist backup. Nothing was changed.")); });
  });
  window.addEventListener("scroll", function () {
    var l = run && run.kind === "check" ? run : null, c = l && $("#check"); if (!c) return;
    var end = c.getBoundingClientRect().top + window.scrollY - window.innerHeight * .7, p = Math.max(0, Math.min(100, Math.round(window.scrollY / Math.max(1, end) * 100)));
    $("#read-bar").style.width = p + "%";
    if (p > (S.s.reading[l.id] || 0)) { S.s.reading[l.id] = p; clearTimeout(l.t); l.t = setTimeout(S.save, 300); }
  }, { passive: true });
  window.addEventListener("hashchange", go);
  window.addEventListener("storage", function (e) { if (e.key === "talist-state-v2" && !run) { S.load(); go(); } }); // progress made in another tab

  S.load(); S.newAchievements(); // earned before this version: record quietly
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual"; go();
  U.idle = function () { return !run || run.kind === "check" && !run.started; };
  U.changed = function () { var n = $("#notice"), a = $("#about"); if (n) n.innerHTML = notice(); if (a) a.innerHTML = about(); };
  U.start();
})();
