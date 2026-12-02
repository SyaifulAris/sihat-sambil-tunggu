/* =========================================================
   Mini3D — enjin 3D ringan (kanvas 2D, tiada pustaka luar)
   Unjuran perspektif, putaran kamera, pencahayaan Lambert
   dan susunan kedalaman (painter's algorithm).
   Cukup untuk pokok, pasu dan serangga yang beranimasi.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});

  function v(x, y, z) { return { x: x, y: y, z: z }; }
  function add(a, b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
  function sub(a, b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
  function mul(a, s) { return v(a.x * s, a.y * s, a.z * s); }
  function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function cross(a, b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
  function len(a) { return Math.sqrt(dot(a, a)) || 1; }
  function norm(a) { var l = len(a); return v(a.x / l, a.y / l, a.z / l); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function ease(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  /* Putar vektor mengelilingi paksi Y kemudian X */
  function rotY(p, a) { var c = Math.cos(a), s = Math.sin(a); return v(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
  function rotX(p, a) { var c = Math.cos(a), s = Math.sin(a); return v(p.x, p.y * c - p.z * s, p.y * s + p.z * c); }
  function rotZ(p, a) { var c = Math.cos(a), s = Math.sin(a); return v(p.x * c - p.y * s, p.x * s + p.y * c, p.z); }

  /* Penjana nombor rawak berbiji (supaya bentuk pokok kekal sama) */
  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; };
  }

  /* Warna: hex -> rgb, dan teduhan mengikut cahaya */
  function hex(h) { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function shade(rgb, k, a) {
    var r = clamp(Math.round(rgb[0] * k), 0, 255), g = clamp(Math.round(rgb[1] * k), 0, 255), b = clamp(Math.round(rgb[2] * k), 0, 255);
    return a == null ? 'rgb(' + r + ',' + g + ',' + b + ')' : 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  var LIGHT = norm(v(-0.55, 0.8, 0.6));

  /* Pemandangan: kamera orbit + senarai primitif */
  function Scene(canvas, opts) {
    opts = opts || {};
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.yaw = opts.yaw || 0;
    this.pitch = opts.pitch == null ? 0.28 : opts.pitch;
    this.dist = opts.dist || 7;
    this.fov = opts.fov || 1.6;
    this.target = opts.target || v(0, 0, 0);
    this.cy = opts.cy || 0.56;
    this.prims = [];
    this.w = 0; this.h = 0; this.scale = 1;
    this.resize();
  }
  Scene.prototype.resize = function () {
    var c = this.canvas, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = c.clientWidth || 320, h = c.clientHeight || 240;
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    this.w = w; this.h = h; this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.scale = Math.min(w, h * 1.25) / 2;
  };
  /* Dunia -> kamera */
  Scene.prototype.toCam = function (p) {
    var q = sub(p, this.target);
    q = rotY(q, -this.yaw);
    q = rotX(q, this.pitch);
    return q;
  };
  /* Unjuran: kembalikan {x,y,d (kedalaman, besar = jauh), k (skala)} */
  Scene.prototype.project = function (p) {
    var q = this.toCam(p);
    var d = this.dist - q.z;
    var k = this.fov / Math.max(d, 0.2);
    return { x: this.w / 2 + q.x * k * this.scale, y: this.h * this.cy - q.y * k * this.scale, d: d, k: k * this.scale };
  };
  /* Arah pandangan dalam ruang dunia (untuk penentuan muka depan) */
  Scene.prototype.viewDir = function () { return norm(rotY(rotX(v(0, 0, 1), -this.pitch), this.yaw)); };
  Scene.prototype.light = function (n) { return 0.55 + 0.6 * Math.max(0, dot(norm(n), LIGHT)); };
  Scene.prototype.begin = function () { this.prims = []; };
  Scene.prototype.push = function (depth, fn) { this.prims.push({ d: depth, f: fn }); };

  /* Poligon 3D berwarna dengan pencahayaan */
  Scene.prototype.poly = function (pts, color, opt) {
    opt = opt || {};
    var self = this, P = pts.map(function (p) { return self.project(p); });
    var dsum = 0; P.forEach(function (p) { dsum += p.d; });
    var n = opt.normal || cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]));
    var facing = dot(norm(n), this.viewDir());
    if (opt.cull && facing < 0) return;
    var lit = this.light(facing < 0 && opt.twoSided !== false ? mul(n, -1) : n);
    var rgb = typeof color === 'string' ? hex(color) : color;
    var fill = shade(rgb, lit * (opt.k || 1), opt.alpha);
    var stroke = opt.stroke;
    this.push(dsum / P.length + (opt.bias || 0), function (ctx) {
      ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y);
      for (var i = 1; i < P.length; i++) ctx.lineTo(P[i].x, P[i].y);
      ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = opt.lw || 1; ctx.stroke(); }
    });
  };
  /* Batang/dahan: garisan tebal dengan teduhan */
  Scene.prototype.tube = function (a, b, ra, rb, color, opt) {
    opt = opt || {};
    var A = this.project(a), B = this.project(b), rgb = hex(color);
    var wa = Math.max(1, ra * A.k), wb = Math.max(1, rb * B.k);
    this.push((A.d + B.d) / 2 + (opt.bias || 0), function (ctx) {
      var dx = B.x - A.x, dy = B.y - A.y, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
      ctx.beginPath();
      ctx.moveTo(A.x + nx * wa, A.y + ny * wa); ctx.lineTo(B.x + nx * wb, B.y + ny * wb);
      ctx.lineTo(B.x - nx * wb, B.y - ny * wb); ctx.lineTo(A.x - nx * wa, A.y - ny * wa); ctx.closePath();
      var gr = ctx.createLinearGradient(A.x + nx * wa, A.y + ny * wa, A.x - nx * wa, A.y - ny * wa);
      gr.addColorStop(0, shade(rgb, 1.15)); gr.addColorStop(0.6, shade(rgb, 0.9)); gr.addColorStop(1, shade(rgb, 0.6));
      ctx.fillStyle = gr; ctx.fill();
      ctx.beginPath(); ctx.arc(B.x, B.y, wb, 0, Math.PI * 2); ctx.fillStyle = shade(rgb, 0.85); ctx.fill();
    });
  };
  /* Sfera (buah, kuntum, debunga) dengan kilauan */
  Scene.prototype.sphere = function (c, r, color, opt) {
    opt = opt || {};
    var P = this.project(c), rr = Math.max(1.2, r * P.k), rgb = hex(color);
    this.push(P.d + (opt.bias || 0), function (ctx) {
      var gr = ctx.createRadialGradient(P.x - rr * 0.35, P.y - rr * 0.4, rr * 0.1, P.x, P.y, rr);
      gr.addColorStop(0, shade(rgb, 1.45)); gr.addColorStop(0.45, shade(rgb, 1)); gr.addColorStop(1, shade(rgb, 0.55));
      ctx.beginPath();
      if (opt.sy) ctx.ellipse(P.x, P.y, rr, rr * opt.sy, opt.rot || 0, 0, Math.PI * 2); else ctx.arc(P.x, P.y, rr, 0, Math.PI * 2);
      ctx.fillStyle = gr; ctx.fill();
    });
  };
  /* Bayang lembut di lantai */
  Scene.prototype.shadow = function (c, r, alpha) {
    var self = this, N = 18, pts = [];
    for (var i = 0; i < N; i++) { var a = i / N * Math.PI * 2; pts.push(self.project(v(c.x + Math.cos(a) * r, c.y, c.z + Math.sin(a) * r))); }
    this.push(1e6, function (ctx) {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); pts.forEach(function (p) { ctx.lineTo(p.x, p.y); }); ctx.closePath();
      ctx.fillStyle = 'rgba(20,50,40,' + (alpha || 0.18) + ')'; ctx.fill();
    });
  };
  /* Lukis semua primitif dari jauh ke dekat */
  Scene.prototype.render = function (bg) {
    var ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    if (bg) bg(ctx, this.w, this.h);
    this.prims.sort(function (a, b) { return b.d - a.d; });
    for (var i = 0; i < this.prims.length; i++) this.prims[i].f(ctx);
  };

  /* Kawalan putar dengan seret (tetikus/jari) */
  Scene.prototype.enableDrag = function (onChange) {
    var self = this, c = this.canvas, down = false, lx = 0, ly = 0;
    function dn(e) { down = true; lx = e.clientX; ly = e.clientY; try { c.setPointerCapture(e.pointerId); } catch (er) { } }
    function mv(e) {
      if (!down) return;
      self.yaw -= (e.clientX - lx) * 0.012; self.pitch = clamp(self.pitch + (e.clientY - ly) * 0.006, 0.05, 0.75);
      lx = e.clientX; ly = e.clientY; if (onChange) onChange();
    }
    function up() { down = false; }
    c.addEventListener('pointerdown', dn); c.addEventListener('pointermove', mv);
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.style.touchAction = 'pan-y';
    return function () { c.removeEventListener('pointerdown', dn); c.removeEventListener('pointermove', mv); c.removeEventListener('pointerup', up); c.removeEventListener('pointercancel', up); };
  };

  /* Gelung animasi yang berhenti sendiri bila kanvas tiada lagi */
  function loop(fn) {
    var id = 0, alive = true, last = performance.now();
    function tick(now) {
      if (!alive) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (fn(dt, now / 1000) === false) { alive = false; return; }
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return function () { alive = false; cancelAnimationFrame(id); };
  }

  S.M3 = { v: v, add: add, sub: sub, mul: mul, dot: dot, cross: cross, norm: norm, len: len, lerp: lerp, clamp: clamp, ease: ease, rotX: rotX, rotY: rotY, rotZ: rotZ, rng: rng, hex: hex, shade: shade, Scene: Scene, loop: loop };
})();
