/* Talist — spaces: a case picture you can stand in and look around.
   Each file in spaces/ shows 95° to the left and right and from 65° below to 55° above the horizon, at the spot where the case picture was taken.
   A small WebGL shader turns it back into what an eye would see. Without WebGL the button never appears and the picture stays a picture. */
(function () {
  "use strict";
  var T = TALIST.T, SPACES = { // id: [file version, how far down the case picture looks, its width], both in degrees
    "dry-rectangle": [2, -24, 48], "pale-band": [2, -15, 60], "flashing-clock": [2, -12, 57], "the-reading": [1, -11, 42],
    "nervous-witness": [2, -12, 41], "broken-window": [1, -21, 53], "newspapers": [1, -23, 53], "three-colleagues": [1, -4, 43],
    "left-hand": [1, -33, 51], "the-screening": [1, -6, 59], "one-way-tracks": [1, -15, 53], "sunrise-photo": [1, -54, 54],
    "fast-drive": [1, -10, 47], "theater-note": [1, -34, 52], "silent-log": [1, -14, 57], "four-rooms": [1, -2, 52],
    "two-interviews": [1, -5, 60], "speed-sign": [1, -17, 54], "two-hospitals": [1, -2, 47], "the-match": [1, -24, 60]
  };
  var LON = 95, LOW = -65, HIGH = 55, D = Math.PI / 180, calm = window.matchMedia("(prefers-reduced-motion: reduce)"), now = null;
  var VERTEX = "attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}";
  var PIXEL = "precision highp float;varying vec2 q;uniform sampler2D s;uniform vec2 t,a;uniform float f;const float D=0.017453292;" + // t: half the view as tangents, a: turn and tilt
    "void main(){vec3 r=normalize(vec3(q.x*t.x,q.y*t.y,1.));float c=cos(a.y),n=sin(a.y);r=vec3(r.x,r.y*c+r.z*n,r.z*c-r.y*n);" +
    "vec2 u=vec2((atan(r.x,r.z)+a.x)/D,asin(clamp(r.y,-1.,1.))/D);u=vec2((u.x+" + LON + ".)/" + 2 * LON + ".,(u.y+" + -LOW + ".)/" + (HIGH - LOW) + ".);gl_FragColor=vec4(texture2D(s,u).rgb*f,1.);}";
  var works; // asked once
  function able() {
    if (works === undefined) { try { var g = document.createElement("canvas").getContext("webgl"); works = !!g && g.getParameter(g.MAX_TEXTURE_SIZE) >= 4096 && location.protocol !== "file:"; if (g) { g = g.getExtension("WEBGL_lose_context"); if (g) g.loseContext(); } } catch (e) { works = false; } }
    return works;
  }
  function has(id) { return !!SPACES[id] && able(); }
  function button(id) { return has(id) ? '<button class="look-around" data-act="look" data-v="' + id + '">' + TALIST.art.icon("look") + T("Look around") + "</button>" : ""; }
  function clamp(x, a, b) { return a > b ? (a + b) / 2 : Math.max(a, Math.min(b, x)); }

  function open(id) {
    if (now || !has(id)) return;
    var S = SPACES[id], box = document.createElement("dialog"), alt = TALIST.pictures.alt(id);
    box.className = "space"; box.setAttribute("aria-label", T("Look around"));
    box.innerHTML = '<img class="space-wait" src="pictures/' + id + '.webp" alt=""><canvas tabindex="0" role="img"></canvas><p class="space-hint" role="status">' + T("Loading the space…") + '</p><button class="round space-close" aria-label="' + T("Close") + '">' + TALIST.art.icon("close") + "</button>";
    document.body.appendChild(box);
    var cv = box.querySelector("canvas"), hint = box.querySelector(".space-hint"), gl = cv.getContext("webgl", { alpha: false, antialias: false }), U = {}, img = new Image();
    var v = now = { yaw: 0, pitch: S[1], fov: 0, ready: false, light: 0 }, base = 0, speed = [0, 0], fingers = {}, frame = 0, last = 0, moved = false, w = 1, h = 1, blob = "";
    cv.setAttribute("aria-label", alt + " " + T("Drag or use the arrow keys to look around."));
    history.pushState({ space: id }, ""); // so that the phone's back gesture closes the space and stays in the case
    box.showModal(); cv.focus();

    function setup() {
      if (gl.isContextLost()) return;
      var p = gl.createProgram(); [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, PIXEL]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); });
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return failed(); gl.useProgram(p); ["t", "a", "f"].forEach(function (n) { U[n] = gl.getUniformLocation(p, n); });
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); var at = gl.getAttribLocation(p, "p"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      if (!v.ready) { v.ready = true; v.light = calm.matches ? 1 : 0; box.classList.add("open"); hint.textContent = T("Drag to look around"); }
      wake();
    }
    function failed() { hint.textContent = T("The space couldn't be loaded. Are you online?"); }
    img.onload = function () { if (now === v) setup(); }; img.onerror = failed;
    fetch("spaces/" + id + "-" + S[0] + ".webp").then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { if (now === v) img.src = blob = URL.createObjectURL(b); }).catch(function () { if (now === v) failed(); });

    // The view never leaves the picture: the widest point of the edge decides how far you can turn.
    function limits() {
      var y = Math.tan(v.fov / 2 * D), x = y * w / h, half = v.fov / 2; v.pitch = clamp(v.pitch, LOW + half + .3, HIGH - half - .3);
      var c = Math.cos(v.pitch * D), n = Math.sin(v.pitch * D), side = Math.max(Math.atan2(x, c - y * n), Math.atan2(x, c + y * n)) / D; v.max = Math.max(0, LON - side - .3);
      var b = clamp(v.yaw, -v.max, v.max); if (b !== v.yaw) speed[0] = 0; v.yaw = b; v.x = x; v.y = y;
    }
    function size() { // upright phone: as wide as the case picture; wide screen: a little wider
      var r = Math.min(window.devicePixelRatio || 1, 2); w = box.clientWidth; h = box.clientHeight; cv.width = Math.round(w * r); cv.height = Math.round(h * r);
      var wide = Math.tan(clamp(S[2] * (w > h ? 1.7 : 1), 30, 84) / 2 * D), old = base; base = clamp(2 * Math.atan(wide * h / w) / D, 30, 84); v.fov = old ? clamp(v.fov * base / old, base * .45, 88) : base; wake();
    }
    function draw(t) {
      frame = 0; if (now !== v || !v.ready || gl.isContextLost()) return; var dt = Math.min(50, t - last || 16); last = t;
      if (!Object.keys(fingers).length) { v.yaw += speed[0] * dt; v.pitch += speed[1] * dt; var k = Math.pow(.994, dt); speed = [speed[0] * k, speed[1] * k]; if (Math.abs(speed[0]) + Math.abs(speed[1]) < .002) speed = [0, 0]; }
      v.light = Math.min(1, v.light + dt / 350); limits();
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U.t, v.x, v.y); gl.uniform2f(U.a, v.yaw * D, v.pitch * D); gl.uniform1f(U.f, v.light); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (speed[0] || speed[1] || v.light < 1) wake(); else last = 0;
    }
    function wake() { if (!frame) frame = requestAnimationFrame(draw); }
    function used() { if (!moved && v.ready) { moved = true; box.classList.add("used"); } }
    function zoom(k) { v.fov = clamp(v.fov * k, base * .45, Math.min(88, base * 1.25)); wake(); }
    function apart() { var f = Object.keys(fingers).map(function (k) { return fingers[k]; }); return f.length > 1 ? Math.hypot(f[0][0] - f[1][0], f[0][1] - f[1][1]) : 0; }
    cv.addEventListener("pointerdown", function (e) { cv.setPointerCapture(e.pointerId); fingers[e.pointerId] = [e.clientX, e.clientY, e.timeStamp]; speed = [0, 0]; box.classList.add("held"); });
    cv.addEventListener("pointermove", function (e) {
      var f = fingers[e.pointerId]; if (!f) return; var before = apart(), n = Object.keys(fingers).length, dx = (e.clientX - f[0]) / n, dy = (e.clientY - f[1]) / n, dt = Math.max(1, e.timeStamp - f[2]), g = v.fov / h;
      fingers[e.pointerId] = [e.clientX, e.clientY, e.timeStamp]; v.yaw -= dx * g; v.pitch += dy * g;
      if (n > 1) { var after = apart(); if (before && after) zoom(before / after); speed = [0, 0]; } else if (!calm.matches) speed = [speed[0] * .6 - dx * g / dt * .4, speed[1] * .6 + dy * g / dt * .4];
      if (Math.abs(dx) + Math.abs(dy) > 1) used(); wake();
    });
    function up(e) { var f = fingers[e.pointerId]; if (f && e.timeStamp - f[2] > 90) speed = [0, 0]; delete fingers[e.pointerId]; if (!Object.keys(fingers).length) box.classList.remove("held"); wake(); }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", function (e) { e.preventDefault(); zoom(Math.exp(clamp(e.deltaY, -80, 80) * .0022)); }, { passive: false });
    cv.addEventListener("keydown", function (e) {
      var s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (s) { v.yaw += s[0] * 6; v.pitch += s[1] * 5; speed = [0, 0]; } else if (e.key === "+" || e.key === "=") zoom(.88); else if (e.key === "-") zoom(1.14); else return;
      e.preventDefault(); used(); wake();
    });
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); }); cv.addEventListener("webglcontextrestored", setup);
    function back() { if (history.state && history.state.space) history.back(); else shut(); } // popstate then closes it
    function shut() {
      if (now !== v) return; now = null; window.removeEventListener("resize", size); window.removeEventListener("popstate", shut); cancelAnimationFrame(frame); img.onload = img.onerror = null; URL.revokeObjectURL(blob); var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext();
      if (box.open) box.close(); box.remove(); var b = document.querySelector('[data-act="look"]'); if (b) b.focus({ preventScroll: true });
    }
    box.addEventListener("cancel", function (e) { e.preventDefault(); back(); }); box.querySelector(".space-close").addEventListener("click", back);
    window.addEventListener("resize", size); window.addEventListener("popstate", shut); size();
  }
  TALIST.space = { has: has, button: button, open: open, ids: Object.keys(SPACES), view: function () { return now; } };
})();
