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
  var RELATED = [["inattentional-blindness", "traces"], ["reconstructive-memory", "hindsight-bias"], ["confirmation-bias", "testing-hypotheses"], ["availability-heuristic", "base-rates"], ["fundamental-attribution", "reading-faces"], ["conformity", "lateral-reading"], ["observational-reasoning", "abductive-reasoning"], ["cold-reading", "base-rates"]];
  function map(links) {
    var L = TALIST.lessons, S = TALIST.store, next = S.nextLesson(), at = {}, pts = L.map(function (l) { return l.at; });
    L.forEach(function (l) { at[l.id] = l.at; });
    var s = '<svg class="map' + (links ? " map-big" : "") + '" viewBox="' + (links ? "0 0 360 250" : "16 10 336 222") + '" ' + (links ? 'role="group" aria-label="Knowledge map"' : 'aria-hidden="true"') + ">";
    s += RELATED.map(function (r) { var a = at[r[0]], b = at[r[1]]; return '<path class="rel" d="M' + a.join(" ") + "L" + b.join(" ") + '"/>'; }).join("");
    s += '<path class="thread" d="' + curve(pts) + '"/>';
    for (var i = 0; i < L.length - 1; i++) if (S.isDone(L[i].id) && S.isDone(L[i + 1].id)) s += '<path class="thread on" d="' + curve(pts, i) + '"/>';
    if (links) s += [["Notice", 104, 112], ["Doubt yourself", 214, 88], ["Read people", 292, 188], ["Reason", 130, 240]].map(function (t) { return '<text x="' + t[1] + '" y="' + t[2] + '" text-anchor="middle">' + t[0] + "</text>"; }).join("");
    s += L.map(function (l) {
      var done = S.isDone(l.id), is = done ? "done" : l === next ? "next" : "", x = l.at[0], y = l.at[1], r = links ? 11 : 6;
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

  TALIST.art = { icon: icon, map: map, thing: thing, things: Object.keys(things), colours: Object.keys(colours) };
})();
