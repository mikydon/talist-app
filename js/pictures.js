/* Talist — pictures. Every case has a small model scene (pictures/<case id>.webp, made in Blender),
   and some lessons have a figure drawn here as SVG.
   A scene shows only what the text of its case says. It must not give the answer away. */
(function () {
  var ALT = {
    "dry-rectangle": "A wet car park after rain. Between two parked cars is an empty bay with a dry, pale rectangle about the size of a car.",
    "pale-band": "A man in a train seat looks out of the window. His right hand holds a phone, his tanned left hand rests on his thigh. A narrow band of paler skin runs around the ring finger.",
    "flashing-clock": "A bedside table in the morning. The digital clock, plugged into the wall socket, shows 2:40. A phone next to it shows 9:10.",
    "broken-window": "A brick house seen from the garden. The window is broken and the pieces of glass lie outside on the patio. On the desk inside there is a lamp and a loose cable.",
    "newspapers": "A front door with three newspapers on the step, marked Tuesday, Wednesday and Thursday. Through the window you see Monday's paper open on the kitchen table.",
    "three-colleagues": "Ana, Ben and Cara stand behind a counter with their names on it. All three have the same calm expression. Every hook on the key board behind them is empty.",
    "left-hand": "An open notebook on a library table, its handwriting slightly smudged. To the left of it lie a pen and a mug whose handle points to the left.",
    "the-reading": "A fortune-teller and her visitor sit on opposite sides of a crystal ball in a striped tent. She cups her hands around the ball, he looks amazed.",
    "the-screening": "Staff queue at two screening gates in the lobby of a company. The left gate is green and a man walks on. The right gate has turned red and the woman in it lifts her hands.",
    "nervous-witness": "A man sits at a table in an interview room. His elbow is raised, his hand is on the back of his neck, and he looks away.",
    "one-way-tracks": "A log cabin in fresh snow beside a cleared road. A single line of footprints leads from the edge of the road to the door.",
    "sunrise-photo": "A photo of a rooftop terrace above red roofs and a church tower, marked “Breakfast at sunrise”. The long shadows of the chairs fall to the right. Next to it lies a map with the terrace, the tower north of it and an arrow pointing north.",
    "fast-drive": "Two monitors with the same red car: at the office gate at 18:10 and at a petrol station at 18:50. A sign between them says 96 kilometres.",
    "theater-note": "A handwritten note on an office desk: “Meet me at the theater on 11/13. Bring the gray folder.” A grey folder lies beside it. Behind it stands a small model of the clock tower in London.",
    "silent-log": "A closed shop door, an open and empty cash box, and a door log with two entries: Friday 18:02 closed, Monday 7:55 opened.",
    "four-rooms": "A corridor with four doors, numbered 1 to 4 from left to right. Light shines from behind door 4.",
    "two-interviews": "A dark street of old town houses at night. A witness watches a van drive away. Its colour is hard to make out.",
    "speed-sign": "A crossing in a town with a café on the corner, three cars and a new warning sign.",
    "two-hospitals": "Two hospitals side by side, each with an ambulance in front. The signs say North 73% and South 92%.",
    "the-match": "A magnifying glass over an incomplete fingerprint. Behind the window lies a city at night, house behind house with lit windows."
  };
  function scene(id, small) { // small: a preview in a list, where the title already says what it is
    return ALT[id] ? '<img class="pic" src="pictures/' + id + '.webp" width="1080" height="600" alt="' + (small ? "" : ALT[id]) + '"' + (small ? ' loading="lazy"' : "") + ' decoding="async">' : "";
  }

  /* ---------- figures ---------- */
  var INK = "#ecf5f0", SOFT = "#c3d5cb", MUTE = "#94ada1", LINE = "#38544a", A = "#2fa87a", B = "#c98500", CARD = "#1d352b";
  function r(x, y, w, h, f, rx, more) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + f + '"' + (more ? " " + more : "") + "/>"; }
  function c(x, y, q, f, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"' + (more ? " " + more : "") + "/>"; }
  function l(d, s, w, more) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (more ? " " + more : "") + "/>"; }
  function p(d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; }
  function t(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 12.5) + '" fill="' + (o.f || SOFT) + '" font-weight="' + (o.b ? 650 : 500) + '" text-anchor="' + (o.a || "middle") + '">' + s + "</text>"; }
  function many(n, fn) { var s = ""; for (var i = 0; i < n; i++) s += fn(i); return s; }
  function arrow(x1, y1, x2, y2, f) { var a = Math.atan2(y2 - y1, x2 - x1), q = function (d) { return (x2 - 8 * Math.cos(a + d)).toFixed(1) + " " + (y2 - 8 * Math.sin(a + d)).toFixed(1); }; return l("M" + x1 + " " + y1 + "L" + x2 + " " + y2 + "M" + q(.5) + "L" + x2 + " " + y2 + "L" + q(-.5), f, 2); }
  function at(x, y, k, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + k + ')">' + s + "</g>"; }

  var F = {
    "situation-awareness": [150, "Three levels, each built on the one before.", function () {
      return [["Perceive", "The floor is wet", l("M0-13C7-4 9 1 9 5a9 9 0 0 1-18 0C-9 1-7-4 0-13z", INK, 2.4)], ["Understand", "Wet tiles are slippery", l("M0-13 15 12H-15zM0-4v7M0 7.500v.2", INK, 2.4)], ["Project", "Someone may fall", c(3, -11, 3.6, INK) + l("M-13 12H14M1-5-4 3l7 2 6 6M-4 3l-8-3M0-3l9-3", INK, 2.4)]].map(function (a, i) {
        var x = 56 + i * 104; return (i ? arrow(x - 70, 48, x - 40, 48, MUTE) : "") + c(x, 48, 30, i === 2 ? B : CARD) + at(x, 48, 1.1, a[2]) + t(x, 104, a[0], { b: 1, f: INK, s: 14 }) + a[1].replace(/^(.{6,12}) (.+)$/, "$1|$2").split("|").map(function (w, k) { return t(x, 122 + k * 15, w, { s: 12 }); }).join("");
      }).join("");
    }],
    "memory-palace": [172, "One familiar route, four strange pictures.", function () {
      var pic = [r(-19, -21, 25, 40, A, 2) + c(-15, 0, 1.8, INK) + p("M5-11V-6C5-2 0 0 0 5V17a3 3 0 0 0 3 3H15a3 3 0 0 0 3-3V5C18 0 13-2 13-6V-11z", INK) + r(3.5, -15, 11, 4.5, "#ecca86", 1.5) + r(3.5, 7, 11, 7, A, 1), '<ellipse rx="14" ry="19" fill="' + A + '"/><ellipse rx="10" ry="15" fill="' + CARD + '"/>' + p("M3-11-6 2h5l-3 10L6-2H1z", "#ecca86"), p("M-20 18V8h10V-1H0v-9h10v-9h10v37z", A) + [[-15, 13], [-4, 4], [6, -5], [6, 11], [15, -13]].map(function (a) { return r(a[0] - 3.5, a[1] - 3.5, 7, 7, "#ecdfc3") + r(a[0] - 1.5, a[1] - 1.5, 3, 3, B); }).join(""), l("M-20-12V18M-20 12H20V18", A, 4) + r(-18, 0, 36, 10, A, 3) + p("M-10 1C-13-9 12-10 11 1z", "#dca560") + l("M-4-5l2 4M2-5.500l2 4", "#9a6a30", 1.5)];
      return l("M44 60H276", MUTE, 2, 'stroke-dasharray="1 7"') + ["Front door|milk", "Mirror|batteries", "Stairs|stamps", "Bed|bread"].map(function (s, i) { var x = 42 + i * 78.7; s = s.split("|"); return r(x - 33, 22, 66, 76, CARD, 14) + at(x, 62, 1.15, pic[i]) + c(x - 26, 26, 10, "#ecca86") + t(x - 26, 30.500, i + 1, { b: 1, f: "#2b2417" }) + t(x, 120, s[0], { s: 12 }) + t(x, 138, s[1], { b: 1, f: INK, s: 14 }); }).join("");
    }],
    "sky-compass": [216, "The Plough on an autumn evening. Go about five times the distance between the two end stars.", function () {
      // real positions (right ascension, declination), drawn as seen when you face north
      var S = { Dubhe: [165.93, 61.75], Merak: [165.46, 56.38], Phecda: [178.46, 53.69], Megrez: [183.86, 57.03], Alioth: [193.51, 55.96], Mizar: [200.98, 54.93], Alkaid: [206.89, 49.31] }, q = {};
      Object.keys(S).forEach(function (n) { var a = (S[n][0] + 14) * Math.PI / 180, d = (90 - S[n][1]) * 4.1; q[n] = [+(214 + d * Math.sin(a)).toFixed(1), +(30 - d * Math.cos(a)).toFixed(1)]; });
      function j(a) { return "M" + a.map(function (n) { return q[n].join(" "); }).join("L"); }
      return many(26, function (i) { return c((i * 97) % 316 + 2, (i * 53) % 178 + 4, .8, "#9fc0b4"); }) + p("M0 216V196C60 186 110 200 170 194S280 186 320 196V216z", "#1d4435") + l(j(["Merak", "Dubhe"]) + "L214 30", "#ecca86", 1.8, 'stroke-dasharray="1 6"') + l(j(["Dubhe", "Merak", "Phecda", "Megrez", "Dubhe"]) + j(["Megrez", "Alioth", "Mizar", "Alkaid"]), "#8fb8a6", 1.4) + Object.keys(q).map(function (n) { return c(q[n][0], q[n][1], 3.4, INK); }).join("") + c(214, 30, 9, "#ecca86", 'opacity=".25"') + c(214, 30, 4, "#ecca86") + t(230, 28, "Polaris", { a: "start", b: 1, f: INK, s: 14 }) + t(230, 44, "marks north", { a: "start" }) + t(q.Dubhe[0] + 11, q.Dubhe[1] + 4, "Dubhe", { a: "start" }) + t(q.Merak[0] + 11, q.Merak[1] + 6, "Merak", { a: "start" }) + t(q.Mizar[0] - 14, q.Mizar[1] - 16, "The Plough", { f: INK, b: 1 }) + l("M214 176v13", "#ecca86", 2) + t(214, 209, "N", { b: 1, f: "#ecca86", s: 15 });
    }],
    "anchoring": [160, "What the wheel showed, and the median answer that followed.", function () {
      function x(v) { return 24 + v * 2.72; }
      return [0, 25, 50, 75, 100].map(function (v) { return l("M" + x(v) + " 14V126", LINE, 1) + t(x(v), 142, v + "%", { f: MUTE, s: 12 }); }).join("") + [[10, 25, 38], [65, 45, 98]].map(function (a) { return l("M" + x(a[0]) + " " + a[2] + "H" + x(a[1]), SOFT, 2) + c(x(a[0]), a[2], 7, "#11211b", 'stroke="' + B + '" stroke-width="3"') + c(x(a[1]), a[2], 7, A) + t(x(a[0]), a[2] - 14, "wheel " + a[0]) + t(x(a[1]), a[2] + 23, "answer " + a[1], { b: 1, f: INK }); }).join("");
    }],
    "overconfidence": [216, "A sketch, not data. On the straight line, people are right as often as they say.", function () {
      return l("M52 16V170H300", LINE, 1.5) + l("M52 170L290 20", SOFT, 2, 'stroke-dasharray="2 6"') + l("M100 146C160 118 230 100 290 72", B, 3) + c(290, 72, 5, B) + l("M290 30V62", INK, 1.5) + t(296, 50, "gap", { a: "start", b: 1, f: INK }) + t(180, 72, "well calibrated", { a: "end" }) + t(232, 124, "overconfident", { a: "start" }) + t(176, 204, "How sure people feel", { s: 13 }) + t(290, 187, "100%", { f: MUTE, s: 12 }) + '<g transform="rotate(-90 22 94)">' + t(22, 98, "How often they are right", { s: 13 }) + "</g>";
    }],
    "conformity": [186, "Cards like Asch's. Which line on the right is as long as the one on the left?", function () {
      return r(26, 12, 84, 150, "#ecdfc3", 8) + r(146, 12, 150, 150, "#ecdfc3", 8) + r(65, 42, 6, 96, "#2b2417", 1) + [[178, 72, "A"], [221, 114, "B"], [264, 96, "C"]].map(function (a) { return r(a[0] - 3, 138 - a[1], 6, a[1], "#2b2417", 1) + t(a[0], 156, a[2], { b: 1, f: "#2b2417", s: 13 }); }).join("");
    }],
    "correlation-causation": [178, "The two results rise together because they share a cause.", function () {
      function box(x, y, w, s, f, k) { return r(x - w / 2, y - 18, w, 36, f, 12) + t(x, y + 5, s, { b: 1, f: k || INK, s: 13.5 }); }
      return arrow(140, 52, 88, 106, SOFT) + arrow(180, 52, 232, 106, SOFT) + l("M144 128H172", B, 2.5, 'stroke-dasharray="1 7"') + box(160, 32, 116, "Hot weather", "#ecca86", "#2b2417") + box(76, 128, 116, "Ice cream sales", CARD) + box(240, 128, 126, "Swim accidents", CARD) + t(160, 168, "a link, but not a cause", { s: 13 });
    }],
    "simpsons-paradox": [226, "Success with kidney stones. The winner changes only in the total.", function () {
      return r(16, 6, 12, 12, A, 3) + t(34, 16.500, "Open surgery", { a: "start" }) + r(130, 6, 12, 12, B, 3) + t(148, 16.500, "Newer method", { a: "start" }) + l("M14 184H306", LINE, 1.5) + [["Small stones", 93, 87], ["Large stones", 73, 69], ["All together", 78, 83]].map(function (g, i) { var x = 60 + i * 100, k = 1.35; function b(X, v, f, win) { var h = v * k, y = 184 - h; return '<path d="M' + X + " 184V" + (y + 4) + "q0-4 4-4h24q4 0 4 4V184z\" fill=\"" + f + '"/>' + t(X + 16, y - 6, v + "%", { b: win, f: win ? INK : SOFT, s: 13 }); } return (i === 2 ? r(x - 46, 32, 92, 184, "#ffffff0d", 12) : "") + b(x - 33, g[1], A, g[1] > g[2]) + b(x + 1, g[2], B, g[2] > g[1]) + t(x, 205, g[0], { f: i === 2 ? INK : SOFT, b: i === 2 }); }).join("");
    }],
    "base-rates": [246, "1,000 people take the test. Of the 51 positive results, one is right.", function () {
      return many(1000, function (i) { var X = 10 + Math.floor(i / 25) * 7.7, y = 8 + (i % 25) * 6.4; return i === 0 ? c(X, y, 3, INK, 'stroke="' + INK + '" stroke-width="1.500"') : '<circle cx="' + X.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.300" fill="' + (i <= 50 ? B : "#31584a") + '"/>'; }) + [[INK, "1 is ill and tests positive"], [B, "50 are healthy, false alarm"], ["#31584a", "949 are healthy and test negative"]].map(function (a, i) { return c(14, 188 + i * 21, 5, a[0]) + t(28, 192.500 + i * 21, a[1], { a: "start", s: 13 }); }).join("");
    }],
    "prosecutors-fallacy": [116, "51 people match. The trace alone can't tell you which of them left it.", function () {
      return many(51, function (i) { var x = 16 + (i % 17) * 18, y = 18 + Math.floor(i / 17) * 34; return c(x, y, 4.500, "#ecca86") + p("M" + (x - 7) + " " + (y + 19) + "c0-9 3-12 7-12s7 3 7 12z", "#ecca86"); });
    }],
    "regression-to-mean": [178, "An invented series of landings. After an extreme, the next one is usually more ordinary.", function () {
      var v = [52, 44, 56, 92, 58, 47, 54, 10, 45, 55], P = v.map(function (y, i) { return [22 + i * 30.500, 150 - y * 1.25]; });
      return l("M12 87H308", SOFT, 1.500, 'stroke-dasharray="2 6"') + t(12, 112, "average", { a: "start" }) + l("M" + P.map(function (a) { return a.join(" "); }).join("L"), "#5d8a78", 2) + P.map(function (a, i) { var x = i === 3 || i === 7; return c(a[0], a[1], x ? 7 : 4.500, x ? B : A); }).join("") + t(P[3][0], 20, "excellent", { b: 1, f: INK }) + t(P[3][0] + 14, 38, "“Well done!”", { a: "start" }) + t(P[7][0], 164, "terrible", { b: 1, f: INK }) + t(P[7][0] - 14, 142, "“What was that?”", { a: "end" });
    }],
    "survivorship-bias": [222, "An invented pattern of hits on planes that came back. What do the clean places tell you?", function () {
      var body = "M160 10c9 0 13 14 13 30v30l118 26c8 2 11 8 11 16v8l-129-8v50l34 16v14l-47-6-47 6v-14l34-16v-50L18 120v-8c0-8 3-14 11-16l118-26V40c0-16 4-30 13-30z";
      return p(body, "#3a5f51") + l(body, "#8fb8a6", 1.800) + [106, 214].map(function (x) { return r(x - 9, 66, 18, 44, "#4d7a69", 8) + l("M" + (x - 20) + " 64H" + (x + 20), "#8fb8a6", 3); }).join("") + '<ellipse cx="160" cy="46" rx="6" ry="13" fill="#bcd6cd"/>' + [[40, 108], [52, 102], [61, 112], [74, 101], [82, 110], [33, 114], [238, 102], [247, 112], [259, 105], [268, 113], [281, 107], [290, 113], [155, 118], [165, 130], [157, 142], [164, 154], [138, 186], [184, 188], [128, 190], [195, 184]].map(function (a) { return c(a[0], a[1], 3.400, "#ecca86"); }).join("") + t(106, 48, "engine", { s: 12 }) + t(214, 48, "engine", { s: 12 });
    }]
  };
  function figure(id) {
    var f = F[id]; if (!f) return "";
    var s = f[2](); if (Array.isArray(s)) s = s.join("");
    return '<figure class="figure"><svg viewBox="0 0 320 ' + f[0] + '" role="img" aria-label="' + f[1].replace(/"/g, "&quot;") + '">' + s + "</svg><figcaption>" + f[1] + "</figcaption></figure>";
  }
  TALIST.pictures = { scene: scene, figure: figure, ids: Object.keys(ALT) };
})();
