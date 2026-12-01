/* HEsites scroll-hero: frames controlados por scroll, JS puro, sem dependências.
   Uso: <section class="sh" data-frames="frames/frame_{n}.webp" data-count="72" data-pad="4" data-scroll="350">
          <div class="sh-stick"><canvas class="sh-cv"></canvas><div class="sh-ui">...conteúdo...</div></div></section>
   Os elementos .sh-ui [data-in="0.0-0.3"] aparecem só nesse trecho do progresso (0 a 1). */
(function () {
  function init(sec) {
    var cv = sec.querySelector('.sh-cv'), ctx = cv.getContext('2d');
    var tpl = sec.dataset.frames, n = +sec.dataset.count, pad = +(sec.dataset.pad || 4);
    var scrollVh = +(sec.dataset.scroll || 350);
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    sec.style.height = reduce ? '100svh' : (100 + scrollVh) + 'svh';
    var imgs = new Array(n), ok = 0, cur = 0, target = 0, raf = 0;
    function url(i) { return tpl.replace('{n}', String(i + 1).padStart(pad, '0')); }
    function size() {
      var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); draw(true);
    }
    function draw(force) {
      var i = Math.round(cur), im = imgs[i];
      if (!im) { for (var k = 1; k < n && !im; k++) im = imgs[i - k] || imgs[i + k]; }
      if (!im || !im.complete || !im.naturalWidth) return;
      var cw = cv.width, ch = cv.height, s = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
      var w = im.naturalWidth * s, h = im.naturalHeight * s;
      ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
    }
    function load(i) {
      if (imgs[i] || i < 0 || i >= n) return;
      var im = new Image(); im.decoding = 'async'; im.onload = function () { ok++; if (Math.round(cur) === i) draw(); };
      im.src = url(i); imgs[i] = im;
    }
    // primeiro, frames espaçados (rolagem funciona logo), depois o resto
    for (var i = 0; i < n; i += 6) load(i); load(n - 1);
    var q = 0; (function fill() { for (var j = 0; j < 4 && q < n; j++) load(q++); if (q < n) setTimeout(fill, 30); })();
    function progress() {
      var r = sec.getBoundingClientRect(), total = sec.offsetHeight - innerHeight;
      return Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
    }
    var ui = [].slice.call(sec.querySelectorAll('[data-in]')).map(function (el) {
      var p = el.dataset.in.split('-').map(Number); return { el: el, a: p[0], b: p[1] };
    });
    function tick() {
      var p = progress(); target = p * (n - 1);
      cur += (target - cur) * 0.14; if (Math.abs(target - cur) < 0.01) cur = target;
      draw();
      ui.forEach(function (u) {
        var f = 0.06, v = p < u.a ? 0 : p > u.b ? 0 : Math.min(1, (p - u.a) / f, (u.b - p) / f);
        u.el.style.opacity = v; u.el.style.transform = 'translateY(' + ((1 - v) * 18) + 'px)';
        u.el.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
      });
      var hint = sec.querySelector('.sh-hint'); if (hint) hint.style.opacity = p < 0.04 ? 1 : 0;
      raf = (cur !== target || true) ? requestAnimationFrame(tick) : 0;
    }
    addEventListener('resize', size); size();
    if (reduce) { cur = 0; draw(); return; }
    tick();
  }
  document.addEventListener('DOMContentLoaded', function () {
    [].forEach.call(document.querySelectorAll('.sh'), init);
  });
})();
