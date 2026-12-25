/* Talist — languages. English is written in the code and in the content files, Slovak lives in js/sk.js.
   TALIST.T("Level {0}", 3) returns the text in the chosen language. A key without a translation stays English.
   Where the grammar depends on the word inside, the key names a function: below for English, in sk.js for Slovak.
   The choice is a setting of this device, so it is stored apart from the progress. Nothing here touches ids or XP. */
(function () {
  var KEY = "talist-lang", saved = null, SK = TALIST.sk;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* blocked storage */ }
  function device() { // the first language of the device that Talist speaks; Slovak also serves Czech readers
    var known = (navigator.languages || [navigator.language || ""]).map(function (l) { return { sk: "sk", cs: "sk", en: "en" }[String(l).slice(0, 2).toLowerCase()]; }).filter(Boolean);
    return known[0] || "en";
  }
  var lang = saved === "sk" || saved === "en" ? saved : device(), sk = lang === "sk";

  /* ---------- Slovak texts: no line may end with a one-letter preposition, and numbers stay together ---------- */
  function tidy(s) {
    for (var i = 0; i < 2; i++) s = s.replace(/(^|[\s\u00a0(„])([vszkouaiVSZKOUAI]) (?=\S)/g, "$1$2\u00a0");
    return s.replace(/(\d) (?=\d{3}(\D|$))/g, "$1\u00a0").replace(/(\d) (?=(%|km|cm|m|€|°C|min|g|h)([\s.,;:?!)“]|$))/g, "$1\u00a0").replace(/ –/g, "\u00a0–");
  }
  function deep(v) { if (typeof v === "string") return tidy(v); if (Array.isArray(v)) return v.map(deep); if (v && typeof v === "object") { var o = {}; Object.keys(v).forEach(function (k) { o[k] = deep(v[k]); }); return o; } return v; }

  /* ---------- English sentences built around a word. A place on the tray is [rows, row, column] ---------- */
  function at(p) { return (p[0] === 2 ? ["top", "bottom"] : p[0] === 3 ? ["top", "middle", "bottom"] : ["first", "second", "third", "fourth"])[p[1]] + " row, " + ["left", "centre", "right"][p[2]]; }
  function was(n) { return n === "glasses" ? "were" : "was"; }
  function one(o) { return o.colour + " " + (o.name === "glasses" ? "pair of glasses" : o.name); }
  function cap(s) { return s[0].toUpperCase() + s.slice(1); }
  function an(s) { return (/^[aeiou]/.test(s) ? "an " : "a ") + s; }
  var EN = {
    thing: cap, colour: cap, object: function (o) { return o.colour + " " + o.name; }, objectAt: function (o, p) { return (o ? o.colour + " " + o.name + " in" : "Empty place in") + " the " + at(p); },
    colourQ: function (n) { return "What colour " + was(n) + " the " + n + "?"; }, colourWhy: function (n, c) { return "The " + n + " " + was(n) + " " + c + "."; },
    placeQ: function (p) { return "What was in the " + at(p) + "?"; }, placeWhy: function (o) { return "It was the " + one(o) + "."; },
    noneWhy: function (n) { return "There " + was(n) + " no " + n + "."; }, onlyWhy: function (n) { return "Only the " + n + " " + was(n) + " there."; },
    countQ: function (c) { return "How many objects were " + c + "?"; }, countWhy: function (c, names) { return "The " + c + " ones: " + names.join(", ") + "."; },
    moved: function (o, a, b) { return "The " + one(o) + " moved from the " + at(a) + ", to the " + at(b) + "."; }, recoloured: function (o, c) { return "The " + one(o) + " became " + c + "."; },
    replaced: function (o, x) { return "The " + one(o) + " was replaced by " + an(one(x)) + "."; }, gone: function (o, p) { return "The " + one(o) + " disappeared from the " + at(p) + "."; }, added: function (o, p) { return cap(an(one(o))) + " appeared in the " + at(p) + "."; },
    job: function (j) { return j; }, isJob: function (name, j) { return name + " is the " + j + "."; }, thisIs: function (name, j) { return "This is " + name + (j ? ", the " + j : "") + "."; }
  };

  var words = sk ? Object.assign(deep(SK.words), SK.grammar) : EN;
  function T(key) {
    var v = Object.prototype.hasOwnProperty.call(words, key) ? words[key] : key, a = arguments;
    return typeof v === "function" ? v.apply(null, Array.prototype.slice.call(a, 1)) : v.replace(/\{(\d)\}/g, function (_, i) { return a[+i + 1]; });
  }
  T.lang = lang; T.sk = sk ? SK : null;
  T.n = function (n, one) { // 1 card, 2 cards; 1 karta, 2 karty, 5 kariet
    if (!sk) return n + " " + one + (n === 1 ? "" : "s");
    return n + "\u00a0" + SK.counted[one][n === 1 ? 0 : n > 1 && n < 5 ? 1 : 2];
  };
  T.num = function (n) { return n.toLocaleString(lang); };
  T.date = function (d, o) { return new Intl.DateTimeFormat(lang, o).format(d); };
  T.set = function (l) { try { localStorage.setItem(KEY, l); return true; } catch (e) { return false; } };
  TALIST.T = T;

  /* ---------- the content: Slovak texts replace the English ones, ids, answers and sources stay ---------- */
  if (sk) {
    var put = function (list, by) { list.forEach(function (x, i) { var t = by(x, i); if (t) Object.assign(x, deep(t)); }); };
    put(TALIST.fields, function (f) { return SK.fields[f.id]; });
    put(TALIST.stages, function (_, i) { return SK.stages[i]; });
    put(TALIST.notes, function (n) { var t = SK.notes[n.id]; return t && { topic: t[0], q: t[1], a: t[2] }; });
    put(TALIST.lessons, function (l) { var t = Object.assign({}, SK.lessons[l.id]); put(l.quiz, function (_, i) { return t.quiz && t.quiz[i]; }); delete t.quiz; return t; });
    put(TALIST.cases, function (c) {
      var t = SK.cases[c.id]; if (!t) return null;
      put(c.steps, function (s, i) { var x = t.steps[i]; return s.type === "sort" ? { q: x.q, why: x.why, items: s.items.map(function (it, k) { return [x.items[k], it[1]]; }) } : x; });
      return { title: t.title, scene: t.scene };
    });
    TALIST.levels = SK.levels.slice();
    TALIST.news.forEach(function (n) { var t = SK.news[n.v]; if (t) { n.title = tidy(t[0]); n.items = n.items.map(function (x, i) { return [tidy(t[1][i][0]), tidy(t[1][i][1]), x[2]]; }); } });
  }
  document.documentElement.lang = lang;
  var skip = document.querySelector(".skip"), nav = document.getElementById("nav");
  if (skip) skip.textContent = T("Skip to content"); if (nav) nav.setAttribute("aria-label", T("Main"));
})();
