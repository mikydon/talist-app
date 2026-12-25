/* Talist — updates. A new version is downloaded in the background and waits (see sw.js).
   It starts when you tap Update now, or by itself the next time you open Talist. Never during an exercise. */
(function () {
  var sw = null; try { sw = navigator.serviceWorker; } catch (e) { /* not allowed inside some frames */ }
  var reg = null, first = !sw || !sw.controller, silent = false, asked = false, checked = 0;
  var U = TALIST.update = {
    on: !!sw && window.isSecureContext && location.protocol !== "file:",
    state: "", next: "", reload: false, // reload: a new version took over during an exercise, so load it afterwards
    idle: function () { return true; }, changed: function () {}, // set by app.js
    start: start, check: check, apply: function () { if (reg && reg.waiting) { asked = true; reg.waiting.postMessage("apply"); } }
  };
  function set(s) { U.state = s; U.changed(); }
  function versionOf(worker) {
    return new Promise(function (done) {
      var c = new MessageChannel(); c.port1.onmessage = function (e) { done(String(e.data)); };
      setTimeout(function () { done(""); }, 3000); worker.postMessage("version", [c.port2]);
    });
  }
  function ready(worker, atStart) {
    return versionOf(worker).then(function (v) {
      if (v === TALIST.version) { silent = true; worker.postMessage("apply"); return set("latest"); } // only the offline copy is newer
      U.next = v;
      if (atStart && U.idle()) U.apply(); else set("ready");
    });
  }
  function follow(worker) {
    if (!worker || !sw.controller) return;
    set("loading");
    worker.addEventListener("statechange", function () {
      if (worker.state === "installed") ready(worker); else if (worker.state === "redundant" && U.state === "loading") set("failed");
    });
  }
  function check() {
    if (!reg || U.state === "loading" || U.state === "ready") return;
    if (!navigator.onLine) return set("offline");
    checked = Date.now(); set("checking");
    reg.update().then(function () { if (U.state === "checking" && !reg.installing && !reg.waiting) set("latest"); }, function () { set("offline"); });
  }
  function start() {
    if (!U.on) return;
    sw.addEventListener("controllerchange", function () {
      if (first || silent) { first = silent = false; return; }
      if (asked || U.idle()) location.reload(); else U.reload = true;
    });
    sw.register("sw.js").then(function (r) {
      reg = r; r.addEventListener("updatefound", function () { follow(r.installing); });
      if (r.waiting && sw.controller) ready(r.waiting, true); else if (r.installing) follow(r.installing); else check();
    }).catch(function () { set("failed"); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden && Date.now() - checked > 18e5) check(); }); // back after half an hour
  }
})();
