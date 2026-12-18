/*
  loop3d.js — the 3D "from zero to production" loop (needs three.js r128, loaded before it).
  Eight stations on a belt, a dashed return line (the loop) and a green scan frame that keeps
  sweeping the whole line: security is a layer, not a final station.

  window.Loop3D(canvas, stage) returns { draw(p, seconds), size(), dispose() } or null.
  `p` is the scroll progress through the section (0..1); app.js owns scrolling and text.
  The same progress marks are used by app.js: intro < 0.07, six steps of 0.14, end ≥ 0.91.
*/
(function () {
  'use strict';

  var COL = { ink: 0xf5f5f7, fill: 0x1c1c21, grid: 0x2a2a30, accent: 0x587abc, scan: 0x86dfae };
  var N = 8, P0 = 0.07, STEP = (0.91 - 0.07) / N, P_END = 0.91;

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(k) { return k * k * (3 - 2 * k); }

  /* -1 intro · 0..N-1 a step · N the end */
  function stepAt(p) { return p < P0 ? -1 : p >= P_END ? N : Math.min(N - 1, Math.floor((p - P0) / STEP)); }

  window.Loop3D = function (canvas, stage) {
    var T = window.THREE;
    if (!T) return null;
    var R;
    try { R = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); } catch (e) { return null; }
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 1.5 : 2));
    R.setClearColor(0x000000, 0);

    var S = new T.Scene(), C = new T.PerspectiveCamera(42, 1, 0.1, 220);
    S.add(new T.HemisphereLight(0xffffff, 0x555555, 0.95));
    var dl = new T.DirectionalLight(0xffffff, 0.55); dl.position.set(10, 16, 12); S.add(dl);
    S.fog = new T.Fog(0x000000, 26, 78);

    var grid = new T.GridHelper(160, 80, COL.grid, COL.grid);
    grid.position.set(30, 0, 0); grid.material.transparent = true; grid.material.opacity = 0.6; S.add(grid);

    var lms = [], B = function (w, h, d) { return new T.BoxGeometry(w, h, d); };
    var X = [4, 12, 20, 28, 36, 44, 52, 60], z0 = -1.7;
    var fill = new T.Color(COL.fill), acc = new T.Color(COL.accent);
    var sts = X.map(function () {
      var lm = new T.LineBasicMaterial({ color: COL.ink, transparent: true, opacity: 0.3 }); lms.push(lm);
      return { g: new T.Group(), lm: lm, sm: new T.MeshStandardMaterial({ color: COL.fill, transparent: true, opacity: 0, roughness: 0.9 }) };
    });
    function add(s, geo, p, r, th) {
      var m = new T.Mesh(geo, s.sm); m.position.set(p[0], p[1], p[2]); if (r) m.rotation.set(r[0], r[1], r[2]);
      var l = new T.LineSegments(new T.EdgesGeometry(geo, th || 20), s.lm); l.position.copy(m.position); l.rotation.copy(m.rotation);
      s.g.add(m); s.g.add(l);
    }
    function ln(s, a, b) {
      s.g.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(a[0], a[1], a[2]), new T.Vector3(b[0], b[1], b[2])]), s.lm));
    }

    /* 1 Understand: a stack of spec sheets and a magnifier */
    (function (s, x) {
      for (var k = 0; k < 6; k++) add(s, B(1.7, 0.12, 2.2), [x + (k % 2 ? 0.18 : -0.1), 0.1 + k * 0.15, z0], [0, k * 0.14, 0]);
      add(s, new T.TorusGeometry(0.55, 0.07, 8, 28), [x + 1.4, 1.9, z0 + 0.4], [0, -0.5, 0]);
      add(s, B(0.12, 0.9, 0.12), [x + 1.85, 1.1, z0 + 0.65], [0, 0, 0.7]);
    })(sts[0], X[0]);
    /* 2 Design: a board with a small graph of modules */
    (function (s, x) {
      var n = [[-1, 0.5, -0.7], [0, 1.4, -0.2], [1, 0.7, -0.8], [-0.6, 2.1, 0.3], [0.9, 1.9, 0.4]];
      add(s, B(3.2, 0.1, 2.6), [x, 0.05, z0]);
      n.forEach(function (q) { add(s, B(0.5, 0.5, 0.5), [x + q[0], q[1], z0 + q[2]]); });
      [[0, 1], [1, 2], [1, 3], [1, 4], [3, 4], [0, 3]].forEach(function (e) {
        var a = n[e[0]], b = n[e[1]]; ln(s, [x + a[0], a[1], z0 + a[2]], [x + b[0], b[1], z0 + b[2]]);
      });
    })(sts[1], X[1]);
    /* 4 Build: blocks stacked into a module */
    (function (s, x) {
      for (var r = 0; r < 5; r++) for (var q = 0; q < 2; q++) add(s, B(1, 0.4, 1.3), [x + (q ? 0.58 : -0.58), 0.22 + r * 0.46, z0]);
      add(s, B(2.5, 0.08, 1.6), [x, 2.5, z0]);
    })(sts[3], X[3]);
    /* 5 AI: a chip with a small neural network floating above it */
    (function (s, x) {
      add(s, B(2.2, 0.3, 1.8), [x, 0.15, z0]);
      for (var k = 0; k < 5; k++) {
        add(s, B(0.12, 0.08, 0.32), [x - 0.88 + k * 0.44, 0.06, z0 + 1.04]);
        add(s, B(0.12, 0.08, 0.32), [x - 0.88 + k * 0.44, 0.06, z0 - 1.04]);
      }
      add(s, B(1, 0.08, 0.8), [x, 0.34, z0]);
      var cols = [[-1.15, [1.45, 2.25, 3.05]], [0, [1.15, 1.9, 2.65, 3.4]], [1.15, [1.85, 2.65]]], nodes = [];
      cols.forEach(function (c, ci) {
        nodes[ci] = c[1].map(function (y) { var q = [x + c[0], y, z0]; add(s, new T.OctahedronGeometry(0.2), q); return q; });
      });
      for (var a = 0; a < 2; a++) nodes[a].forEach(function (q) { nodes[a + 1].forEach(function (r) { ln(s, q, r); }); });
      ln(s, [x, 0.38, z0], [x, 0.95, z0]);
    })(sts[4], X[4]);
    /* 6 Interfaces: monitor, a second screen and a phone */
    (function (s, x) {
      add(s, B(1.9, 1.15, 0.08), [x - 1.1, 1.35, z0]); add(s, B(0.12, 0.75, 0.12), [x - 1.1, 0.4, z0]); add(s, B(0.8, 0.06, 0.5), [x - 1.1, 0.03, z0]);
      add(s, B(2.3, 1.35, 0.08), [x + 0.9, 2.35, z0 - 0.6]); add(s, B(0.46, 0.92, 0.06), [x + 0.6, 0.55, z0 + 0.6], [-0.2, 0.3, 0]);
    })(sts[5], X[5]);
    /* 7 Testing: a checklist on a clipboard, every line ticked, and a big tick above it: review and approval */
    (function (s, x) {
      var tilt = [-0.18, 0, 0];
      add(s, B(2.3, 2.9, 0.1), [x, 1.6, z0], tilt);
      add(s, B(0.9, 0.26, 0.16), [x, 3.02, z0 + 0.04], tilt);
      for (var r = 0; r < 4; r++) {
        var y = 2.45 - r * 0.55, zz = z0 + 0.09 + (1.6 - y) * 0.18;
        add(s, B(1.15, 0.09, 0.05), [x + 0.3, y, zz], tilt);
        add(s, B(0.12, 0.26, 0.05), [x - 0.66, y - 0.02, zz], [-0.18, 0, 0.75]);
        add(s, B(0.12, 0.44, 0.05), [x - 0.47, y + 0.07, zz], [-0.18, 0, -0.62]);
      }
      add(s, B(0.2, 0.55, 0.2), [x + 1.55, 2.45, z0 + 0.35], [0, 0, 0.75]);
      add(s, B(0.2, 1.05, 0.2), [x + 1.97, 2.66, z0 + 0.35], [0, 0, -0.62]);
    })(sts[6], X[6]);
    /* 3 Infrastructure (before the code): a cloud over two servers. The cloud is one solid piece:
       a flat-bottomed outline made of four bumps, extruded, so its edges read as a clean silhouette. */
    (function (s, x) {
      var bumps = [[-1.05, 0.5, 0.5], [-0.4, 0.85, 0.68], [0.42, 1.0, 0.78], [1.12, 0.55, 0.55]];
      var first = bumps[0], last = bumps[bumps.length - 1], x0 = first[0] - first[2], x1 = last[0] + last[2], M = 320, lo = [], hi = [], k, u, y, h;
      function top(q) {
        var best = 0;
        bumps.forEach(function (c) { var d = q - c[0]; if (Math.abs(d) <= c[2]) best = Math.max(best, c[1] + Math.sqrt(c[2] * c[2] - d * d)); });
        return best;
      }
      for (k = 0; k <= M; k++) {
        u = x0 + (x1 - x0) * k / M;
        if (u < first[0]) { h = u - first[0]; y = first[1] - Math.sqrt(Math.max(0, first[2] * first[2] - h * h)); }
        else if (u > last[0]) { h = u - last[0]; y = last[1] - Math.sqrt(Math.max(0, last[2] * last[2] - h * h)); }
        else y = 0;
        lo.push(new T.Vector2(u, y));
        hi.push(new T.Vector2(u, top(u)));
      }
      var shape = new T.Shape(lo.concat(hi.reverse().slice(1, -1)));
      var depth = 0.9, cloud = new T.ExtrudeGeometry(shape, { depth: depth, bevelEnabled: false, steps: 1 });
      add(s, cloud, [x, 2.0, z0 - depth / 2], null, 24);
      add(s, B(0.95, 1.1, 0.9), [x - 0.65, 0.55, z0]);
      add(s, B(0.95, 1.1, 0.9), [x + 0.65, 0.55, z0]);
      for (k = 0; k < 2; k++) { add(s, B(0.6, 0.05, 0.02), [x - 0.65, 0.35 + k * 0.32, z0 + 0.46]); add(s, B(0.6, 0.05, 0.02), [x + 0.65, 0.35 + k * 0.32, z0 + 0.46]); }
      ln(s, [x - 0.65, 1.1, z0], [x - 0.65, 2.05, z0]);
      ln(s, [x + 0.65, 1.1, z0], [x + 0.65, 2.05, z0]);
    })(sts[2], X[2]);
    /* 8 Ship: a globe on a base */
    (function (s, x) {
      add(s, new T.CylinderGeometry(1.4, 1.6, 0.3, 28), [x, 0.15, z0]);
      add(s, new T.SphereGeometry(1, 18, 12), [x, 1.75, z0], null, 1);
    })(sts[7], X[7]);
    sts.forEach(function (s) { S.add(s.g); });

    var blm = new T.LineBasicMaterial({ color: COL.ink, transparent: true, opacity: 0.75 }); lms.push(blm);
    var belt = new T.LineSegments(new T.EdgesGeometry(B(70, 0.16, 1.1)), blm); belt.position.set(31, 0.3, 0.8); S.add(belt);

    /* security: a scan frame that never stops sweeping the line */
    var swm = new T.LineBasicMaterial({ color: COL.scan, transparent: true, opacity: 0.95 });
    var sw = new T.LineSegments(new T.EdgesGeometry(B(0.05, 3.3, 4.4)), swm); sw.position.set(0, 1.65, -0.9); S.add(sw);

    /* the loop: what ships feeds the next round of understanding */
    var lpm = new T.LineDashedMaterial({ color: COL.ink, dashSize: 0.7, gapSize: 0.45, transparent: true, opacity: 0.55 });
    var pts = new T.CatmullRomCurve3([[66, .3, .8], [69, .3, -2], [64, .3, -5.4], [32, .3, -5.8], [0, .3, -5.4], [-5, .3, -2], [-2, .3, .8]]
      .map(function (q) { return new T.Vector3(q[0], q[1], q[2]); })).getPoints(140);
    var loopLine = new T.Line(new T.BufferGeometry().setFromPoints(pts), lpm); loopLine.computeLineDistances(); S.add(loopLine);

    /* work packets riding the belt */
    var pI = new T.MeshStandardMaterial({ color: COL.ink, roughness: 0.8 }), pA = new T.MeshStandardMaterial({ color: COL.accent, roughness: 0.8 });
    var pg = B(0.32, 0.32, 0.32), pk = [];
    for (var k = 0; k < 28; k++) { var m = new T.Mesh(pg, pI); m.userData.o = k / 28; S.add(m); pk.push(m); }

    /* camera path: overview, a close look at each station, then the whole loop */
    var V = function (x, y, z) { return new T.Vector3(x, y, z); };
    var ov = { c: V(-4, 9, 18), l: V(20, 0.5, -1) }, en = { c: V(74, 15, 30), l: V(34, 0, -1) };
    var K = [{ p: 0, c: ov.c, l: ov.l }, { p: 0.05, c: ov.c, l: ov.l }];
    X.forEach(function (x, i) {
      var a = P0 + i * STEP;
      K.push({ p: a + STEP * 0.25, c: V(x - 3.6, 3.5, 8.4), l: V(x + 0.5, 1.4, -0.6) }, { p: a + STEP * 0.75, c: V(x - 2.6, 3.2, 7.7), l: V(x + 0.7, 1.4, -0.6) });
    });
    K.push({ p: 0.95, c: en.c, l: en.l }, { p: 1, c: en.c, l: en.l });
    var cp = V(0, 0, 0), lp = V(0, 0, 0), narrow = false;

    function size() {
      var w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      R.setSize(w, h, false);
      C.aspect = w / h;
      narrow = C.aspect < 0.8;
      C.fov = narrow ? 60 : 42;
      /* wide: the scene moves right, the text lives on the left. Tall: the scene moves up, text below. */
      if (C.aspect > 1.1) C.setViewOffset(w, h, -w * 0.2, 0, w, h);
      else if (narrow) C.setViewOffset(w, h, 0, h * 0.24, w, h);
      else C.clearViewOffset();
      C.updateProjectionMatrix();
    }
    var ro = window.ResizeObserver ? new ResizeObserver(size) : null;
    if (ro) ro.observe(stage); else window.addEventListener('resize', size);
    size();

    function draw(p, time) {
      var k = 0;
      while (k < K.length - 2 && p > K[k + 1].p) k++;
      var a = K[k], b = K[k + 1], t = ease(clamp((p - a.p) / ((b.p - a.p) || 1)));
      cp.lerpVectors(a.c, b.c, t); lp.lerpVectors(a.l, b.l, t);
      if (narrow) { cp.z += 5; cp.y += 2; }
      if (!still) { cp.x += Math.sin(time * 0.25) * 0.25; cp.y += Math.sin(time * 0.31) * 0.12; }
      C.position.copy(cp); C.lookAt(lp);

      var act = stepAt(p);
      sts.forEach(function (s, i) {
        var bf = ease(clamp((p - (P0 + i * STEP)) / 0.06));
        s.sm.opacity = 0.9 * bf;
        s.sm.color.copy(i === act ? acc : fill);
        s.lm.opacity = 0.28 + 0.67 * bf;
      });
      sw.position.x = still ? X[Math.max(0, Math.min(N - 1, act))] : -3 + (time * 0.07 % 1) * 69;
      pk.forEach(function (m) {
        var u = still ? m.userData.o : (m.userData.o + time * 0.013) % 1, x = -3 + u * 68;
        m.position.set(x, 0.56, 0.8); m.rotation.y = still ? 0 : time * 0.6 + u * 9;
        m.material = act >= 0 && act < N && Math.abs(x - X[act]) < 2.4 ? pA : pI;
      });
      R.render(S, C);
    }

    function dispose() { if (ro) ro.disconnect(); R.dispose(); }
    return { draw: draw, size: size, dispose: dispose, stepAt: stepAt };
  };
  window.Loop3D.marks = { P0: P0, STEP: STEP, P_END: P_END };
})();
