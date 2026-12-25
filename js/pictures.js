/* Talist — pictures. Every case has a small model scene (pictures/<case id>.webp, made in Blender),
   and some lessons have a figure drawn here as SVG.
   A scene shows only what the text of its case says. It must not give the answer away. */
(function () {
  var ALT = {
    "dry-rectangle": "A wet car park after rain. Between two parked cars is an empty bay with a dry, pale rectangle about the size of a car.",
    "pale-band": "A man in a train seat looks out of the window. His right hand holds a phone, his tanned left hand rests on his thigh. A narrow band of paler skin runs around the ring finger.",
    "flashing-clock": "A bedside table in the morning. The digital clock, plugged into the wall socket, shows 2:40. A phone next to it shows 9:10.",
    "broken-window": "A brick house seen from the garden. There is a large hole in the window, with cracks running to the frame, and the pieces of glass lie outside on the patio. On the desk inside there is a lamp and a loose cable.",
    "newspapers": "A front door with three newspapers on the step, marked Tuesday, Wednesday and Thursday. Through the window you see Monday's paper open on the kitchen table.",
    "three-colleagues": "Ana, Ben and Cara stand behind a counter with their names on it. All three have the same calm expression. Every hook on the key board behind them is empty.",
    "left-hand": "An open notebook on a library table, its handwriting slightly smudged. To the left of it lie a pen and a mug whose handle points to the left.",
    "the-reading": "A fortune-teller and her visitor sit on opposite sides of a crystal ball in a striped tent. She cups her hands around the ball. He leans in with his forearms on the table and looks amazed.",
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
      return [["Perceive", "The floor is wet", l("M0-13C7-4 9 1 9 5a9 9 0 0 1-18 0C-9 1-7-4 0-13z", INK, 2.4)], ["Understand", "Wet tiles are slippery", l("M0-13 15 12H-15zM0-4v7M0 7.500v.2", INK, 2.4)], ["Project", "Someone may fall", c(-6.2, -9.4, 2.9, INK) + l("M-4.300-3.700-1 4.200", INK, 4.6) + l("M-4.500-4.200-9.800-5.600-12.500-11M-4-4.200 1-6.800 2.600-12.500M-1 4.200 5.600 2.200 12.500 5.400M-1 4.500 3.600 7.600 8.800 11.200", INK, 3) + l("M-13 15H13.500", INK, 2.4)]].map(function (a, i) {
        var x = 56 + i * 104; return (i ? arrow(x - 70, 48, x - 40, 48, MUTE) : "") + c(x, 48, 30, i === 2 ? B : CARD) + at(x, 48, 1.1, a[2]) + t(x, 104, a[0], { b: 1, f: INK, s: 14 }) + a[1].replace(/^(.{6,12}) (.+)$/, "$1|$2").split("|").map(function (w, k) { return t(x, 122 + k * 15, w, { s: 12 }); }).join("");
      }).join("");
    }],
    "memory-palace": [172, "One familiar route, four strange pictures.", function () {
      var pic = [r(-19, -21, 25, 40, A, 2) + c(-15, 0, 1.8, INK) + p("M5-11V-6C5-2 0 0 0 5V17a3 3 0 0 0 3 3H15a3 3 0 0 0 3-3V5C18 0 13-2 13-6V-11z", INK) + r(3.5, -15, 11, 4.5, "#ecca86", 1.5) + r(3.5, 7, 11, 7, A, 1), '<ellipse rx="14" ry="19" fill="' + A + '"/><ellipse rx="10" ry="15" fill="' + CARD + '"/>' + p("M3-11-6 2h5l-3 10L6-2H1z", "#ecca86"), p("M-20 18V8h10V-1H0v-9h10v-9h10v37z", A) + [[-15, 13], [-4, 4], [6, -5], [6, 11], [15, -13]].map(function (a) { return r(a[0] - 3.5, a[1] - 3.5, 7, 7, "#ecdfc3") + r(a[0] - 1.5, a[1] - 1.5, 3, 3, B); }).join(""), l("M-20-12V18M-20 12H20V18", A, 4) + r(-18, 0, 36, 10, A, 3) + p("M-10 1C-13-9 12-10 11 1z", "#dca560") + l("M-4-5l2 4M2-5.500l2 4", "#9a6a30", 1.5)];
      return l("M44 60H276", MUTE, 2, 'stroke-dasharray="1 7"') + ["Front door|milk", "Mirror|batteries", "Stairs|stamps", "Bed|bread"].map(function (s, i) { var x = 42 + i * 78.7; s = s.split("|"); return r(x - 33, 22, 66, 76, CARD, 14) + at(x, 62, 1.15, pic[i]) + c(x - 26, 26, 10, "#ecca86") + t(x - 26, 30.500, i + 1, { b: 1, f: "#2b2417" }) + t(x, 120, s[0], { s: 12 }) + t(x, 138, s[1], { b: 1, f: INK, s: 14 }); }).join("");
    }],
    "sky-compass": [268, "The Plough on a summer evening. Go about five times the distance between the two end stars. It circles the North Star: high on spring evenings, low on autumn evenings.", function () {
      // real positions (right ascension, declination), drawn as seen when you face north from 49 degrees of latitude in the middle of July at 22:00 solar time
      var S = { Dubhe: [165.93, 61.75], Merak: [165.46, 56.38], Phecda: [178.46, 53.69], Megrez: [183.86, 57.03], Alioth: [193.51, 55.96], Mizar: [200.98, 54.93], Alkaid: [206.89, 49.31] }, K = 3.3, X = 218, Y = 90, H = Y + 49 * K, q = {};
      Object.keys(S).forEach(function (n) { var a = (S[n][0] - 264) * Math.PI / 180, d = (90 - S[n][1]) * K; q[n] = [+(X + d * Math.sin(a)).toFixed(1), +(Y - d * Math.cos(a)).toFixed(1)]; });
      function j(a) { return "M" + a.map(function (n) { return q[n].join(" "); }).join("L"); }
      function side(n, s, o) { return t(q[n][0] - 11, q[n][1] + 4, s, o || { a: "end" }); }
      function pine(x, h) { return p("M" + x + " " + (H - h) + "l" + h * .26 + " " + h + "h" + -h * .52 + "z", "#173a2d"); }
      return many(34, function (i) { return c((i * 97) % 316 + 2, (i * 61) % 226 + 5, .8, "#9fc0b4"); }) + [[12, 26], [27, 34], [41, 24], [286, 30], [303, 38]].map(function (a) { return pine(a[0], a[1]); }).join("") +
        p("M66 " + H + "v-14l13-10 13 10v14zM92 " + H + "v-10h24v10z", "#173a2d") + r(76, H - 11, 6, 6, "#ecca86") + p("M0 268V" + (H - 1) + "H320V268z", "#1d4435") +
        l(j(["Merak", "Dubhe"]) + "L" + X + " " + Y, "#ecca86", 1.8, 'stroke-dasharray="1 6"') + l(j(["Dubhe", "Merak", "Phecda", "Megrez", "Dubhe"]) + j(["Megrez", "Alioth", "Mizar", "Alkaid"]), "#8fb8a6", 1.4) + Object.keys(q).map(function (n) { return c(q[n][0], q[n][1], 3.4, INK); }).join("") +
        c(X, Y, 9, "#ecca86", 'opacity=".25"') + c(X, Y, 4, "#ecca86") + t(X + 14, Y - 2, "Polaris", { a: "start", b: 1, f: INK, s: 14 }) + t(X + 14, Y + 14, "marks north", { a: "start" }) + t(q.Dubhe[0] + 4, q.Dubhe[1] + 19, "Dubhe", { a: "start" }) + side("Merak", "Merak") + side("Alioth", "The Plough", { a: "end", f: INK, b: 1 }) +
        l("M" + X + " " + (Y + 16) + "V" + (H - 6), "#ecca86", 1.4, 'stroke-dasharray="1 7" opacity=".7"') + t(X, H + 12, "N", { b: 1, f: "#ecca86", s: 15 }) + t(10, H + 11, "horizon", { a: "start" });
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
    "survivorship-bias": [226, "An invented pattern of hits on planes that came back. What do the clean places tell you?", function () {
      // a four-engined bomber from above, with the proportions of a B-17: 31.6 m across, 22.7 m long
      var EDGE = "#8fb8a6", half = p("M8 62 124 81c9 1.500 13 5 13 10.500s-4 10-13 11L8 115z", "#3a5f51") + l("M10 62.300 124 81c9 1.500 13 5 13 10.500s-4 10-13 11L10 115M78 107.500V101.500L128 96.500M24 113.500V107L74 102", EDGE, 1.3) +
        p("M3 181 50 187c6 1 8 3.500 8 6.500s-2 5.500-8 6L3 204z", "#3a5f51") + l("M5 181.300 50 187c6 1 8 3.500 8 6.500s-2 5.500-8 6L5 204M6 197l50-3", EDGE, 1.3) +
        [[36, 48], [74, 54]].map(function (a) { var x = a[0], y = a[1]; return '<ellipse cx="' + x + '" cy="' + (y - 2) + '" rx="16.500" ry="1.900" fill="#c3d5cb" opacity=".55"/>' + p("M" + (x - 7) + " " + (y + 3) + "c0-4 14-4 14 0v24c0 9-4 17-7 21-3-4-7-12-7-21z", "#4d7a69") + l("M" + (x - 7) + " " + (y + 3) + "c0-4 14-4 14 0v24c0 9-4 17-7 21-3-4-7-12-7-21zM" + (x - 7) + " " + (y + 9) + "h14", EDGE, 1.3) + p("M" + (x - 2.500) + " " + (y + .5) + "c0-6 5-6 5 0z", "#c3d5cb"); }).join("");
      var body = "M0 9c6.500 0 10.500 8 11 20l.5 71c0 34-4.500 74-7.500 104L0 216l-4-12c-3-30-7.500-70-7.500-104l.5-71C-10.500 17-6.500 9 0 9z", GLASS = "#bcd6cd";
      return at(160, 0, 1, '<g transform="scale(-1 1)">' + half + "</g>" + half + p(body, "#4d7a69") + l(body, EDGE, 1.5) + p("M-7 19C-5 10.500 5 10.500 7 19z", GLASS) + p("M-7.500 38c2-5.500 13-5.500 15 0l-1.500 5h-12z", GLASS) + l("M0 33.500V43M-10.800 100h21.600M-9.300 142H9.300", EDGE, 1.1) + c(0, 55, 5, "#3a5f51") + l("M-1.700 53V46M1.700 53V46", GLASS, 1.3) + l("M0 172V212", GLASS, 2.6)) +
        [[-128, 90], [-118, 97], [-109, 86], [-98, 97], [-92, 87], [-103, 91], [96, 95], [104, 85], [111, 95], [120, 88], [129, 95], [56, 107], [-54, 104], [-5, 115], [5, 126], [-3, 136], [4, 150], [-3, 160], [-24, 191], [-42, 194], [30, 189], [45, 195]].map(function (a) { return c(160 + a[0], a[1], 3.200, "#ecca86"); }).join("") + t(105, 34, "engines", { s: 12.5 }) + t(215, 34, "engines", { s: 12.5 });
    }]
  };
  function figure(id) {
    var f = F[id]; if (!f) return "";
    var s = f[2](); if (Array.isArray(s)) s = s.join("");
    return '<figure class="figure"><svg viewBox="0 0 320 ' + f[0] + '" role="img" aria-label="' + f[1].replace(/"/g, "&quot;") + '">' + s + "</svg><figcaption>" + f[1] + "</figcaption></figure>";
  }
  TALIST.pictures = { scene: scene, figure: figure, ids: Object.keys(ALT) };
})();
