/* Talist — the five memory exercises: people, routes, numbers, changes on a tray, a witness statement.
   Everything is generated, so no two rounds are the same. app.js calls TALIST.memory(tools) once. */
TALIST.memory = function (T) {
  var L = TALIST.T, S = T.S, A = T.A, esc = T.esc, shuffle = T.shuffle, icon = T.icon, $ = T.$;
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var others = function (a, not, n) { return shuffle(a.filter(function (x) { return x !== not; })).slice(0, n); };
  var cap = function (s) { return s[0].toUpperCase() + s.slice(1); };
  var timers = [], tick = null;
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function stop() { timers.forEach(clearTimeout); timers = []; clearInterval(tick); }
  function clock(sec, done) { // drives #left and #left-bar
    var end = Date.now() + sec * 1000; clearInterval(tick);
    tick = setInterval(function () { var left = end - Date.now(); if (left <= 0) { clearInterval(tick); return done(); } $("#left").textContent = Math.ceil(left / 1000); $("#left-bar").style.width = left / sec / 10 + "%"; }, 100);
  }
  function timerHtml(sec) { return '<div class="timer"><span id="left">' + sec + '</span><div class="bar"><span id="left-bar" style="width:100%"></span></div></div>'; }

  /* ---------- the exercises ---------- */
  var GAMES = [
    { id: "faces", name: L("Names and faces"), what: L("Meet a few people, then recognise them."), icon: "people",
      levels: [{ n: 3 }, { n: 4 }, { n: 4, jobs: 1 }, { n: 5, jobs: 1 }, { n: 6, jobs: 1 }, { n: 7, jobs: 1 }],
      rule: function (c) { return L(c.jobs ? "You will meet {0} people and learn what they do. On the way you get a chance to recall the earlier ones. Then they come back without their names." : "You will meet {0} people. On the way you get a chance to recall the earlier ones. Then they come back without their names.", c.n); },
      tip: L("Test yourself: look away and say the name again after a few seconds, then after a minute. In a 2005 experiment at a real party, people who did this remembered 50% more names one to three days later. Giving the name a meaning helped too in the laboratory: Rose, a rose.") },
    { id: "route", name: L("The route"), what: L("Watch a path through the squares and walk it yourself."), icon: "explore",
      levels: [{ g: 3, n: 4 }, { g: 4, n: 5 }, { g: 4, n: 6 }, { g: 4, n: 5, back: 1 }, { g: 5, n: 7 }, { g: 5, n: 7, back: 1 }],
      rule: function (c) { return L(c.back ? "A route of {0} lights up, one square at a time. Tap it in the opposite order, from the end back to the start. Three routes make a round." : "A route of {0} lights up, one square at a time. Tap it in the same order. Three routes make a round.", L.n(c.n, "square")); },
      tip: L("Don't store single squares. Look for the shape they draw: a hook, a staircase, a letter. One shape is easier to hold than seven positions.") },
    { id: "codes", name: L("Numbers"), what: L("Hold a number in mind and type it from memory."), icon: "lock",
      levels: [{ n: 4, s: 5 }, { n: 5, s: 6 }, { n: 6, s: 8 }, { n: 8, s: 12 }, { n: 10, s: 16 }, { n: 12, s: 20 }],
      rule: function (c) { return L("You see a number with {0} for up to {1}. Then you type it. Three numbers make a round.", L.n(c.n, "digit"), L.n(c.s, "second")); },
      tip: L("Cut the number into groups of three or four and give each one a meaning: a year, a time, a price. With such a system and more than 230 hours of practice, one volunteer went from 7 digits to 79.") },
    { id: "changed", name: L("What changed?"), what: L("Study the tray, look away, find the difference."), icon: "eye",
      levels: [{ n: 4, cells: 6, s: 10 }, { n: 5, cells: 6, s: 10 }, { n: 6, cells: 9, s: 11 }, { n: 8, cells: 9, s: 12 }, { n: 9, cells: 12, s: 13 }, { n: 11, cells: 12, s: 14 }],
      rule: function (c) { return L("You get {0} and {1}. The tray is covered for a moment and one thing changes: an object moves, disappears, appears, or gets another colour or shape. Tap the place. Three trays make a round.", L.n(c.s, "second"), L.n(c.n, "object")); },
      tip: L("Give every row a short sentence, such as “red key, blue cup, gap”. When the tray returns, check it against your sentence instead of hoping that the change will jump out.") },
    { id: "witness", name: L("The statement"), what: L("Read what a witness saw, once. Then answer."), icon: "quiz",
      levels: [{ n: 4 }, { n: 5 }, { n: 7 }, { n: 9 }, { n: 11 }, { n: 13 }],
      rule: function (c) { return L("You read a short statement with {0}, once. Then come four questions. Some ask about things the witness never mentioned.", L.n(c.n, "detail")); },
      tip: L("Read it as a film, not as a list. And beware of a question that already contains an answer: “What colour was the hat?” suggests that there was a hat. If it wasn't said, say so.") }
  ];
  function game(id) { return GAMES.find(function (g) { return g.id === id; }); }
  function cfg() { return game(T.run().game).levels[T.run().level - 1]; }

  /* ---------- names and faces ---------- */
  var NAMES = [["Rose", "a rose", "f"], ["Dawn", "the sunrise", "f"], ["Grace", "a dancer", "f"], ["Ruby", "a red gem", "f"], ["Iris", "a purple iris", "f"], ["Penny", "a small coin", "f"], ["Olive", "a green olive", "f"], ["Holly", "a holly branch", "f"], ["Ivy", "ivy on a wall", "f"], ["Pearl", "a pearl", "f"], ["Heather", "a purple moor", "f"], ["Amber", "a piece of amber", "f"],
    ["Mark", "a pencil mark", "m"], ["Jack", "a car jack", "m"], ["Cliff", "a sea cliff", "m"], ["Miles", "a milestone", "m"], ["Victor", "a winner's cup", "m"], ["Leo", "a lion", "m"], ["Basil", "basil leaves", "m"], ["Hunter", "a hunter", "m"], ["Reed", "reeds by a lake", "m"], ["Bill", "an unpaid bill", "m"], ["Rusty", "a rusty nail", "m"], ["Clay", "a lump of clay", "m"]];
  var JOBS = ["nurse", "baker", "pilot", "teacher", "plumber", "judge", "vet", "chef", "bus driver", "tailor", "gardener", "dentist", "sailor", "librarian", "electrician", "photographer"];
  function meet(r, c) {
    var looks = A.crowd(c.n), names = shuffle(L.sk ? L.sk.names : NAMES), jobs = shuffle(JOBS);
    r.people = looks.map(function (l, i) { var k = names.findIndex(function (n) { return n[2] === l.sex; }), n = names.splice(k, 1)[0]; return { face: l, name: n[0], image: n[1], job: c.jobs ? jobs[i] : "" }; });
    r.plan = []; // m = meet, r = recall an earlier one; the gaps grow
    r.people.forEach(function (_, i) { r.plan.push(["m", i]); if (i >= 1) r.plan.push(["r", i - 1]); if (i >= 3) r.plan.push(["r", i - 3]); });
    r.at = 0; r.shown = false; r.phase = "look";
    var same = function (sex) { return function (x) { return (x.face ? x.face.sex : x[2]) === sex; }; }, nameOf = function (x) { return x.name || x[0]; };
    var order = shuffle(r.people); if (order[0] === r.people[c.n - 1]) order.push(order.shift()); // the last one met would be too easy
    var qs = order.map(function (p) { return { pic: p.face, q: L("Who is this?"), a: [p.name].concat(others(r.people.filter(same(p.face.sex)).map(nameOf), p.name, 3), names.filter(same(p.face.sex)).map(nameOf)).slice(0, 4), why: L("thisIs", p.name, p.job, p.face.sex) }; });
    if (c.jobs) shuffle(r.people).slice(0, 3).forEach(function (p) { qs.push({ pic: p.face, q: L("What does this person do?"), a: [p.job].concat(others(r.people.map(function (x) { return x.job; }), p.job, 3)).map(function (j) { return cap(L("job", j, p.face.sex)); }), why: L("isJob", p.name, p.job, p.face.sex) }); });
    r.items = qs.map(T.prepare); r.of = qs.length;
  }
  function meetHtml(r) {
    var st = r.plan[r.at], p = r.people[st[1]], old = st[0] === "r";
    return T.bar(r.at, r.plan.length, L("People")) + '<div class="person">' + A.portrait(p.face) + "<div>" + (old && !r.shown ? '<p class="meta">' + L("You have met") + "</p><h2>" + L("Who was this?") + "</h2><p>" + L("Say it in your head before you look.") + "</p>" : '<p class="meta">' + L(old ? "Did you have it?" : "This is") + "</p><h2>" + esc(p.name) + "</h2><p>" + (p.job ? cap(L("job", p.job, p.face.sex)) + ". " : "") + (r.level < 3 && !old ? L("Picture {0}.", esc(p.image)) : "") + "</p>") + "</div></div>" +
      '<button class="btn wide" data-act="mem-meet" id="go-on">' + L(old && !r.shown ? "Show the name" : r.at + 1 === r.plan.length ? "I'm ready for the questions" : "Continue") + "</button>";
  }

  /* ---------- the route ---------- */
  function walk(g, n) { // a path between touching squares that never visits one twice
    for (;;) {
      var path = [Math.floor(Math.random() * g * g)];
      while (path.length < n) {
        var a = path[path.length - 1], x = a % g, y = Math.floor(a / g), free = [];
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var X = x + dx, Y = y + dy, k = Y * g + X; if (X >= 0 && Y >= 0 && X < g && Y < g && path.indexOf(k) < 0) free.push(k); }
        if (!free.length) break; path.push(pick(free));
      }
      if (path.length === n) return path;
    }
  }
  function route(r, c) {
    r.path = walk(c.g, c.n); r.goal = c.back ? r.path.slice().reverse() : r.path; r.taps = 0; r.wrong = -1; r.phase = "play"; T.draw();
    r.path.forEach(function (k, i) { later(function () { light(k, true); }, 700 + i * 750); later(function () { light(k, false); }, 1300 + i * 750); });
    later(function () { r.phase = "ask"; T.draw(); }, 900 + r.path.length * 750);
  }
  function light(k, on) { var b = document.querySelectorAll(".squares button")[k]; if (b) b.classList.toggle("on", on); }
  function routeHtml(r, c) {
    var fb = r.phase === "fb", s = "";
    for (var k = 0; k < c.g * c.g; k++) { var at = r.goal.indexOf(k); s += '<button data-act="mem-square" data-v="' + k + '" aria-label="' + L("Row {0}, column {1}", Math.floor(k / c.g) + 1, k % c.g + 1) + '"' + (r.phase !== "ask" ? " disabled" : "") + ' class="' + (fb && at >= 0 ? at < r.taps ? "on" : "missed" : "") + (fb && k === r.wrong ? " bad" : "") + '">' + (fb && at >= 0 ? at + 1 : "") + "</button>"; }
    return T.bar(r.i + (fb ? 1 : 0), r.of, L("Routes")) + say(L(r.phase === "play" ? "Watch the route" : fb ? (r.ok ? "Correct." : "Not quite.") : c.back ? "Now walk it backwards" : "Now walk it"), L(fb ? r.ok ? "You walked the whole route." : "The numbers show the right order." : r.phase === "play" ? "Route {0} of {1}" : c.back ? "Start from the last square" : "Start from the first square", r.i + 1, r.of)) +
      '<div class="squares" style="--g:' + c.g + '">' + s + "</div>" + (fb ? go(r) : "");
  }

  /* ---------- numbers ---------- */
  function code(r, c) {
    do { r.code = ""; while (r.code.length < c.n) r.code += Math.floor(Math.random() * 10); } while (/(\d)\1\1/.test(r.code) || r.code[0] === "0");
    r.typed = ""; r.phase = "look"; T.draw(); clock(c.s, type);
  }
  function type() { stop(); T.run().phase = "ask"; T.draw(); }
  function digits(r, fb) { var h = ""; for (var i = 0; i < r.code.length; i++) h += '<i class="' + (fb ? r.typed[i] === r.code[i] ? "ok" : "no" : i === r.typed.length ? "now" : "") + '">' + (r.typed[i] || "") + "</i>"; return h; }
  function groups(s) { var n = s.length, size = n % 4 === 0 ? 4 : n === 5 ? 3 : n === 10 ? 4 : 3; return s.match(new RegExp(".{1," + size + "}", "g")).join(" "); }
  function codeHtml(r, c) {
    var head = T.bar(r.i + (r.phase === "fb" ? 1 : 0), r.of, L("Numbers")), size = ' style="--n:' + c.n + '"';
    if (r.phase === "look") return head + timerHtml(c.s) + '<p class="digits"' + size + ">" + r.code + '</p><button class="btn wide" data-act="mem-type">' + L("I have it, let me type") + "</button>";
    if (r.phase === "fb") return head + say(L(r.ok ? "Correct." : "Not quite."), L("In groups: {0}", groups(r.code))) + '<p class="slots"' + size + ">" + digits(r, true) + "</p>" + go(r);
    return head + say(L("Type the number"), L("Number {0} of {1}", r.i + 1, r.of)) + '<p class="slots" id="slots"' + size + ' aria-live="polite">' + digits(r) + '</p><div class="keys">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "x"].map(function (k) { return k === "" ? "<i></i>" : '<button data-act="mem-key" data-v="' + k + '"' + (k === "x" ? ' aria-label="' + L("Delete the last digit") + '">' + icon("back") : ">" + k) + "</button>"; }).join("") + "</div>";
  }
  function press(k) {
    var r = T.run(); if (r.game !== "codes" || r.phase !== "ask") return;
    if (k === "x") r.typed = r.typed.slice(0, -1); else r.typed += k;
    if (r.typed.length === r.code.length) return judge(r.typed === r.code);
    $("#slots").innerHTML = digits(r);
  }

  /* ---------- what changed? ---------- */
  function place(i, c) { return [c.cells / 3, Math.floor(i / 3), i % 3]; } // [rows, row, column]
  function tray(r, c) {
    var names = shuffle(A.things), used = names.slice(0, c.n), spare = names.slice(c.n), cells = [];
    for (var i = 0; i < c.cells; i++) cells.push(i < c.n ? { name: used[i], colour: pick(A.colours) } : null);
    r.before = shuffle(cells); r.after = r.before.slice();
    var full = [], empty = []; r.before.forEach(function (x, i) { (x ? full : empty).push(i); });
    var a = pick(full), e = pick(empty), x = r.before[a], kind = pick(["move", "colour", "shape", "gone", "new"]);
    r.hits = [a];
    if (kind === "move") { r.after[e] = x; r.after[a] = null; r.hits = [a, e]; r.why = L("moved", x, place(a, c), place(e, c)); }
    else if (kind === "colour") { r.after[a] = { name: x.name, colour: pick(others(A.colours, x.colour, 9)) }; r.why = L("recoloured", x, r.after[a].colour); }
    else if (kind === "shape") { r.after[a] = { name: pick(spare), colour: x.colour }; r.why = L("replaced", x, r.after[a]); }
    else if (kind === "gone") { r.after[a] = null; r.why = L("gone", x, place(a, c)); }
    else { r.after[e] = { name: pick(spare), colour: pick(A.colours) }; r.hits = [e]; r.why = L("added", r.after[e], place(e, c)); }
    r.tap = -1; r.phase = "look"; T.draw(); clock(c.s, cover);
  }
  function cover() { stop(); var r = T.run(); r.phase = "covered"; T.draw(); later(function () { r.phase = "ask"; T.draw(); }, 1500); }
  function trayHtml(r, c) {
    var look = r.phase === "look", fb = r.phase === "fb", list = look ? r.before : r.phase === "covered" ? r.before.map(function () { return null; }) : r.after;
    return T.bar(r.i + (fb ? 1 : 0), r.of, L("Trays")) + '<div class="look">' + (look ? timerHtml(c.s) : say(L(r.phase === "covered" ? "Covered" : fb ? (r.ok ? "Correct." : "Not quite.") : "What changed?"), r.phase === "covered" ? L("One thing is changing") : fb ? r.why : L("Tap the place, even if it is empty now"))) +
      '<div class="tray' + (r.phase === "covered" ? " covered" : "") + '" style="--cols:3;--rows:' + c.cells / 3 + '">' + list.map(function (o, i) {
        var art = o ? A.thing(o.name, o.colour) : ""; if (look || r.phase === "covered") return "<div" + (o ? ' role="img" aria-label="' + L("objectAt", o, place(i, c)) + '"' : "") + ">" + art + "</div>";
        return '<button data-act="mem-spot" data-v="' + i + '" aria-label="' + L("objectAt", o, place(i, c)) + '"' + (fb ? " disabled" : "") + ' class="' + (fb ? r.hits.indexOf(i) >= 0 ? "hit" : i === r.tap ? "bad" : "" : "") + '">' + art + "</button>";
      }).join("") + "</div>" + (look ? '<button class="btn wide" data-act="mem-cover">' + L("I'm ready, cover it") + "</button>" : fb ? go(r) : "<i></i>") + "</div>";
  }

  /* ---------- the statement ---------- */
  // In a statement `fact(question, answers)` picks one answer, remembers the question and returns the answer. Slovak has its own in sk.js.
  var COL = ["red", "blue", "green", "grey", "black", "white"], EN = {
    not: "The witness didn't say", say: function (a) { return "It was in the statement: " + a[0].toLowerCase() + a.slice(1) + "."; }, gap: "Nothing in the statement tells you. Your mind can fill such a gap without asking.",
    tell: function (n, fact, plate) {
      var who = fact("Who did the witness describe?", ["a young woman", "an older woman", "a young man", "an older man"]), she = /woman/.test(who), He = she ? "She" : "He", tell = [];
      tell.push(cap(who) + " in a " + fact("What colour was the person's coat?", COL) + " coat came out of " + fact("Where did the person come out of?", ["the bakery", "the pharmacy", "the library", "the bank", "the hotel"]) + ". " + He + " was carrying " + fact("What was the person carrying?", ["a parcel", "an umbrella", "a guitar case", "a suitcase", "a laptop bag"]) + ".");
      if (n >= 5) tell.unshift("It was " + fact("What time was it?", ["ten past eight", "twenty to nine", "half past seven", "five to ten"]) + " in the evening.");
      if (n >= 7) tell.push(He + " stopped by " + fact("Where did the person stop?", ["the fountain", "the post box", "the bus stop", "the clock tower"]) + " and checked " + (she ? "her " : "his ") + fact("What did the person check there?", ["phone", "watch", "map", "pockets"]) + ".");
      if (n >= 9) { var turn = fact("Which way did the person go?", ["left", "right", "straight on"]); tell.push("Then " + He.toLowerCase() + (turn === "straight on" ? " went straight on" : " turned " + turn) + ", towards " + fact("What was the person heading towards?", ["the station", "the market", "the park", "the harbour", "the school"]) + "."); }
      if (n >= 11) tell.push("Across the street stood a " + fact("What colour was the parked vehicle?", COL) + " " + fact("What kind of vehicle was parked there?", ["van", "taxi", "motorbike", "pickup"]) + ".");
      if (n >= 13) tell.push("Its number plate ended in " + plate("What were the last two digits of its number plate?") + ". A " + fact("Who was passing by?", ["cyclist", "jogger", "postman", "street sweeper"]) + " was just passing by.");
      return tell;
    },
    traps: [["What colour was the person's hat?", ["Black", "Red", "Brown"]], ["What colour was the person's hair?", ["Dark brown", "Blond", "Grey"]], ["What was the weather like?", ["It was raining", "It was clear", "It was foggy"]], ["Which hand was the person using to carry it?", ["The left", "The right", "Both"]]],
    late: ["What time was it?", ["Ten past eight", "Half past seven", "Five to ten"]]
  };
  function witness(r, c) {
    var W = L.sk ? L.sk.witness : EN, facts = [];
    function fact(q, list) { var x = pick(list); facts.push({ q: q, a: [x].concat(others(list, x, 2)).map(cap) }); return x; }
    function plate(q) { var n = 12 + Math.floor(Math.random() * 76); facts.push({ q: q, a: [n].concat(shuffle([n + 10, n - 1, n + 2, n + 1]).slice(0, 2)).map(String) }); return n; }
    var tell = W.tell(c.n, fact, plate), traps = c.n < 5 ? W.traps.concat([W.late]) : W.traps;
    var few = Math.random() < .5 ? 1 : 2; // so that nobody can count on it
    var qs = shuffle(facts).slice(0, 4 - few).map(function (f) { return { q: f.q, a: f.a.concat(W.not), why: W.say(f.a[0]), last: 3 }; })
      .concat(shuffle(traps).slice(0, few).map(function (t) { return { q: t[0], a: [W.not].concat(t[1]), why: W.gap, last: 0 }; }));
    r.text = tell.join(" "); r.items = shuffle(qs).map(function (q) { var it = T.prepare(q); it.order = it.order.filter(function (o) { return o !== q.last; }).concat(q.last); return it; });
    r.of = 4; r.sec = Math.ceil(r.text.split(" ").length / 2) + 4; r.phase = "look"; T.draw(); clock(r.sec, read);
  }
  function read() { stop(); T.run().phase = "ask"; T.draw(); }
  function witnessHtml(r) { return timerHtml(r.sec) + '<section class="paper scene"><h2>' + L("The witness says") + '</h2><p>' + esc(r.text) + '</p></section><button class="btn wide" data-act="mem-read">' + L("I've read it") + "</button>"; }

  /* ---------- shared flow ---------- */
  function say(h, p) { return '<div class="say" role="status"><h2>' + esc(h) + "</h2><p>" + esc(p) + "</p></div>"; }
  function go(r) { return '<button class="btn wide" data-act="mem-next" id="go-on">' + L(r.i + 1 === r.of ? "See the result" : "Continue") + "</button>"; }
  function deal() { var r = T.run(), c = cfg(); stop(); ({ route: route, codes: code, changed: tray })[r.game](r, c); }
  function judge(ok) { var r = T.run(); r.ok = ok; if (ok) r.right++; r.phase = "fb"; T.draw(); }
  function page(id) {
    if (!id) return hub(); if (!game(id)) return null;
    T.setRun({ kind: "memory", game: id, level: S.s.memory.games[id].level, phase: "intro", i: 0, right: 0, of: 3 });
    return T.top(game(id).name, "memory") + '<div class="page narrow" id="stage">' + body() + "</div>";
  }
  function body() {
    var r = T.run(), g = game(r.game), c = cfg(), open = S.s.memory.games[r.game].level;
    if (r.phase === "intro") return '<header class="head"><h1>' + esc(g.name) + "</h1><p>" + esc(g.rule(c)) + "</p></header>" + T.levels(r.level, open, "mem-level") + '<p class="hint">' + L("A round without a mistake opens the next level. Your first three memory rounds each day earn XP.") + '</p><button class="btn wide" data-act="mem-start">' + L("Start") + '</button><div class="tip"><h2>' + L("The technique") + "</h2><p>" + esc(g.tip) + "</p></div>";
    if (r.phase === "done") return done(r);
    if (r.game === "route") return routeHtml(r, c); if (r.game === "codes") return codeHtml(r, c); if (r.game === "changed") return trayHtml(r, c);
    if (r.phase === "look") return r.game === "faces" ? meetHtml(r) : witnessHtml(r);
    var it = r.items[r.i];
    return T.bar(r.i + (it.pick !== null ? 1 : 0), r.of, L("Questions")) + (it.q.pic ? '<div class="who">' + A.portrait(it.q.pic) + "</div>" : "") + T.question(it, L("Question {0} of {1}", r.i + 1, r.of), "mem-next", L(r.i + 1 === r.of ? "See the result" : "Next question"));
  }
  function done(r) {
    return T.result(r.right, r.of, r.up ? L("Perfect. Level {0} is open.", S.s.memory.games[r.game].level) : L(r.right === r.of ? "Flawless." : "Good training. The next round will be different."), r.xp) +
      (r.game === "faces" ? '<ul class="gallery">' + r.people.map(function (p) { return "<li>" + A.portrait(p.face) + "<b>" + esc(p.name) + "</b>" + (p.job ? "<small>" + cap(L("job", p.job, p.face.sex)) + "</small>" : "") + "</li>"; }).join("") + "</ul>" : r.game === "witness" ? '<section class="paper scene again"><h2>' + L("The witness says") + '</h2><p>' + esc(r.text) + "</p></section>" : "") +
      '<div class="row mid"><button class="btn" data-act="mem-again">' + L("Another round") + '</button><a class="btn quiet" href="#/memory">' + L("All exercises") + "</a></div>";
  }
  function hub() {
    return T.top(L("Memory"), "practice") + '<div class="page"><header class="head"><h1>' + L("Memory") + "</h1><p>" + L("Five exercises. Each one teaches a technique you can use the same day.") + '</p></header><div class="games">' + GAMES.map(function (g) {
      var m = S.s.memory.games[g.id];
      return '<a class="game g-' + g.id + '" href="#/memory/' + g.id + '"><div class="art" aria-hidden="true">' + art(g.id) + "</div><div><h2>" + esc(g.name) + "</h2><p>" + esc(g.what) + "</p><small>" + L("Level {0} of 6", m.level) + (m.best === 6 ? ", " + L("mastered") : "") + "</small></div></a>";
    }).join("") + '<section class="honest"><h2>' + L("What to expect") + "</h2><p>" + L("You will get better at tasks like these. A 2019 review of meta-analyses found little or no spread from memory training to other abilities, such as reasoning. What you can carry into daily life is the technique, so that is what every exercise here is built on.") + '</p><ul class="refs"><li><a href="https://doi.org/10.1525/collabra.203" target="_blank" rel="noopener">Sala, G., et al. (2019). Near and far transfer in cognitive training. Collabra: Psychology, 5, 18.</a></li><li><a href="https://doi.org/10.1002/acp.1115" target="_blank" rel="noopener">Morris, P. E., et al. (2005). Strategies for learning proper names. Applied Cognitive Psychology, 19, 779–798.</a></li><li><a href="https://doi.org/10.1126/science.7375930" target="_blank" rel="noopener">Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208, 1181–1182.</a></li></ul></section></div></div>';
  }
  function art(id) {
    if (id === "faces") return A.sample.map(A.portrait).join("");
    if (id === "route") { var on = [8, 5, 6, 3], s = ""; for (var i = 0; i < 12; i++) s += '<i class="' + (on.indexOf(i) >= 0 ? "on" : "") + '"></i>'; return '<div class="mini-sq">' + s + "</div>"; }
    if (id === "codes") return '<b class="mini-code">19<i>45</i> 07<i>30</i></b>';
    if (id === "changed") return A.thing("key", "red") + A.thing("cup", "blue") + '<span class="gap"></span>';
    return '<p class="mini-say">' + L("“An older man in a grey coat…”") + "</p>";
  }

  var acts = {
    "mem-level": function (b) { T.run().level = +b.dataset.v; T.draw(); },
    "mem-start": function () { var r = T.run(); T.quiet(); if (r.game === "faces") { meet(r, cfg()); T.draw(); } else if (r.game === "witness") witness(r, cfg()); else deal(); },
    "mem-meet": function () { var r = T.run(); if (r.plan[r.at][0] === "r" && !r.shown) r.shown = true; else { r.shown = false; if (++r.at === r.plan.length) r.phase = "ask"; } T.draw(); },
    "mem-square": function (b) {
      var r = T.run(), k = +b.dataset.v; if (r.phase !== "ask" || b.classList.contains("on")) return;
      if (k !== r.goal[r.taps]) { r.wrong = k; return judge(false); }
      b.classList.add("on"); r.taps++; if (r.taps === r.goal.length) judge(true);
    },
    "mem-type": type, "mem-key": function (b) { press(b.dataset.v); }, "mem-cover": cover, "mem-read": read,
    "mem-spot": function (b) { var r = T.run(); if (r.phase !== "ask") return; r.tap = +b.dataset.v; judge(r.hits.indexOf(r.tap) >= 0); },
    "mem-next": function () {
      var r = T.run(), lv = S.level().n, was = S.s.memory.games[r.game].level; r.i++;
      if (r.i < r.of) return r.items ? T.draw() : deal();
      r.xp = S.finishMemory(r.game, r.level, r.right, r.of); r.up = S.s.memory.games[r.game].level > was; r.phase = "done"; T.draw(); T.reward(r.xp, lv);
    },
    "mem-again": function () { var id = T.run().game; T.setRun({ kind: "memory", game: id, level: S.s.memory.games[id].level, phase: "intro", i: 0, right: 0, of: 3 }); T.draw(); }
  };
  document.addEventListener("keydown", function (e) { // digits on a real keyboard
    var r = T.run(); if (!r || r.kind !== "memory" || r.game !== "codes" || r.phase !== "ask" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^\d$/.test(e.key)) press(e.key); else if (e.key === "Backspace") { e.preventDefault(); press("x"); }
  });
  return { page: page, body: body, acts: acts, stop: stop, name: function (id) { return game(id) ? game(id).name : L("Memory"); } };
};
TALIST.memoryIds = ["faces", "route", "codes", "changed", "witness"];
