/* =========================================================
   TAMAN MINDA HIJAU 3D
   Tanam pokok 3D (boleh diputar) dan tumbuhkan hingga berbunga
   atau berbuah melalui 5 aktiviti kesejahteraan minda:
   pernafasan tenang, saat bersyukur, kuiz minda, regangan ringkas
   dan menghubungi seseorang. Pingat gangsa/perak/emas.
   Tiada pilihan pengguna (syukur, orang dihubungi) yang disimpan.
   ========================================================= */
(function () {
  'use strict';
  var S = window.SST, G = S && S._games, M = S && S.M3;
  if (!G || !M) return;
  var D = S.data;
  var esc = function (x) { return S.esc(x); }, L = function (o) { return S.L(o); }, icon = function (n, x) { return S.icon(n, x); };
  var T = G.T, byId = G.byId, v = M.v;
  var MAXG = 6;

  /* ---------- Simpanan ---------- */
  function st() { var s = S.store.state('garden') || {}; s.grown = s.grown || []; s.medals = s.medals || {}; s.acts = s.acts || {}; return s; }
  function put(s) { S.store.setState('garden', s); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  /* ---------- Model pokok prosedural ---------- */
  function dirFrom(az, elev) { return v(Math.sin(elev) * Math.cos(az), Math.cos(elev), Math.sin(elev) * Math.sin(az)); }
  function buildPlant(P, seed) {
    var R = M.rng(seed), H = P.height, N = 8, trunk = [], leaves = [], branches = [], blooms = [];
    var bx = (R() - 0.5) * 0.35, bz = (R() - 0.5) * 0.35;
    for (var i = 0; i <= N; i++) { var f = i / N; trunk.push({ p: v(bx * f * f, f * H, bz * f * f), f: f }); }
    leaves.push({ on: 't', i: 0.5, az: 0.3, elev: 1.25, len: 0.2, w: 0.1, at: 0.55, c: 1 });
    leaves.push({ on: 't', i: 0.5, az: 0.3 + Math.PI, elev: 1.25, len: 0.2, w: 0.1, at: 0.55, c: 1 });
    for (i = 1; i < N; i++) {
      f = i / N;
      leaves.push({ on: 't', i: i, az: i * 2.4 + R() * 0.4, elev: 0.95 + R() * 0.35, len: (0.62 + R() * 0.15) * (1 - f * 0.3), w: 0.26 + R() * 0.05, at: 1 + f * 2.4, c: i % 2 });
    }
    var bi = [2, 3, 4, 5, 6];
    bi.forEach(function (ti, k) {
      var f = ti / N, az = ti * 2.4 + 1.3 + R() * 0.5, elev = 0.75 + R() * 0.3, len = (0.75 + R() * 0.3) * (1 - f * 0.45);
      var b = { ti: ti, az: az, elev: elev, len: len, at: 2.7 + k * 0.32, leaves: [] };
      for (var j = 1; j <= 3; j++) {
        b.leaves.push({ j: j, az: az + 1.1 + R() * 0.4, elev: 1.0 + R() * 0.3, len: 0.44 + R() * 0.12, w: 0.22, at: b.at + 0.25 + j * 0.2, c: j % 2 });
        b.leaves.push({ j: j, az: az - 1.1 - R() * 0.4, elev: 1.05 + R() * 0.3, len: 0.4 + R() * 0.12, w: 0.2, at: b.at + 0.35 + j * 0.2, c: (j + 1) % 2 });
      }
      branches.push(b);
      blooms.push({ on: 'b', b: k, at: 4.2 + R() * 0.25 });
      if (P.kind === 'buah') blooms.push({ on: 'bm', b: k, at: 4.3 + R() * 0.25 });
    });
    blooms.push({ on: 'top', at: 4.2 });
    return { P: P, H: H, trunk: trunk, leaves: leaves, branches: branches, blooms: blooms };
  }

  /* Kedudukan semasa (dengan pertumbuhan & ayunan angin) */
  function sway(p, t, wind) { var k = p.y * (0.03 + wind * 0.05); return v(p.x + Math.sin(t * 1.3 + p.y * 1.7) * k, p.y, p.z + Math.cos(t * 1.1 + p.y * 1.3) * k * 0.7); }
  function heightFrac(g) { return g < 1 ? 0.16 * M.ease((g - 0.3) / 0.7) : 0.16 + 0.84 * M.ease((g - 1) / 3.2); }
  function trunkPoint(m, f, t, wind) {
    var tr = m.trunk, x = f * (tr.length - 1), i = Math.min(tr.length - 2, Math.floor(x)), u = x - i;
    var a = tr[i].p, b = tr[i + 1].p;
    return sway(v(M.lerp(a.x, b.x, u), M.lerp(a.y, b.y, u), M.lerp(a.z, b.z, u)), t, wind);
  }

  function drawLeaf(sc, base, dir, Lh, Wd, col, droop) {
    if (Lh < 0.01) return;
    var up = v(0, 1, 0), side = M.norm(M.cross(dir, up)); if (!isFinite(side.x)) side = v(1, 0, 0);
    var down = v(0, -1, 0), F = [0, 0.18, 0.4, 0.62, 0.82, 1], left = [], right = [];
    F.forEach(function (f) {
      var c = M.add(M.add(base, M.mul(dir, Lh * f)), M.mul(down, droop * f * f * Lh));
      var w = Wd * Math.pow(Math.sin(Math.PI * Math.min(1, f * 1.08)), 0.85) * (f === 1 ? 0 : 1);
      var cup = M.mul(up, w * 0.25);
      left.push(M.add(M.add(c, M.mul(side, w)), cup)); right.push(M.add(M.sub(c, M.mul(side, w)), cup));
    });
    var pts = left.concat(right.reverse());
    sc.poly(pts, col, { normal: M.cross(dir, side) });
  }

  function drawPetalFlower(sc, c, axis, open, P, s) {
    var up = Math.abs(axis.y) > 0.9 ? v(1, 0, 0) : v(0, 1, 0);
    var u = M.norm(M.cross(axis, up)), w = M.norm(M.cross(axis, u));
    var th = M.lerp(0.18, 1.2, open), Lp = 0.34 * s, Wp = 0.21 * s;
    for (var k = 0; k < 5; k++) {
      var ph = k * Math.PI * 2 / 5 + 0.3;
      var d = M.norm(M.add(M.mul(axis, Math.cos(th)), M.mul(M.add(M.mul(u, Math.cos(ph)), M.mul(w, Math.sin(ph))), Math.sin(th))));
      var sd = M.norm(M.cross(d, axis)); if (!isFinite(sd.x)) sd = u;
      var pts = [c], prof = [[0.35, 0.45], [0.7, 0.95], [0.95, 0.85]];
      prof.forEach(function (q) { pts.push(M.add(M.add(c, M.mul(d, Lp * q[0])), M.mul(sd, Wp * q[1]))); });
      pts.push(M.add(c, M.mul(d, Lp * 1.04)));
      prof.slice().reverse().forEach(function (q) { pts.push(M.add(M.sub(c, M.mul(sd, Wp * q[1])), M.mul(d, Lp * q[0]))); });
      sc.poly(pts, P.bloom, { normal: M.cross(d, sd), k: 1.05 });
    }
    if (open > 0.4) {
      var tip = M.add(c, M.mul(axis, 0.3 * s * open));
      sc.tube(c, tip, 0.012 * s, 0.008 * s, '#F7E7A1', { bias: -0.01 });
      sc.sphere(tip, 0.032 * s, P.center || '#F9C80E', { bias: -0.02 });
    } else {
      sc.sphere(M.add(c, M.mul(axis, 0.05 * s)), 0.05 * s, '#F7D8DC');
    }
  }
  function drawSmallFlower(sc, c, s) {
    for (var k = 0; k < 5; k++) { var a = k * 1.2566; sc.sphere(v(c.x + Math.cos(a) * 0.045 * s, c.y + 0.01, c.z + Math.sin(a) * 0.045 * s), 0.035 * s, '#FFFFFF'); }
    sc.sphere(v(c.x, c.y + 0.02, c.z), 0.025 * s, '#F9C80E', { bias: -0.01 });
  }
  function mix(a, b, t) { var A = M.hex(a), B = M.hex(b); return '#' + [0, 1, 2].map(function (i) { return Math.round(M.lerp(A[i], B[i], t)).toString(16).padStart(2, '0'); }).join(''); }

  function drawPot(sc) {
    var Nn = 18, rT = 0.64, rB = 0.47, yT = 0, yB = -0.72, terra = '#C8643B', i, a0, a1;
    for (i = 0; i < Nn; i++) {
      a0 = i / Nn * Math.PI * 2; a1 = (i + 1) / Nn * Math.PI * 2;
      var c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1), am = (a0 + a1) / 2;
      sc.poly([v(c0 * rT, yT, s0 * rT), v(c1 * rT, yT, s1 * rT), v(c1 * rB, yB, s1 * rB), v(c0 * rB, yB, s0 * rB)], terra, { normal: v(Math.cos(am), 0.25, Math.sin(am)), cull: true });
      var rr = 0.7, yr = 0.1;
      sc.poly([v(c0 * rr, yr, s0 * rr), v(c1 * rr, yr, s1 * rr), v(c1 * rr, yT - 0.02, s1 * rr), v(c0 * rr, yT - 0.02, s0 * rr)], '#D9774E', { normal: v(Math.cos(am), 0, Math.sin(am)), cull: true, bias: -0.02 });
      sc.poly([v(c0 * rr, yr, s0 * rr), v(c1 * rr, yr, s1 * rr), v(c1 * 0.6, yr, s1 * 0.6), v(c0 * 0.6, yr, s0 * 0.6)], '#E08A62', { normal: v(0, 1, 0), bias: 0.05 });
      sc.poly([v(c0 * 0.6, yr, s0 * 0.6), v(c1 * 0.6, yr, s1 * 0.6), v(c1 * 0.6, 0.02, s1 * 0.6), v(c0 * 0.6, 0.02, s0 * 0.6)], '#9E4A2A', { normal: v(-Math.cos(am), 0, -Math.sin(am)), cull: true, bias: 0.08 });
    }
    var soil = [];
    for (i = 0; i < Nn; i++) { a0 = i / Nn * Math.PI * 2; soil.push(v(Math.cos(a0) * 0.6, 0.03, Math.sin(a0) * 0.6)); }
    sc.poly(soil, '#5D4037', { normal: v(0, 1, 0), bias: 0.12 });
    sc.sphere(v(0.3, 0.05, 0.2), 0.04, '#8D6E63', { bias: 0.1 }); sc.sphere(v(-0.25, 0.05, -0.3), 0.035, '#A1887F', { bias: 0.1 });
    sc.shadow(v(0, yB, 0), 0.75, 0.2);
  }

  function drawPlant(sc, m, g, t, wind) {
    var P = m.P, hf = heightFrac(g);
    if (g < 0.35) { sc.sphere(v(0, 0.07, 0), 0.07, '#8D6E63', { sy: 0.7 }); return; }
    var steps = Math.max(1, Math.ceil(hf * 8)), prev = trunkPoint(m, 0, t, wind), rBase = 0.03 + 0.06 * hf;
    for (var i = 1; i <= steps; i++) {
      var f = Math.min(hf, i / 8), pt = trunkPoint(m, f, t, wind);
      sc.tube(prev, pt, rBase * (1 - (i - 1) / 9), rBase * (1 - i / 9), hf < 0.4 ? P.leaf : P.stem);
      prev = pt;
      if (f >= hf) break;
    }
    m.leaves.forEach(function (lf) {
      var f = lf.i / 8; if (f > hf + 0.001) return;
      var sc1 = M.ease((g - lf.at) / 0.9); if (sc1 <= 0) return;
      var base = trunkPoint(m, f, t, wind), dir = dirFrom(lf.az + Math.sin(t * 0.9 + lf.i) * wind * 0.15, lf.elev);
      drawLeaf(sc, base, dir, lf.len * sc1, lf.w * sc1, lf.c ? P.leaf : P.leaf2, 0.35);
    });
    m.branches.forEach(function (b, k) {
      var f = b.ti / 8; if (f > hf) return;
      var gr = M.ease((g - b.at) / 1.1); if (gr <= 0) return;
      var base = trunkPoint(m, f, t, wind), dir = dirFrom(b.az, b.elev), pts = [base];
      for (var j = 1; j <= 3; j++) {
        var q = j / 3, p = M.add(M.add(base, M.mul(dir, b.len * gr * q)), v(0, 0.18 * q * q * gr, 0));
        pts.push(sway(p, t, wind));
      }
      for (j = 1; j < pts.length; j++) sc.tube(pts[j - 1], pts[j], 0.028 * (1 - (j - 1) / 4) * gr + 0.006, 0.028 * (1 - j / 4) * gr + 0.005, P.stem);
      b.leaves.forEach(function (lf) {
        var s2 = M.ease((g - lf.at) / 0.8); if (s2 <= 0) return;
        drawLeaf(sc, pts[lf.j], dirFrom(lf.az + Math.sin(t + lf.j + k) * wind * 0.15, lf.elev), lf.len * s2, lf.w * s2, lf.c ? P.leaf : P.leaf2, 0.3);
      });
      b._tip = pts[3]; b._mid = pts[2]; b._dir = M.norm(M.add(dir, v(0, 0.6, 0)));
    });
    var top = trunkPoint(m, hf, t, wind);
    m.blooms.forEach(function (bl) {
      var bud = M.ease((g - bl.at) / 0.6); if (bud <= 0) return;
      var c, axis;
      if (bl.on === 'top') { if (hf < 0.98) return; c = M.add(top, v(0, 0.04, 0)); axis = v(0, 1, 0); }
      else { var b = m.branches[bl.b]; if (!b._tip) return; c = bl.on === 'bm' ? b._mid : b._tip; axis = b._dir; }
      if (P.kind === 'bunga') {
        var open = M.ease((g - 5.1) / 0.8);
        if (open <= 0) { sc.sphere(M.add(c, M.mul(axis, 0.06)), 0.06 * bud, mix('#7CB342', P.bloom, 0.25), { sy: 1.4 }); }
        else drawPetalFlower(sc, c, axis, open, P, 0.6 + 0.4 * open);
      } else {
        var fl = M.ease((g - 4.9) / 0.4) * (1 - M.ease((g - 5.55) / 0.3)), fr = M.ease((g - 5.35) / 0.55), ripe = M.ease((g - 5.6) / 0.4);
        if (fr <= 0 && fl <= 0) { sc.sphere(c, 0.035 * bud, '#9CCC65'); return; }
        if (fl > 0.05) drawSmallFlower(sc, c, fl);
        if (fr > 0) {
          var col = mix(P.unripe, P.bloom, ripe);
          if (P.id === 'cili') {
            var a = M.add(c, v(0, -0.02, 0)), b2 = M.add(a, v(0.03, -0.3 * fr, 0.02)), b3 = M.add(b2, v(0.04, -0.06 * fr, 0));
            sc.sphere(a, 0.03, '#558B2F', { bias: -0.01 }); sc.tube(a, b2, 0.045 * fr, 0.03 * fr, col); sc.tube(b2, b3, 0.03 * fr, 0.008, col);
          } else {
            var fc = M.add(c, v(0, -0.1 * fr, 0));
            sc.tube(c, fc, 0.008, 0.008, '#558B2F'); sc.sphere(fc, 0.125 * fr, col);
          }
        }
      }
    });
  }

  function bg(ctx, w, h) {
    var gr = ctx.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#CFEFF0'); gr.addColorStop(0.62, '#F2FBF7'); gr.addColorStop(0.63, '#CDEBC0'); gr.addColorStop(1, '#B5DFA6');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFE7B0'; ctx.beginPath(); ctx.arc(w * 0.85, h * 0.14, Math.min(w, h) * 0.07, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(126,196,150,.55)'; ctx.beginPath(); ctx.moveTo(0, h * 0.63);
    ctx.quadraticCurveTo(w * 0.2, h * 0.5, w * 0.42, h * 0.6); ctx.quadraticCurveTo(w * 0.7, h * 0.48, w, h * 0.6); ctx.lineTo(w, h * 0.63); ctx.closePath(); ctx.fill();
  }

  /* ---------- Paparan 3D ---------- */
  function Garden(canvas, plantType, seed) {
    var P = byId(D.gardenPlants, plantType) || D.gardenPlants[0];
    this.m = buildPlant(P, seed);
    this.sc = new M.Scene(canvas, { dist: 6, pitch: 0.3, yaw: 0.6, fov: 3.0, cy: 0.52 });
    this.g = 0; this.gTarget = 0; this.wind = 0; this.parts = []; this.auto = !S.reducedMotion(); this.lastDrag = 0;
    var self = this;
    this.offDrag = this.sc.enableDrag(function () { self.lastDrag = performance.now(); });
  }
  Garden.prototype.burst = function (kind, n) {
    var col = { drop: '#4FC3F7', spark: '#FFD54F', soil: '#8D6E63', leaf: '#81C784', heart: '#F48FB1' }[kind];
    var top = 0.3 + heightFrac(this.gTarget) * this.m.H;
    for (var i = 0; i < (n || 18); i++) {
      var a = Math.random() * Math.PI * 2, r = Math.random() * 0.6;
      var p = kind === 'drop' ? v(Math.cos(a) * r * 0.8, top + 0.8 + Math.random() * 0.6, Math.sin(a) * r * 0.8)
        : kind === 'soil' ? v(Math.cos(a) * r, 0.1, Math.sin(a) * r) : v(Math.cos(a) * (0.3 + r), 0.2 + Math.random() * top, Math.sin(a) * (0.3 + r));
      var vel = kind === 'drop' ? v(0, -2.2, 0) : kind === 'soil' ? v(Math.cos(a) * 0.2, 0.9 + Math.random(), Math.sin(a) * 0.2) : kind === 'heart' ? v(0, 0.5, 0) : v((Math.random() - 0.5) * 0.4, 0.3 + Math.random() * 0.4, (Math.random() - 0.5) * 0.4);
      this.parts.push({ p: p, vel: vel, life: kind === 'drop' ? 1.1 : 1.8, max: 1.8, col: col, r: kind === 'drop' ? 0.035 : 0.04, kind: kind });
    }
  };
  Garden.prototype.frame = function (dt, t) {
    var reduced = S.reducedMotion();
    this.g += (this.gTarget - this.g) * Math.min(1, dt * (reduced ? 6 : 1.4));
    if (Math.abs(this.gTarget - this.g) < 0.002) this.g = this.gTarget;
    this.wind = Math.max(0, this.wind - dt * 0.25);
    var sc = this.sc; sc.resize();
    if (this.auto && performance.now() - this.lastDrag > 2500) sc.yaw += dt * 0.28;
    var hf = heightFrac(this.g), Hn = 0.3 + hf * this.m.H;
    sc.target = v(0, (Hn - 0.72) / 2 + 0.1, 0);
    sc.dist = 5.2 + Hn * 0.95;
    sc.begin();
    drawPot(sc);
    drawPlant(sc, this.m, this.g, reduced ? 0 : t, this.wind);
    var keep = [];
    for (var i = 0; i < this.parts.length; i++) {
      var q = this.parts[i]; q.life -= dt; if (q.life <= 0) continue;
      q.p = M.add(q.p, M.mul(q.vel, dt)); if (q.kind === 'soil') q.vel.y -= 3 * dt;
      if (q.kind === 'drop' && q.p.y < 0.05) continue;
      sc.sphere(q.p, q.r * (q.kind === 'spark' ? (0.6 + 0.4 * Math.sin(t * 12 + i)) : 1), q.col, { bias: -0.05 });
      keep.push(q);
    }
    this.parts = keep;
    sc.render(bg);
  };

  /* ---------- Permainan ---------- */
  function medalSvg(tone) {
    var C = { bronze: ['#F6E3D3', '#B8733A', '#6B3A12'], silver: ['#ECEFF1', '#90A4AE', '#37474F'], gold: ['#FFF3C4', '#E0A800', '#6B4B00'] }[tone];
    return '<svg viewBox="0 0 100 112" aria-hidden="true" focusable="false"><path d="M32 66 22 106l15-7 8 12 6-35z" fill="#D7263D"/><path d="M68 66l10 40-15-7-8 12-6-35z" fill="#11807A"/>' +
      '<circle cx="50" cy="46" r="40" fill="' + C[1] + '"/><circle cx="50" cy="46" r="40" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-dasharray="3 6"/>' +
      '<circle cx="50" cy="46" r="29" fill="' + C[0] + '"/><g transform="translate(32 28) scale(1.5)" fill="none" stroke="' + C[2] + '" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + S.ICON_PATHS.flower + '</g>' +
      '<path d="M24 22a32 32 0 0 1 14-10" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
  }

  G.RUN.taman = function (root, g) {
    var sh = G.shell(root, g, T('Jaga pokok anda dengan 5 aktiviti yang menenangkan minda. Setiap aktiviti menumbuhkan pokok. Tiada had masa.', 'Care for your plant with 5 mind-calming activities. Each activity helps it grow. No time limit.'));
    var s = st();
    if (s.cur) main(); else choose();

    function choose() {
      setTimeout(function () { G.toTop(sh.body); }, 0);
      sh.stat(T('Pilih pokok', 'Choose a plant'));
      sh.body.innerHTML = '<p>' + esc(T('Pilih pokok yang ingin anda tanam:', 'Choose the plant you want to grow:')) + '</p>' +
        '<div class="plant-pick">' + D.gardenPlants.map(function (p) {
          return '<button type="button" class="plant-card" data-plant="' + p.id + '"><span class="plant-card__emo" aria-hidden="true">' + p.emoji + '</span><strong>' + esc(L(p.name)) + '</strong>' +
            '<span class="chip">' + esc(p.kind === 'bunga' ? T('Berbunga', 'Flowers') : T('Berbuah', 'Fruits')) + '</span><span class="small">' + esc(L(p.fact)) + '</span></button>';
        }).join('') + '</div>' + galleryHtml();
      sh.body.onclick = function (e) {
        var b = e.target.closest('[data-plant]'); if (!b) return;
        var s2 = st(); s2.cur = { type: b.getAttribute('data-plant'), seed: Math.floor(Math.random() * 1e9) + 1, g: 0, last: '', n: 0, quiz: 0, medals: {}, started: today() }; put(s2);
        main();
      };
      var f = sh.body.querySelector('[data-plant]'); if (f) f.focus({ preventScroll: true });
    }

    function galleryHtml() {
      var s3 = st(); if (!s3.grown.length) return '';
      var cnt = function (id) { return s3.medals[id] || 0; };
      return '<details class="sect garden-gallery"' + (s3.cur ? '' : ' open') + '><summary><span class="num">🏡</span>' + esc(T('Taman Saya', 'My Garden')) + ' (' + s3.grown.length + ')' + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' +
        '<p class="medal-tally">🥉 ' + cnt('gangsa') + ' · 🥈 ' + cnt('perak') + ' · 🥇 ' + cnt('emas') + '</p>' +
        '<ul class="garden-list">' + s3.grown.slice(-24).reverse().map(function (x) {
          var p = byId(D.gardenPlants, x.type) || D.gardenPlants[0];
          return '<li><span aria-hidden="true">' + p.emoji + '</span><span><strong>' + esc(L(p.name)) + '</strong><span class="small"> · ' + esc(x.date) + ' · 🥇</span></span></li>';
        }).join('') + '</ul></div></details>';
    }

    function main() {
      var s4 = st(), cur = s4.cur, P = byId(D.gardenPlants, cur.type) || D.gardenPlants[0];
      sh.body.innerHTML = '<div class="garden"><canvas class="garden-canvas" role="img" aria-label=""></canvas>' +
        '<div class="garden-ctl"><button type="button" class="btn btn--ghost btn--sm" data-rot="-1" aria-label="' + esc(T('Putar ke kiri', 'Rotate left')) + '">⟲</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-auto aria-pressed="' + (!S.reducedMotion()) + '">' + esc(T('Putar automatik', 'Auto-rotate')) + '</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-rot="1" aria-label="' + esc(T('Putar ke kanan', 'Rotate right')) + '">⟳</button></div>' +
        '<p class="garden-tip small">' + esc(T('Seret gambar untuk melihat pokok dari sudut lain.', 'Drag the picture to view the plant from another angle.')) + '</p></div>' +
        '<ol class="grow-steps" aria-label="' + esc(T('Peringkat pertumbuhan', 'Growth stages')) + '"></ol>' +
        '<div class="medal-row" aria-label="' + esc(T('Pingat', 'Medals')) + '"></div>' +
        '<p class="garden-status" id="gd-status" aria-live="polite"></p>' +
        '<div class="garden-acts" role="group" aria-label="' + esc(T('Aktiviti penjagaan', 'Care activities')) + '">' + D.gardenActs.map(function (a) {
          return '<button type="button" class="act-btn" data-act="' + a.id + '"><span class="act-btn__emo" aria-hidden="true">' + a.emoji + '</span><span class="act-btn__t">' + esc(L(a.label)) + '</span><span class="act-btn__s">' + esc(L(a.sub)) + '</span></button>';
        }).join('') + '</div><div id="gd-panel"></div>' + galleryHtml() +
        '<div class="btn-row"><button type="button" class="btn btn--ghost" data-newplant>' + icon('sprout') + esc(T('Tukar / tanam pokok baharu', 'Change / plant a new one')) + '</button></div>';
      var canvas = sh.body.querySelector('canvas'), garden = new Garden(canvas, cur.type, cur.seed);
      setTimeout(function () { G.toTop(sh.body); }, 0);
      garden.g = garden.gTarget = cur.g;
      var stop = M.loop(function (dt, t) { if (!canvas.isConnected) return false; garden.frame(dt, t); });
      G.onCleanup(function () { stop(); garden.offDrag(); });
      var panel = sh.body.querySelector('#gd-panel'), status = sh.body.querySelector('#gd-status');

      function stageName(n) { return L(D.gardenStages[Math.min(MAXG, n)]); }
      function refresh(msg) {
        var c = st().cur;
        sh.stat(L(P.name) + ' · ' + stageName(c.g));
        canvas.setAttribute('aria-label', T('Pokok ', 'Plant: ') + L(P.name) + ' — ' + stageName(c.g) + '. ' + T('Model 3D dalam pasu yang boleh diputar.', 'A rotatable 3D model in a pot.'));
        sh.body.querySelector('.grow-steps').innerHTML = D.gardenStages.map(function (x, i) {
          return '<li class="' + (i < c.g ? 'is-done' : i === c.g ? 'is-now' : '') + '"' + (i === c.g ? ' aria-current="step"' : '') + '><span>' + esc(L(x)) + '</span></li>';
        }).join('');
        sh.body.querySelector('.medal-row').innerHTML = D.gardenMedals.map(function (md) {
          var got = !!c.medals[md.id];
          return '<span class="medal-chip' + (got ? ' is-got' : '') + '" title="' + esc(L(md.why)) + '"><span class="medal-chip__svg">' + medalSvg(md.tone) + '</span><span>' + esc(L(md.name)) + (got ? ' ✓' : '') + '</span></span>';
        }).join('');
        Array.prototype.forEach.call(sh.body.querySelectorAll('[data-act]'), function (b) {
          var same = b.getAttribute('data-act') === c.last && c.g < MAXG;
          b.disabled = c.g >= MAXG || same || !!panel.innerHTML;
          b.classList.toggle('is-last', same);
          b.setAttribute('aria-description', same ? T('Baru dibuat — cuba aktiviti lain dahulu', 'Just done — try another activity first') : '');
        });
        status.textContent = msg || (c.g >= MAXG ? '' : T('Pilih satu aktiviti di bawah untuk menjaga pokok anda.', 'Choose an activity below to care for your plant.'));
      }
      refresh();
      if (cur.g >= MAXG) bloomPanel(false);

      sh.body.onclick = function (e) {
        var r = e.target.closest('[data-rot]'); if (r) { garden.sc.yaw += 0.6 * +r.getAttribute('data-rot'); garden.lastDrag = performance.now(); return; }
        var au = e.target.closest('[data-auto]'); if (au) { garden.auto = !garden.auto; au.setAttribute('aria-pressed', String(garden.auto)); return; }
        if (e.target.closest('[data-newplant]')) {
          var s5 = st();
          if (s5.cur && s5.cur.g > 0 && s5.cur.g < MAXG && !window.confirm(T('Tanam pokok baharu? Pokok semasa akan diganti.', 'Plant a new one? The current plant will be replaced.'))) return;
          s5.cur = null; put(s5); S.stopGame(); choose(); return;
        }
        var a = e.target.closest('[data-act]'); if (a && !a.disabled) openAct(a.getAttribute('data-act'));
      };

      function closePanel() { panel.innerHTML = ''; refresh(); }
      function grow(actId, extra) {
        var s6 = st(), c = s6.cur;
        c.g = Math.min(MAXG, c.g + 1); c.n++; c.last = actId; s6.acts[actId] = (s6.acts[actId] || 0) + 1;
        if (extra && extra.correct) c.quiz++;
        var newMedal = null;
        D.gardenMedals.forEach(function (md) { if (c.g >= md.at && !c.medals[md.id]) { c.medals[md.id] = today(); s6.medals[md.id] = (s6.medals[md.id] || 0) + 1; newMedal = md; } });
        put(s6);
        S.store.addPoints(10);
        garden.gTarget = c.g;
        garden.burst({ siram: 'drop', cahaya: 'spark', baja: 'soil', udara: 'leaf', kasih: 'heart' }[actId], 22);
        if (actId === 'udara') garden.wind = 1.2;
        S.beep(true);
        var fresh = S.checkBadges();
        if (c.g >= MAXG) { setTimeout(function () { bloomPanel(true, fresh); }, S.reducedMotion() ? 200 : 1600); panel.innerHTML = ''; refresh(T('Lihat! Pokok anda sedang ' + (P.kind === 'bunga' ? 'berbunga' : 'berbuah') + '…', 'Look! Your plant is ' + (P.kind === 'bunga' ? 'flowering' : 'fruiting') + '…')); return; }
        panel.innerHTML = '<div class="act-panel act-panel--done">' + (newMedal ? '<div class="medal-pop"><span class="medal-pop__svg">' + medalSvg(newMedal.tone) + '</span><span><strong>' + esc(L(newMedal.name)) + '!</strong><br>' + esc(L(newMedal.why)) + '</span></div>' : '') +
          '<p><strong>' + esc(T('Pokok anda tumbuh! ', 'Your plant grew! ') + '🌱 ' + stageName(c.g)) + '</strong></p>' + (extra && extra.msg ? '<p>' + esc(extra.msg) + '</p>' : '') +
          S.badgeHtml(fresh) +
          '<div class="btn-row"><button type="button" class="btn btn--accent" data-close>' + esc(T('Teruskan', 'Continue')) + ' ' + icon('arrowRight') + '</button></div></div>';
        panel.querySelector('[data-close]').onclick = function () { closePanel(); var nb = sh.body.querySelector('[data-act]:not([disabled])'); if (nb) nb.focus({ preventScroll: true }); };
        refresh(T('Pokok anda kini: ', 'Your plant is now: ') + stageName(c.g));
        panel.querySelector('[data-close]').focus({ preventScroll: true });
      }

      function actHead(id) { var a = byId(D.gardenActs, id); return '<h2 class="act-panel__h"><span aria-hidden="true">' + a.emoji + '</span> ' + esc(L(a.label) + ' · ' + L(a.sub)) + '</h2>'; }
      function cancelBtn() { return '<button type="button" class="btn btn--ghost" data-cancel>' + esc(T('Batal', 'Cancel')) + '</button>'; }
      function wireCancel(cleanup) { var c = panel.querySelector('[data-cancel]'); if (c) c.onclick = function () { if (cleanup) cleanup(); closePanel(); }; }

      function openAct(id) {
        Array.prototype.forEach.call(sh.body.querySelectorAll('[data-act]'), function (b) { b.disabled = true; });
        ({ siram: breathe, cahaya: gratitude, baja: quiz, udara: stretch, kasih: connect })[id]();
        var h = panel.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); }
      }

      function breathe() {
        var B = D.gardenBreath, cyc = 0, timer = null, reduced = S.reducedMotion();
        panel.innerHTML = '<div class="act-panel">' + actHead('siram') + '<p>' + esc(T('Ikut bulatan: tarik nafas perlahan melalui hidung semasa ia membesar, dan hembus perlahan-lahan semasa ia mengecil. 3 kali.', 'Follow the circle: breathe in slowly through your nose as it grows, and breathe out slowly as it shrinks. 3 times.')) + '</p>' +
          '<div class="breath"><div class="breath__circle"></div><div class="breath__txt" aria-live="assertive"></div></div>' +
          '<p class="small muted">' + esc(L(B.safety)) + '</p><div class="btn-row">' + cancelBtn() + '</div></div>';
        var circle = panel.querySelector('.breath__circle'), txt = panel.querySelector('.breath__txt');
        function phase(inhale, secs, done) {
          var left = secs;
          circle.style.transitionDuration = reduced ? '0s' : secs + 's';
          circle.classList.toggle('is-in', inhale);
          var say = function () { txt.innerHTML = '<strong>' + esc(inhale ? T('Tarik nafas…', 'Breathe in…') : T('Hembus perlahan…', 'Breathe out slowly…')) + '</strong><span>' + left + '</span>'; };
          say();
          timer = setInterval(function () { left--; if (left <= 0) { clearInterval(timer); done(); } else say(); }, 1000);
        }
        function cycle() {
          if (!panel.querySelector('.breath')) return;
          if (cyc >= B.cycles) { grow('siram', { msg: T('Bagus! Pernafasan perlahan membantu badan dan minda berasa lebih tenang. Anda boleh mengamalkannya bila-bila masa.', 'Well done! Slow breathing helps the body and mind feel calmer. You can do it any time.') }); return; }
          cyc++;
          phase(true, B.inhale, function () { phase(false, B.exhale, cycle); });
        }
        G.onCleanup(function () { clearInterval(timer); });
        wireCancel(function () { clearInterval(timer); });
        setTimeout(cycle, 400);
      }

      function gratitude() {
        panel.innerHTML = '<div class="act-panel">' + actHead('cahaya') + '<p>' + esc(T('Pilih sekurang-kurangnya satu perkara yang anda syukuri hari ini. (Pilihan anda tidak disimpan.)', 'Choose at least one thing you are grateful for today. (Your choices are not saved.)')) + '</p>' +
          '<div class="chip-pick">' + D.gardenGratitude.map(function (x, i) { return '<button type="button" class="pick" aria-pressed="false" data-i="' + i + '">' + esc(L(x)) + '</button>'; }).join('') + '</div>' +
          '<div class="btn-row"><button type="button" class="btn btn--accent" data-ok disabled>☀️ ' + esc(T('Saya bersyukur', 'I am grateful')) + '</button>' + cancelBtn() + '</div></div>';
        var ok = panel.querySelector('[data-ok]');
        panel.querySelector('.chip-pick').onclick = function (e) {
          var b = e.target.closest('.pick'); if (!b) return;
          b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
          ok.disabled = !panel.querySelector('.pick[aria-pressed="true"]');
        };
        ok.onclick = function () { grow('cahaya', { msg: T('Meluangkan masa untuk bersyukur membantu kita melihat perkara baik, walaupun pada hari yang sukar.', 'Taking a moment for gratitude helps us notice the good, even on hard days.') }); };
        wireCancel();
      }

      function quiz() {
        var c = st().cur, q = D.gardenQuiz[(c.seed + c.n * 7 + c.quiz) % D.gardenQuiz.length];
        panel.innerHTML = '<div class="act-panel">' + actHead('baja') + '<p class="statement">“' + esc(L(q.s)) + '”</p>' +
          '<div class="mf-buttons"><button type="button" class="btn mf-btn mf-btn--mitos" data-mf="0">✗ ' + esc(T('MITOS', 'MYTH')) + '</button><button type="button" class="btn mf-btn mf-btn--fakta" data-mf="1">✓ ' + esc(T('FAKTA', 'FACT')) + '</button></div>' +
          '<div class="qz-fb" aria-live="polite"></div><div class="btn-row">' + cancelBtn() + '</div></div>';
        wireCancel();
        panel.querySelector('.mf-buttons').onclick = function (e) {
          var b = e.target.closest('[data-mf]'); if (!b || b.disabled) return;
          var right = (b.getAttribute('data-mf') === '1') === q.fact;
          Array.prototype.forEach.call(panel.querySelectorAll('[data-mf]'), function (x) { x.disabled = true; });
          b.style.outline = '4px solid ' + (right ? '#1E7B3A' : '#B3261E'); S.beep(right);
          panel.querySelector('.qz-fb').innerHTML = '<div class="feedback ' + (right ? 'feedback--ok' : 'feedback--no') + '"><strong>' + icon(right ? 'check' : 'info') + esc(right ? T('Betul!', 'Correct!') : T('Hampir!', 'Almost!')) + '</strong>' + esc(L(q.e)) + '</div>' +
            '<div class="btn-row"><button type="button" class="btn btn--accent" data-go>🌱 ' + esc(T('Beri baja', 'Add fertiliser')) + '</button></div>';
          var go = panel.querySelector('[data-go]'); go.focus({ preventScroll: true });
          go.onclick = function () { grow('baja', { correct: right }); };
        };
      }

      function stretch() {
        var i = 0, N = D.gardenStretch.length;
        function show() {
          panel.innerHTML = '<div class="act-panel">' + actHead('udara') + '<p class="small muted">' + esc(L(D.gardenStretchSafety)) + '</p>' +
            '<div class="stretch-step"><span class="stretch-step__n">' + (i + 1) + '/' + N + '</span><p>' + esc(L(D.gardenStretch[i])) + '</p></div>' +
            '<div class="btn-row"><button type="button" class="btn btn--accent" data-next>' + esc(i + 1 < N ? T('Sudah — seterusnya', 'Done — next') : T('Selesai', 'Finish')) + ' ' + icon('arrowRight') + '</button>' + cancelBtn() + '</div></div>';
          wireCancel();
          var nb = panel.querySelector('[data-next]'); if (i > 0) nb.focus({ preventScroll: true });
          nb.onclick = function () { i++; if (i < N) show(); else grow('udara', { msg: T('Bergerak sedikit membantu melegakan badan yang lama duduk dan menyegarkan minda.', 'Moving a little relieves a body that has been sitting and refreshes the mind.') }); };
        }
        show();
      }

      function connect() {
        panel.innerHTML = '<div class="act-panel">' + actHead('kasih') + '<p>' + esc(T('Fikirkan seseorang yang anda boleh hubungi hari ini untuk bertanya khabar. Siapa? (Pilihan anda tidak disimpan.)', 'Think of someone you could contact today just to say hello. Who? (Your choice is not saved.)')) + '</p>' +
          '<div class="chip-pick">' + D.gardenConnect.map(function (x, i) { return '<button type="button" class="pick" aria-pressed="false" data-i="' + i + '">' + esc(L(x)) + '</button>'; }).join('') + '</div>' +
          '<div class="btn-row"><button type="button" class="btn btn--accent" data-ok disabled>🤝 ' + esc(T('Saya akan hubungi mereka', 'I will reach out')) + '</button>' + cancelBtn() + '</div></div>';
        var ok = panel.querySelector('[data-ok]');
        panel.querySelector('.chip-pick').onclick = function (e) {
          var b = e.target.closest('.pick'); if (!b) return;
          Array.prototype.forEach.call(panel.querySelectorAll('.pick'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          ok.disabled = false;
        };
        ok.onclick = function () { grow('kasih', { msg: T('Bertanya khabar pun sudah memadai. Hubungan yang baik melindungi kesihatan mental — untuk kita dan untuk mereka.', 'Just saying hello is enough. Good connections protect mental health — ours and theirs.') }); };
        wireCancel();
      }

      function bloomPanel(fresh, freshBadges) {
        var s7 = st(), c = s7.cur;
        if (fresh) {
          s7.grown.push({ type: c.type, date: today() }); if (s7.grown.length > 60) s7.grown = s7.grown.slice(-60);
          put(s7);
          S.store.recordGame('taman', c.quiz, true, c.quiz);
          freshBadges = (freshBadges || []).concat(S.checkBadges());
          garden.burst('spark', 60);
        }
        var word = P.kind === 'bunga' ? T('berbunga', 'is flowering') : T('berbuah', 'is fruiting');
        panel.innerHTML = '<div class="act-panel act-panel--bloom" role="status"><div class="medal-big">' + medalSvg('gold') + '</div>' +
          '<h2>' + esc(T('Tahniah! ' + L(P.name) + ' anda ' + word + '!', 'Congratulations! Your ' + L(P.name) + ' ' + word + '!')) + '</h2>' +
          '<p><strong>🥇 ' + esc(T('Pingat Emas Taman Minda', 'Mind Garden Gold Medal')) + '</strong></p>' +
          (fresh ? '<span class="result__points">⭐ +' + (c.quiz * 10 + 20) + ' ' + esc(S.t('pointsEarned')) + '</span>' : '') +
          '<div class="feedback feedback--info" style="text-align:left"><strong>' + icon('bulb') + esc(T('Ingat', 'Remember')) + '</strong>' +
          esc(T('Seperti pokok, minda juga perlu dijaga setiap hari: bernafas perlahan, bersyukur, bergerak, berhubung dengan orang lain dan dapatkan bantuan apabila perlu.', 'Like a plant, the mind needs daily care: breathe slowly, be grateful, move, connect with others and get help when needed.')) + '</div>' +
          '<div class="feedback feedback--no" style="text-align:left"><strong>' + icon('phone') + esc(T('Perlukan sokongan?', 'Need support?')) + '</strong>' + esc(S.safety('mentalCrisis')) + '</div>' +
          S.badgeHtml(freshBadges || []) +
          '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn--accent" data-replant>' + icon('sprout') + esc(T('Tanam pokok baharu', 'Plant a new one')) + '</button><a class="btn btn--ghost" href="#/main">' + icon('game') + esc(S.t('otherGames')) + '</a></div></div>';
        panel.querySelector('[data-replant]').onclick = function () { var s8 = st(); s8.cur = null; put(s8); S.stopGame(); choose(); };
        refresh(T('Pokok anda telah ' + word + '! Putar untuk melihat dari semua sudut.', 'Your plant ' + word + '! Rotate to see it from every side.'));
        if (fresh) { var h = panel.querySelector('h2'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      }
    }
  };
})();
