/* Angela Spa: camada de efeitos no estilo React Bits, em JS puro (sem React).
   Cada efeito leva o nome do componente React Bits que ele reproduz. */
(function () {
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(pointer:fine)').matches && !RM;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var mouse = { x: -9999, y: -9999 };
  addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  function onVisible(el, fn, th) {
    var o = new IntersectionObserver(function (es) { es.forEach(function (x) { fn(x.isIntersecting); }); }, { threshold: th || 0 });
    o.observe(el);
  }
  // Laço de animação que só roda com o elemento visível
  function loop(el, draw) {
    var on = false, raf = 0;
    function tick(t) { draw(t); if (on) raf = requestAnimationFrame(tick); }
    onVisible(el, function (v) { if (v && !on) { on = true; raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } });
  }
  function canvasIn(host, cls) {
    var c = document.createElement('canvas'); c.className = 'fx-bg ' + (cls || ''); c.setAttribute('aria-hidden', 'true');
    host.insertBefore(c, host.firstChild);
    var ctx = c.getContext('2d'), s = { c: c, ctx: ctx, w: 0, h: 0 };
    function rs() { var r = host.getBoundingClientRect(); s.w = r.width; s.h = r.height; c.width = r.width * DPR; c.height = r.height * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
    rs(); addEventListener('resize', rs); s.rs = rs;
    return s;
  }

  /* 1. SplitText: título do hero entra letra a letra */
  $$('[data-fx="split"]').forEach(function (el) {
    var i = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
            var ws = document.createElement('span'); ws.className = 'sw';
            w.split('').forEach(function (ch) { var s = document.createElement('span'); s.className = 'sc'; s.textContent = ch; s.style.animationDelay = (RM ? 0 : 0.25 + i++ * 0.035) + 's'; ws.appendChild(s); });
            f.appendChild(ws);
          });
          n.replaceWith(f);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
    el.classList.add('split-on');
  });

  /* 2. BlurText: títulos de seção desfocados que entram palavra a palavra */
  $$('h2[data-fx="blur"]').forEach(function (el) {
    var i = 0;
    [].slice.call(el.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          var s = document.createElement('span'); s.className = 'bw'; s.textContent = w; s.style.transitionDelay = i++ * 0.09 + 's'; f.appendChild(s);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1) { n.classList.add('bw'); n.style.transitionDelay = i++ * 0.09 + 's'; }
    });
    onVisible(el, function (v) { if (v) el.classList.add('blur-in'); }, 0.3);
  });

  /* 3. RotatingText: tratamento do dia que troca sozinho */
  $$('.rot').forEach(function (el) {
    var ws = el.dataset.words.split('|'), i = 0;
    el.textContent = ws[0];
    if (RM) return;
    setInterval(function () {
      el.classList.add('out');
      setTimeout(function () { i = (i + 1) % ws.length; el.textContent = ws[i]; el.classList.remove('out'); el.classList.add('inn'); setTimeout(function () { el.classList.remove('inn'); }, 40); }, 380);
    }, 2400);
  });

  /* 4. CountUp: números que sobem quando aparecem */
  $$('[data-count]').forEach(function (el) {
    var to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), done = false;
    onVisible(el, function (v) {
      if (!v || done) return; done = true;
      if (RM) return;
      var t0 = performance.now(), dur = 1400;
      (function st(t) {
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * e).toFixed(dec).replace('.', ',');
        if (p < 1) requestAnimationFrame(st);
      })(t0);
    }, 0.5);
  });

  /* 5. ScrollVelocity: a faixa de tratamentos acelera e inverte com a rolagem */
  $$('[data-fx="velocity"]').forEach(function (wrap) {
    var row = wrap.firstElementChild; row.style.animation = 'none';
    var x = 0, v = 0, lastY = scrollY, half = 0;
    function m() { half = row.scrollWidth / 2; } m(); addEventListener('resize', m);
    loop(wrap, function () {
      var dy = scrollY - lastY; lastY = scrollY;
      v += (dy * 0.35 - v) * 0.1;
      var base = RM ? 0 : 0.6, dir = v < -0.2 ? -1 : 1;
      x -= (base + Math.abs(v)) * dir;
      if (x <= -half) x += half; if (x > 0) x -= half;
      row.style.transform = 'translate3d(' + x + 'px,0,0)';
    });
  });

  /* 6. CurvedLoop: frase correndo numa curva entre as seções */
  $$('[data-fx="curved"]').forEach(function (box) {
    var txt = box.dataset.text, ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '0 0 1440 160'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(ns, 'path'); p.setAttribute('id', 'cl-path'); p.setAttribute('d', 'M-100,110 Q720,10 1540,110'); p.setAttribute('fill', 'none');
    var t = document.createElementNS(ns, 'text'), tp = document.createElementNS(ns, 'textPath');
    tp.setAttribute('href', '#cl-path'); tp.textContent = (txt + '   ').repeat(8);
    t.appendChild(tp); svg.appendChild(p); svg.appendChild(t); box.appendChild(svg);
    var off = 0, len = 0, drag = null, vel = 0;
    setTimeout(function () { len = tp.getComputedTextLength() / 8; }, 300);
    box.addEventListener('pointerdown', function (e) { drag = e.clientX; box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', function (e) { if (drag != null) { vel = (e.clientX - drag) * 1.4; off += vel; drag = e.clientX; } });
    box.addEventListener('pointerup', function () { drag = null; });
    loop(box, function () {
      if (drag == null) off -= RM ? 0 : 1.1;
      if (len) { while (off < -len) off += len; while (off > 0) off -= len; }
      tp.setAttribute('startOffset', off);
    });
  });

  /* 7. TiltedCard + 8. SpotlightCard: cards inclinam e ganham luz no cursor */
  /* 9. MagicBento: a borda dos cards acende conforme o cursor se aproxima */
  if (FINE) {
    $$('.tilt').forEach(function (c) {
      c.addEventListener('pointermove', function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        c.style.transform = 'perspective(800px) rotateX(' + (0.5 - y) * 7 + 'deg) rotateY(' + (x - 0.5) * 9 + 'deg)';
      });
      c.addEventListener('pointerleave', function () { c.style.transform = ''; });
    });
    var bento = $('.svc');
    if (bento) {
      var cards = $$('.card', bento);
      addEventListener('pointermove', function (e) {
        cards.forEach(function (c) {
          var r = c.getBoundingClientRect();
          var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
          var d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / 260);
          c.style.setProperty('--bx', (e.clientX - r.left) + 'px'); c.style.setProperty('--by', (e.clientY - r.top) + 'px'); c.style.setProperty('--bi', k.toFixed(3));
        });
      }, { passive: true });
      /* partículas que sobem do card em hover, como no MagicBento */
      cards.forEach(function (c) {
        var tm = 0;
        c.addEventListener('pointerenter', function () {
          clearInterval(tm);
          tm = setInterval(function () {
            var p = document.createElement('i'); p.className = 'bp';
            p.style.left = 10 + Math.random() * 80 + '%'; p.style.top = 40 + Math.random() * 50 + '%';
            c.appendChild(p); setTimeout(function () { p.remove(); }, 1600);
          }, 140);
        });
        c.addEventListener('pointerleave', function () { clearInterval(tm); });
      });
    }
  }

  /* 10. Magnet: botões puxados de leve pelo cursor */
  if (FINE) $$('.btn,.pill,.fab').forEach(function (b) {
    var pad = 60;
    addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy;
      if (Math.abs(dx) < r.width / 2 + pad && Math.abs(dy) < r.height / 2 + pad) { b.style.transform = 'translate(' + dx * 0.18 + 'px,' + dy * 0.25 + 'px)'; b.classList.add('mag'); }
      else if (b.classList.contains('mag')) { b.style.transform = ''; b.classList.remove('mag'); }
    }, { passive: true });
  });

  /* 11. ClickSpark: faíscas onde a pessoa clica */
  if (!RM) {
    var sc = document.createElement('canvas'); sc.className = 'fx-spark'; sc.setAttribute('aria-hidden', 'true'); document.body.appendChild(sc);
    var sx = sc.getContext('2d'), sparks = [], running = false;
    function srs() { sc.width = innerWidth * DPR; sc.height = innerHeight * DPR; sx.setTransform(DPR, 0, 0, DPR, 0, 0); } srs(); addEventListener('resize', srs);
    function sdraw(t) {
      sx.clearRect(0, 0, innerWidth, innerHeight);
      sparks = sparks.filter(function (s) { return t - s.t < 480; });
      sparks.forEach(function (s) {
        var p = (t - s.t) / 480, e = p * (2 - p), d = e * 34, l = 12 * (1 - e);
        sx.strokeStyle = 'rgba(183,112,90,' + (1 - p) + ')'; sx.lineWidth = 2; sx.beginPath();
        sx.moveTo(s.x + Math.cos(s.a) * d, s.y + Math.sin(s.a) * d); sx.lineTo(s.x + Math.cos(s.a) * (d + l), s.y + Math.sin(s.a) * (d + l)); sx.stroke();
      });
      if (sparks.length) requestAnimationFrame(sdraw); else running = false;
    }
    addEventListener('pointerdown', function (e) {
      var t = performance.now();
      for (var i = 0; i < 8; i++) sparks.push({ x: e.clientX, y: e.clientY, a: i / 8 * Math.PI * 2, t: t });
      if (!running) { running = true; requestAnimationFrame(sdraw); }
    }, { passive: true });
  }

  /* 12. BlobCursor: duas bolhas que seguem o cursor com atraso */
  if (FINE) {
    var g = $('.glow'), dot = document.createElement('div'); dot.className = 'blob-dot'; dot.setAttribute('aria-hidden', 'true'); document.body.appendChild(dot);
    var a = { x: innerWidth / 2, y: innerHeight / 2 }, b = { x: a.x, y: a.y };
    (function bl() {
      if (mouse.x > -9000) {
        a.x += (mouse.x - a.x) * 0.08; a.y += (mouse.y - a.y) * 0.08;
        b.x += (mouse.x - b.x) * 0.3; b.y += (mouse.y - b.y) * 0.3;
        if (g) g.style.transform = 'translate(' + a.x + 'px,' + a.y + 'px)';
        dot.style.transform = 'translate(' + b.x + 'px,' + b.y + 'px)';
      }
      requestAnimationFrame(bl);
    })();
  } else { var gg = $('.glow'); if (gg) gg.style.display = 'none'; }

  /* 13. Waves: linhas de água que ondulam e desviam do cursor (seção 40 anos) */
  $$('[data-fx="waves"]').forEach(function (host) {
    var s = canvasIn(host, 'waves'), ctx = s.ctx;
    loop(host, function (t) {
      var r = s.c.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
      ctx.clearRect(0, 0, s.w, s.h); ctx.lineWidth = 1;
      var rows = 16, gap = s.h / rows;
      for (var j = 1; j < rows; j++) {
        ctx.strokeStyle = 'rgba(95,116,104,' + (0.08 + 0.1 * (j / rows)) + ')';
        ctx.beginPath();
        for (var x = 0; x <= s.w + 20; x += 18) {
          var y = j * gap + Math.sin(x * 0.006 + t * 0.0007 + j * 0.5) * 9 + Math.sin(x * 0.013 - t * 0.0011) * 4;
          var dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
          if (d < 160 && !RM) y += (dy / (d || 1)) * (160 - d) * 0.22;
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    });
  });

  /* 14. DotField: grade de pontos que respira e cresce perto do cursor (Como funciona) */
  $$('[data-fx="dots"]').forEach(function (host) {
    var s = canvasIn(host, 'dots'), ctx = s.ctx;
    loop(host, function (t) {
      var r = s.c.getBoundingClientRect(), mx = mouse.x - r.left, my = mouse.y - r.top;
      ctx.clearRect(0, 0, s.w, s.h);
      var g = 28;
      for (var y = g / 2; y < s.h; y += g) for (var x = g / 2; x < s.w; x += g) {
        var d = Math.hypot(x - mx, y - my), k = Math.max(0, 1 - d / 180);
        var w = RM ? 0 : Math.sin(t * 0.0012 + x * 0.02 + y * 0.015) * 0.4;
        ctx.fillStyle = k > 0 ? 'rgba(183,112,90,' + (0.18 + k * 0.6) + ')' : 'rgba(43,38,34,.10)';
        ctx.beginPath(); ctx.arc(x, y, 1.3 + w + k * 3, 0, 6.283); ctx.fill();
      }
    });
  });

  /* 15. Particles: pétalas de luz subindo no rodapé */
  $$('[data-fx="particles"]').forEach(function (host) {
    var s = canvasIn(host, 'parts'), ctx = s.ctx, ps = [];
    for (var i = 0; i < 46; i++) ps.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 2.2, v: 0.0003 + Math.random() * 0.0008, p: Math.random() * 6 });
    loop(host, function (t) {
      ctx.clearRect(0, 0, s.w, s.h);
      ps.forEach(function (q) {
        if (!RM) { q.y -= q.v; if (q.y < -0.05) { q.y = 1.05; q.x = Math.random(); } }
        var x = (q.x + Math.sin(t * 0.0005 + q.p) * 0.02) * s.w, y = q.y * s.h;
        ctx.fillStyle = 'rgba(226,164,143,' + (0.25 + 0.35 * Math.sin(t * 0.002 + q.p) ** 2) + ')';
        ctx.beginPath(); ctx.arc(x, y, q.r, 0, 6.283); ctx.fill();
      });
    });
  });

  /* 16. ScrollFloat: letras do título flutuam conforme a rolagem */
  $$('[data-fx="float"]').forEach(function (el) {
    var cs = [], i = 0;
    [].slice.call(el.childNodes).forEach(function (n) {
      var em = n.nodeType === 1, txt = n.textContent, f = document.createDocumentFragment(), host = em ? n.cloneNode(false) : f;
      txt.split('').forEach(function (ch) { var s = document.createElement('span'); s.className = 'fc'; s.textContent = ch; s.dataset.i = i++; host.appendChild(s); cs.push(s); });
      if (em) { f.appendChild(host); }
      n.replaceWith(f);
    });
    if (RM) return;
    function up() {
      var r = el.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * 0.6)));
      cs.forEach(function (s, k) {
        var q = Math.max(0, Math.min(1, p * 1.6 - k / cs.length * 0.6));
        s.style.transform = 'translateY(' + (1 - q) * 60 + 'px) scaleY(' + (1 + (1 - q) * 0.6) + ')'; s.style.opacity = q;
      });
    }
    addEventListener('scroll', up, { passive: true }); up();
  });

  /* 17. GlassSurface: reflexo de vidro que acompanha o dedo ou o cursor nos painéis do hero */
  $$('.glass').forEach(function (gl) {
    gl.addEventListener('pointermove', function (e) {
      var r = gl.getBoundingClientRect();
      gl.style.setProperty('--gx', (e.clientX - r.left) / r.width * 100 + '%'); gl.style.setProperty('--gy', (e.clientY - r.top) / r.height * 100 + '%');
    });
  });

  /* 18. TextType: prévia da mensagem do WhatsApp sendo digitada */
  var pv = $('#pv');
  if (pv) {
    var tgt = '', shown = '', tmr = 0;
    function compose() {
      var nm = ($('#nm').value || '').trim();
      return 'Olá! ' + (nm ? 'Sou ' + nm + '. ' : '') + 'Tenho interesse em ' + $('#op').value.toLowerCase() + ', de preferência ' + $('#pr').value.toLowerCase() + '.';
    }
    function type() {
      clearTimeout(tmr);
      if (RM) { pv.textContent = shown = tgt; return; }
      var k = 0; while (k < shown.length && shown[k] === tgt[k]) k++;
      if (shown.length > k) shown = shown.slice(0, -1); else if (shown.length < tgt.length) shown = tgt.slice(0, shown.length + 1); else return;
      pv.textContent = shown; tmr = setTimeout(type, shown.length > k ? 12 : 28);
    }
    ['nm', 'op', 'pr'].forEach(function (id) { $('#' + id).addEventListener('input', function () { tgt = compose(); type(); }); });
    onVisible(pv, function (v) { if (v && !tgt) { tgt = compose(); type(); } }, 0.5);
  }

  /* 19. Noise: grão de filme sutil sobre a página */
  if (!RM) {
    var nc = document.createElement('canvas'); nc.width = nc.height = 140; var nx = nc.getContext('2d'), frames = [];
    for (var f = 0; f < 4; f++) {
      var im = nx.createImageData(140, 140);
      for (var p = 0; p < im.data.length; p += 4) { var v = Math.random() * 255 | 0; im.data[p] = im.data[p + 1] = im.data[p + 2] = v; im.data[p + 3] = 255; }
      nx.putImageData(im, 0, 0); frames.push('url(' + nc.toDataURL() + ')');
    }
    var nz = document.createElement('div'); nz.className = 'fx-noise'; nz.setAttribute('aria-hidden', 'true'); document.body.appendChild(nz);
    var fi = 0; setInterval(function () { nz.style.backgroundImage = frames[fi++ % 4]; }, 120);
  }

  /* 20. Hero em vídeo: quando o vídeo do Wan existir, ele substitui a animação e avança com a rolagem */
  var vid = $('.hx-vid');
  if (vid && vid.dataset.src) {
    vid.src = vid.dataset.src;
    vid.addEventListener('loadedmetadata', function () {
      var sec = $('.hx'); sec.classList.add('has-vid');
      function scrub() {
        var r = sec.getBoundingClientRect(), tot = sec.offsetHeight - innerHeight, p = Math.max(0, Math.min(1, -r.top / tot));
        if (vid.duration) vid.currentTime = p * (vid.duration - 0.05);
      }
      addEventListener('scroll', scrub, { passive: true }); scrub();
    });
  }
})();
