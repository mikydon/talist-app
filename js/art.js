/* Talist — icons, the knowledge map and the observation tray (all inline SVG). */
(function () {
  var I = {
    home: '<path d="M4 11.2 12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.500A1.500 1.500 0 0 1 4 19z"/>',
    explore: '<circle cx="12" cy="12" r="8.500"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
    practice: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
    progress: '<path d="M4 20h16M7 16.500v-4M12 16.500V5M17 16.500V9"/>',
    mind: '<path d="M9 20.500v-3H7.500A1.500 1.500 0 0 1 6 16v-2.500l-1.700-.6L6 9.800A6.500 6.500 0 1 1 15.500 16v4.500"/><path d="M12.500 7.500a2 2 0 1 0 1.500 3.300"/>',
    people: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3.500 19c.4-3.300 2.600-5 5.500-5s5.100 1.700 5.500 5M15.500 5.700a3 3 0 0 1 0 5.600M17 14.300c2 .6 3.200 2.200 3.500 4.700"/>',
    scale: '<path d="M12 4v16M8 20h8M5 7.500 12 6l7 1.500M5 7.500 2.800 13a2.400 2.400 0 0 0 4.400 0zM19 7.500 16.800 13a2.400 2.400 0 0 0 4.400 0z"/>',
    lens: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',
    back: '<path d="m14.500 5.500-6.500 6.500 6.500 6.500"/>', next: '<path d="m9.500 5.500 6.500 6.500-6.500 6.500"/>',
    save: '<path d="M7 4.500h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.500a1 1 0 0 1 1-1z"/>',
    check: '<path d="m5.500 12.500 4.200 4.200 8.800-9.400"/>', cross: '<path d="m7 7 10 10M17 7 7 17"/>',
    flame: '<path d="M12 3.500c.6 3.300 5.500 5.300 5.500 10.300a5.500 5.500 0 0 1-11 0c0-2 .9-3.300 2-4.500.2 1.300.8 2.100 1.700 2.500C10 8.600 10.500 5.600 12 3.500z"/>',
    book: '<path d="M12 6.500C10 5 7 4.700 4 5v13.500c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500V20"/>',
    eye: '<path d="M2.800 12S6.300 5.800 12 5.800 21.200 12 21.200 12 17.700 18.200 12 18.200 2.800 12 2.800 12z"/><circle cx="12" cy="12" r="2.800"/>',
    cards: '<rect x="7.500" y="4" width="12" height="14.500" rx="2"/><path d="M4.500 7.500V19a2 2 0 0 0 2 2h9"/>',
    folder: '<path d="M3.500 18V6.500A1.500 1.500 0 0 1 5 5h4.200l2 2.500H19A1.500 1.500 0 0 1 20.500 9v9a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 18z"/>',
    quiz: '<path d="M8.800 9a3.300 3.300 0 1 1 4.900 2.900c-1.100.6-1.700 1.200-1.700 2.600"/><circle cx="12" cy="18" r=".9" fill="currentColor"/>',
    star: '<path d="m12 4 2.400 5.100 5.600.7-4.100 3.800 1.100 5.500L12 16.400 7 19.100l1.100-5.500L4 9.800l5.600-.7z"/>',
    lock: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>'
  };
  function icon(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + "</svg>"; }

  /* ---------- knowledge map: one pin per lesson, joined by the thread of the recommended path ---------- */
  function curve(p, only) { // the whole thread, or just the segment that starts at pin `only`
    var from = only === undefined ? 0 : only, to = only === undefined ? p.length - 1 : only + 1, d = "M" + p[from].join(" ");
    for (var i = from; i < to; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c, k = 6;
      d += "C" + [b[0] + (c[0] - a[0]) / k, b[1] + (c[1] - a[1]) / k, c[0] - (e[0] - b[0]) / k, c[1] - (e[1] - b[1]) / k, c[0], c[1]].map(function (n) { return n.toFixed(1); }).join(" ");
    }
    return d;
  }
  var RELATED = [["inattentional-blindness", "traces"], ["reconstructive-memory", "hindsight-bias"], ["confirmation-bias", "testing-hypotheses"], ["availability-heuristic", "base-rates"], ["fundamental-attribution", "reading-faces"], ["conformity", "lateral-reading"], ["observational-reasoning", "abductive-reasoning"], ["cold-reading", "base-rates"], ["strangers-faces", "reconstructive-memory"], ["anchoring", "fermi-estimation"], ["writing-style", "prosecutors-fallacy"], ["asking-questions", "reconstructive-memory"]];
  function place(big) { // every stage gets its own band, and the path winds through them from side to side
    var y = big ? 18 : 24, right = true, at = {}, names = [], n = 0;
    TALIST.stages.forEach(function (st, s) {
      var L = TALIST.lessons.filter(function (l) { return l.stage === s; }), rows = Math.ceil(L.length / 7), per = Math.ceil(L.length / rows);
      if (big) { names.push([st.name, y, s && right]); y += 34; }
      for (var r = 0; r < rows; r++) {
        var row = L.slice(r * per, r * per + per), gap = 296 / Math.max(5, row.length - 1);
        row.forEach(function (l, i) { var x = 32 + i * gap; n++; at[l.id] = [Math.round(right ? x : 360 - x), Math.round(y + (big ? 8 : 6) * Math.sin(n * 2.4))]; });
        right = !right; y += big ? 62 : 36;
      }
    });
    return { at: at, names: names, h: y - (big ? 26 : 12) };
  }
  function map(links) {
    var L = TALIST.lessons, S = TALIST.store, next = S.nextLesson(), P = place(links), at = P.at, pts = L.map(function (l) { return at[l.id]; });
    var s = '<svg class="map' + (links ? " map-big" : "") + '" viewBox="' + (links ? "0 0 360 " + P.h : "14 6 332 " + (P.h - 6)) + '" ' + (links ? 'role="group" aria-label="Knowledge map"' : 'aria-hidden="true"') + ">";
    s += RELATED.map(function (r) { var a = at[r[0]], b = at[r[1]]; return '<path class="rel" d="M' + a.join(" ") + "L" + b.join(" ") + '"/>'; }).join("");
    s += '<path class="thread" d="' + curve(pts) + '"/>';
    for (var i = 0; i < L.length - 1; i++) if (S.isDone(L[i].id) && S.isDone(L[i + 1].id)) s += '<path class="thread on" d="' + curve(pts, i) + '"/>';
    if (links) s += P.names.map(function (t) { return '<text x="' + (t[2] ? '339" text-anchor="end' : 21) + '" y="' + t[1] + '">' + t[0] + "</text>"; }).join("");
    s += L.map(function (l) {
      var done = S.isDone(l.id), is = done ? "done" : l === next ? "next" : "", x = at[l.id][0], y = at[l.id][1], r = links ? 11 : 6;
      var pin = (is === "next" ? '<circle class="halo" cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '"/>' : "") + '<circle class="pin ' + is + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>' +
        (links ? done ? '<path class="tick" d="M' + (x - 4.500) + " " + (y + .5) + 'l3 3 6-6.500"/>' : '<circle class="dot ' + is + '" cx="' + x + '" cy="' + y + '" r="2.500"/>' : "");
      return links ? '<a href="#/lesson/' + l.id + '" aria-label="' + l.title + (done ? ", completed" : l === next ? ", next lesson" : "") + '"><title>' + l.title + '</title><circle class="hit" cx="' + x + '" cy="' + y + '" r="21"/>' + pin + "</a>" : pin;
    }).join("");
    return s + "</svg>";
  }

  /* ---------- observation tray ---------- */
  var D = "#1b1410"; // detail colour
  var things = {
    key: '<circle cx="19" cy="32" r="12" fill="C"/><circle cx="17" cy="32" r="4.500" fill="' + D + '"/><path d="M30 29h27v6h-5v7h-6v-7h-4v5h-6v-5h-6z" fill="C"/>',
    cup: '<path d="M46 26h4a8 8 0 0 1 0 17h-5" fill="none" stroke="C" stroke-width="5"/><path d="M12 19h36v20a12 12 0 0 1-12 12H24a12 12 0 0 1-12-12z" fill="C"/><ellipse cx="30" cy="19" rx="18" ry="4.500" fill="' + D + '" opacity=".75"/>',
    book: '<path d="M14 10h34a3 3 0 0 1 3 3v41H17a4 4 0 0 1-4-4V11z" fill="C"/><path d="M17 47h34v7H17a3.500 3.500 0 0 1 0-7z" fill="#f4ecd8"/><path d="M22 19h20M22 26h13" stroke="' + D + '" stroke-width="3" stroke-linecap="round" opacity=".6"/>',
    watch: '<path d="M24 4h16l2 14H22zM22 46h20l-2 14H24z" fill="C"/><circle cx="32" cy="32" r="17" fill="C"/><circle cx="32" cy="32" r="12.500" fill="#f4ecd8"/><path d="M32 24v8l6 4" fill="none" stroke="' + D + '" stroke-width="3" stroke-linecap="round"/>',
    button: '<circle cx="32" cy="32" r="21" fill="C"/><circle cx="32" cy="32" r="14.500" fill="none" stroke="' + D + '" stroke-width="2" opacity=".35"/><g fill="' + D + '"><circle cx="27" cy="27" r="3"/><circle cx="37" cy="27" r="3"/><circle cx="27" cy="37" r="3"/><circle cx="37" cy="37" r="3"/></g>',
    envelope: '<rect x="7" y="15" width="50" height="34" rx="3" fill="C"/><path d="m8 17 24 19 24-19" fill="none" stroke="' + D + '" stroke-width="3" stroke-linejoin="round" opacity=".6"/>',
    candle: '<path d="M32 5c5 6 6 9 6 11.500a6 6 0 0 1-12 0C26 14 27 11 32 5z" fill="#ffb84d"/><rect x="24" y="24" width="16" height="30" rx="2" fill="C"/><path d="M14 54h36v4H14z" fill="#b9a488"/><path d="M32 20v5" stroke="' + D + '" stroke-width="2"/>',
    glasses: '<g fill="none" stroke="C" stroke-width="5"><circle cx="18" cy="35" r="11"/><circle cx="46" cy="35" r="11"/><path d="M29 33c2-2 4-2 6 0M7 33 4 22M57 33l3-11"/></g>',
    pen: '<path d="m13 51 4-13L42 13l9 9-25 25z" fill="C"/><path d="m13 51 4-13 9 9z" fill="#f4ecd8"/><path d="m13 51 1.500-5 3.500 3.500z" fill="' + D + '"/><path d="m38 17 9 9" stroke="' + D + '" stroke-width="2" opacity=".5"/>',
    die: '<rect x="12" y="12" width="40" height="40" rx="8" fill="C"/><g fill="' + D + '"><circle cx="22.500" cy="22.500" r="3.600"/><circle cx="41.500" cy="22.500" r="3.600"/><circle cx="32" cy="32" r="3.600"/><circle cx="22.500" cy="41.500" r="3.600"/><circle cx="41.500" cy="41.500" r="3.600"/></g>',
    padlock: '<path d="M21 30V20a11 11 0 0 1 22 0v10" fill="none" stroke="#c4ccd0" stroke-width="5"/><rect x="13" y="28" width="38" height="29" rx="5" fill="C"/><circle cx="32" cy="40" r="4" fill="' + D + '"/><path d="M32 41v8" stroke="' + D + '" stroke-width="3.500" stroke-linecap="round"/>',
    apple: '<path d="M32 21c-4-5-20-5-20 11 0 12 8 24 14 24 3 0 4-1.500 6-1.500S35 56 38 56c6 0 14-12 14-24 0-16-16-16-20-11z" fill="C"/><path d="M32 20c0-6 2-10 6-13" fill="none" stroke="#8a5a34" stroke-width="3.500" stroke-linecap="round"/>',
    umbrella: '<path d="M6 34C7 18 18 9 32 9s25 9 26 25c-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0z" fill="C"/><path d="M32 6v43a6 6 0 0 0 12 0" fill="none" stroke="#d8c7a6" stroke-width="3.500" stroke-linecap="round"/>',
    bell: '<path d="M32 8a4 4 0 0 1 4 4c8 2 12 8 12 17 0 9 3 12 6 15H10c3-3 6-6 6-15 0-9 4-15 12-17a4 4 0 0 1 4-4z" fill="C"/><path d="M25 48a7 7 0 0 0 14 0z" fill="' + D + '" stroke="C" stroke-width="2"/>'
  };
  var colours = { red: "#e8604f", blue: "#57a3f0", yellow: "#f3c94c", green: "#4fc98d", white: "#f3efe4" };
  function thing(name, colour) { return '<svg viewBox="0 0 64 64" aria-hidden="true">' + things[name].replace(/"C"/g, '"' + colours[colour] + '"') + "</svg>"; }

  /* ---------- portraits for Names and faces ---------- */
  var SKIN = ["#f3cfb3", "#e2ad86", "#c68a5f", "#94603d", "#6b432b"], HAIR = ["#2a1d18", "#5b3a26", "#a5672f", "#d9b066", "#b0492a", "#b9b9b4"], WEAR = ["#d9695b", "#5a90cf", "#d8a83f", "#57a884", "#8c74b8", "#c9c2b2"], WALL = ["#2c5a4a", "#574a2c", "#2f4d63", "#593a3a", "#48405f"];
  var CAP = "M31 55c-3-25 11-37 29-37s32 12 29 37c-3-11-9-18-14-21-10 4-20 4-30 0-5 3-11 10-14 21z";
  var STYLES = { // [behind the head, in front of it]
    long: ['<path d="M27 58c-3-30 13-44 33-44s36 14 33 44l3 46H24z"/>', '<path d="M60 22C42 25 34 38 32 60c-6-26 8-43 28-43s34 17 28 43C86 38 78 25 60 22z"/>'],
    bob: ['<path d="M25 56c0-28 15-41 35-41s35 13 35 41v26c0 6-7 7-11 4H36c-4 3-11 2-11-4z"/>', '<path d="M32 52c1-22 12-31 28-31s27 9 28 31c-17-9-39-9-56 0z"/>'],
    bun: ['<circle cx="60" cy="12" r="11"/>', '<path d="M31 55c-1-24 11-36 29-36s30 12 29 36c-4-14-13-22-29-22s-25 8-29 22z"/>'],
    pony: ['<path d="M84 26c20 2 26 32 14 62-8-8-12-26-14-40z"/>', '<path d="M31 55c-1-24 11-36 29-36s30 12 29 36c-6-13-10-17-20-21-14 8-30 6-38 21z"/>'],
    afro: ['<circle cx="60" cy="44" r="38"/>', '<path d="M32 52c0-20 10-28 28-28s28 8 28 28c-8-10-16-13-28-13s-20 3-28 13z"/>'],
    short: ["", '<path d="' + CAP + '"/>'],
    side: ["", '<path d="M30 58c-5-28 11-42 31-42 22 0 33 15 28 42-3-10-6-17-11-21-14 5-28 4-36-1-6 5-10 12-12 22z"/>'],
    curls: ["", '<circle cx="36" cy="38" r="9"/><circle cx="44" cy="27" r="10"/><circle cx="57" cy="22" r="10"/><circle cx="71" cy="24" r="10"/><circle cx="82" cy="34" r="10"/><circle cx="87" cy="46" r="6"/><circle cx="33" cy="48" r="6"/>'],
    bald: ["", '<path d="M31 60c-4-8-3-16 0-20 2 6 2 12 2 18zM89 60c4-8 3-16 0-20-2 6-2 12-2 18z"/>']
  };
  var ofSex = { f: ["long", "bob", "bun", "pony", "afro"], m: ["short", "side", "curls", "bald", "afro"] };
  function portrait(p) {
    var skin = SKIN[p.skin], hair = HAIR[p.hair], h = STYLES[p.style], ink = "#231a16", old = p.hair === 5;
    return '<svg class="face" viewBox="0 0 120 130" aria-hidden="true"><rect width="120" height="130" fill="' + WALL[p.wall] + '"/><g fill="' + hair + '">' + h[0] + "</g>" +
      '<path d="M12 132c0-25 20-34 48-34s48 9 48 34z" fill="' + WEAR[p.wear] + '"/><path d="M49 80h22v19c-3 9-19 9-22 0z" fill="' + skin + '"/><path d="M49 86c6 7 16 7 22 0v6c-6 6-16 6-22 0z" fill="#0002"/>' +
      '<g fill="' + skin + '"><ellipse cx="31" cy="60" rx="5" ry="8"/><ellipse cx="89" cy="60" rx="5" ry="8"/><path d="M32 52c0-20 12-30 28-30s28 10 28 30c0 24-12 40-28 40S32 76 32 52z"/></g>' +
      (p.beard ? '<path d="M32 58c2 6 5 10 10 11 5-5 31-5 36 0 5-1 8-5 10-11 0 24-12 36-28 36S32 82 32 58z" fill="' + hair + '"/>' : "") +
      '<g fill="' + hair + '">' + h[1] + "</g>" +
      '<g fill="none" stroke="' + (old ? "#8d8d88" : p.hair === 3 ? "#a37c3a" : hair) + '" stroke-width="3" stroke-linecap="round"><path d="M42 50c3-3 8-3 11-1M67 49c3-2 8-2 11 1"/></g><g fill="' + ink + '"><circle cx="48" cy="58" r="3.200"/><circle cx="72" cy="58" r="3.200"/></g>' +
      '<path d="M60 60c-1 5-4 8-3 10 1 1.500 4 1.500 6 .5" fill="none" stroke="#0005" stroke-width="2.200" stroke-linecap="round"/><path d="' + (p.smile ? "M50 78c5 6 15 6 20 0z" : "M51 79c5 3 13 3 18 0") + '" fill="' + (p.smile ? "#fff" : "none") + '" stroke="' + (p.beard ? "#e6b8a4" : "#8c3f37") + '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>' +
      (p.glasses ? '<g fill="#ffffff1f" stroke="' + ink + '" stroke-width="2.600"><circle cx="47" cy="59" r="10"/><circle cx="73" cy="59" r="10"/><path d="M57 58c2-1.500 4-1.500 6 0M37 57l-6-2M83 57l6-2" fill="none"/></g>' : "") +
      (p.rings ? '<g fill="#f3c94c"><circle cx="31" cy="71" r="3"/><circle cx="89" cy="71" r="3"/></g>' : "") + "</svg>";
  }
  function crowd(n) { // n people who can be told apart: no two share a hairstyle and hair colour
    var out = [], seen = {}, rnd = function (k) { return Math.floor(Math.random() * k); };
    while (out.length < n) {
      var sex = Math.random() < .5 ? "f" : "m", style = ofSex[sex][rnd(5)], hair = rnd(6), key = style + (style === "bald" ? "" : hair), same = out.filter(function (o) { return o.style === style; }).length;
      if (seen[key] || same > (n > 5 ? 1 : 0)) continue; seen[key] = true;
      out.push({ sex: sex, style: style, hair: hair, skin: rnd(5), wear: rnd(6), wall: (out.length + rnd(2)) % 5, beard: sex === "m" && Math.random() < .45, glasses: Math.random() < .35, smile: Math.random() < .5, rings: sex === "f" && Math.random() < .4 });
    }
    return out;
  }
  var sample = [{ style: "bob", hair: 4, skin: 0, wear: 3, wall: 2, glasses: true }, { style: "short", hair: 0, skin: 3, wear: 2, wall: 0, beard: true, smile: true }, { style: "bun", hair: 5, skin: 1, wear: 4, wall: 1, rings: true }];

  TALIST.art = { portrait: portrait, crowd: crowd, sample: sample, icon: icon, map: map, thing: thing, things: Object.keys(things), colours: Object.keys(colours) };
})();
