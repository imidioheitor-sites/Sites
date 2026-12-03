/* Angela Spa & Estética · hero 3D em canvas, controlado pela rolagem. JS puro, sem dependências.
   Pedras de basalto empilhadas se separam e giram enquanto a página rola; a água responde ao cursor/toque. */
(function () {
  var sec = document.querySelector('.hx'); if (!sec) return;
  var cv = sec.querySelector('canvas'), ctx = cv.getContext('2d');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  sec.style.height = reduce ? '100svh' : '340svh';
  var W = 0, H = 0, D = 1, t0 = performance.now(), cur = 0, ripples = [], petals = [], last = 0;
  var stones = [
    { w: 1.00, h: .30, c: '#3b3633' }, { w: .82, h: .27, c: '#4a4440' },
    { w: .66, h: .25, c: '#37322f' }, { w: .50, h: .23, c: '#524a45' }, { w: .34, h: .21, c: '#433d39' }
  ];
  for (var i = 0; i < 26; i++) petals.push({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .9, r: Math.random() * 6.28, s: .4 + Math.random() * .8, k: Math.random() });
  function size() {
    var r = cv.getBoundingClientRect(); D = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = Math.round(r.width * D); H = cv.height = Math.round(r.height * D);
  }
  function prog() {
    var r = sec.getBoundingClientRect(), tot = sec.offsetHeight - innerHeight;
    return Math.min(1, Math.max(0, -r.top / Math.max(1, tot)));
  }
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function stone(x, y, rw, rh, rot, col, light) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    // sombra de contato
    ctx.fillStyle = 'rgba(40,28,20,.18)'; ctx.beginPath(); ctx.ellipse(0, rh * .55, rw * .95, rh * .45, 0, 0, 6.29); ctx.fill();
    var g = ctx.createRadialGradient(-rw * .35, -rh * .55, rh * .1, 0, 0, rw * 1.05);
    g.addColorStop(0, light); g.addColorStop(.35, col); g.addColorStop(1, '#141110');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rw, rh, 0, 0, 6.29); ctx.fill();
    // brilho molhado
    ctx.globalAlpha = .35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-rw * .38, -rh * .5, rw * .22, rh * .12, -.25, 0, 6.29); ctx.fill();
    ctx.restore();
  }
  function frame(now) {
    var tm = (now - t0) / 1000, p = reduce ? 0 : prog();
    cur += (p - cur) * .1; var e = ease(cur), u = Math.min(W, H);
    // céu quente
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#f7efe6'); bg.addColorStop(.55, '#efe0d2'); bg.addColorStop(1, '#d9c3b0');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // luz suave atrás das pedras
    var cx = W * (W > H ? .64 : .5), wy = H * .68;
    var halo = ctx.createRadialGradient(cx, H * .45, 0, cx, H * .45, u * .7);
    halo.addColorStop(0, 'rgba(255,236,214,.95)'); halo.addColorStop(1, 'rgba(255,236,214,0)');
    ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);
    // água
    var wg = ctx.createLinearGradient(0, wy, 0, H);
    wg.addColorStop(0, 'rgba(176,196,186,.55)'); wg.addColorStop(1, 'rgba(120,146,138,.85)');
    ctx.fillStyle = wg; ctx.fillRect(0, wy, W, H - wy);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1 * D;
    for (var l = 0; l < 7; l++) { var yy = wy + (H - wy) * (l / 7) + Math.sin(tm * .8 + l) * 2 * D; ctx.beginPath(); ctx.moveTo(0, yy); for (var xx = 0; xx <= W; xx += 40 * D) ctx.lineTo(xx, yy + Math.sin(xx / (90 * D) + tm + l) * 2.5 * D); ctx.stroke(); }
    // ondas (cursor + gotas)
    if (!reduce && tm - last > 2.6) { last = tm; ripples.push({ x: cx, y: wy + 14 * D, t: tm, a: .7 }); }
    ripples = ripples.filter(function (r) { return tm - r.t < 3.2; });
    ripples.forEach(function (r) {
      var k = (tm - r.t) / 3.2;
      for (var j = 0; j < 3; j++) { var kk = k - j * .12; if (kk <= 0) continue;
        ctx.strokeStyle = 'rgba(255,255,255,' + (r.a * (1 - kk)) + ')'; ctx.lineWidth = 1.4 * D;
        ctx.beginPath(); ctx.ellipse(r.x, r.y, kk * u * .42, kk * u * .07, 0, 0, 6.29); ctx.stroke(); }
    });
    // vapor
    for (var s = 0; s < 5; s++) {
      var sy = (H * .9 - ((tm * 18 * D + s * 90 * D) % (H * .7)));
      var sg = ctx.createRadialGradient(cx + Math.sin(tm * .6 + s) * 60 * D, sy, 0, cx + Math.sin(tm * .6 + s) * 60 * D, sy, 90 * D);
      sg.addColorStop(0, 'rgba(255,255,255,.18)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
    }
    // pedras: empilhadas -> afastadas e girando em órbita
    var base = u * .34, n = stones.length, list = [];
    for (var i = 0; i < n; i++) {
      var st = stones[i], stackY = wy - base * .02 - i * base * .19;
      var spread = e * (i - (n - 1) / 2) * base * .34, ang = e * (tm * .35 + i * 1.256);
      var ox = Math.sin(ang) * e * base * .55, oz = Math.cos(ang) * e;
      var y = stackY - e * base * (.15 + i * .05) - spread * .4 + Math.sin(tm * 1.1 + i) * 3 * D * (.3 + e);
      var sc = 1 + oz * .18;
      list.push({ z: oz, f: function (st, x, y, sc, i) { return function () {
        stone(x, y, st.w * base * .5 * sc, st.h * base * .5 * sc, Math.sin(tm * .4 + i) * .04 * e + (i % 2 ? .05 : -.04) * e, st.c, '#a99d94');
      }; }(st, cx + ox, y, sc, i) });
    }
    list.sort(function (a, b) { return a.z - b.z; }).forEach(function (o) { o.f(); });
    // pétalas com profundidade
    petals.forEach(function (q) {
      var px = ((q.x + tm * .012 * q.s + e * .15 * q.z) % 1) * W, py = ((q.y + tm * .02 * q.s - e * .25 * q.z + 2) % 1) * H;
      var r = (5 + 9 * q.z) * D; ctx.save(); ctx.translate(px, py); ctx.rotate(q.r + tm * q.s * .6);
      ctx.globalAlpha = .35 + .5 * q.z; ctx.fillStyle = q.k > .5 ? '#d99a87' : '#e7b9a6';
      ctx.beginPath(); ctx.ellipse(0, 0, r, r * .55, 0, 0, 6.29); ctx.fill(); ctx.restore();
    });
    // textos por trecho
    ui.forEach(function (o) {
      var f = .06, v = p < o.a || p > o.b ? 0 : Math.min(1, (p - o.a) / f, (o.b - p) / f);
      if (o.a === 0) v = p > o.b ? 0 : Math.min(1, (o.b - p) / f);
      o.el.style.opacity = v; o.el.style.transform = 'translateY(' + (1 - v) * 18 + 'px)'; o.el.style.pointerEvents = v > .5 ? 'auto' : 'none';
    });
    if (hint) hint.style.opacity = p < .04 ? 1 : 0;
    if (!reduce) requestAnimationFrame(frame);
  }
  var ui = [].map.call(sec.querySelectorAll('[data-in]'), function (el) { var a = el.dataset.in.split('-').map(Number); return { el: el, a: a[0], b: a[1] }; });
  var hint = sec.querySelector('.hx-hint'), lastMove = 0;
  function poke(ev) {
    var now = performance.now(); if (now - lastMove < 120) return; lastMove = now;
    var r = cv.getBoundingClientRect(), pt = ev.touches ? ev.touches[0] : ev;
    var y = (pt.clientY - r.top) * D; if (y < H * .64) return;
    ripples.push({ x: (pt.clientX - r.left) * D, y: y, t: (now - t0) / 1000, a: .9 });
  }
  sec.addEventListener('pointermove', poke, { passive: true });
  sec.addEventListener('touchstart', poke, { passive: true });
  addEventListener('resize', size); size(); requestAnimationFrame(frame);
})();
