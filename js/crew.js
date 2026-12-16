/* Crew: cursores multiplayer que constroem o site conforme o visitante rola e depois esperam num cantinho até a próxima parte aparecer.
   Cada bloco entra quando um cursor chega, arrasta a caixa de seleção e "solta" o elemento (revelado por clip-path).
   Rápido por desenho: vários cursores em paralelo, ~0,8 s por bloco, e um limite de segurança que revela o que ficar para trás. */
(() => {
  const qs = new URLSearchParams(location.search);
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OFF = RM || qs.has('fast') || qs.has('nocrew');
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  const ATOMIC = '[data-build],.ct-phone,[data-lit],.me-card,.bk-card,.bk-feat,.t-top,.t-strip,.t-word,.t-pick,.t-copy,.t-spec,.t-foot,.chips,.seg,.mac-wrap,.ip-phone,.rg-cap,form,.stats,.foot';
  const LEAF = 'h1,h2,h3,h4,p,img,video,iframe,canvas,button,a,label,input,textarea,.kick,.title,.sub';
  const SECTIONS = '#nav,#hero,#tech,#rocketGap,#proj,#books,#me,#contact';

  function collect() {
    const out = [];
    $$(SECTIONS).forEach(sec => {
      let c = sec.id === 'nav' ? [...sec.children] : sec.id === 'hero' ? $$('[data-build]', sec) : sec.id === 'tech' ? $$('.t-top,.t-strip,.t-pick,.t-copy,.t-spec,.t-foot', sec) : $$(LEAF + ',' + ATOMIC, sec);
      c = c.map(el => { const a = el.parentElement && el.parentElement.closest(ATOMIC); return a && sec.contains(a) && a !== sec ? a : el; });
      c = [...new Set(c)].filter(el => !el.closest('[hidden],[aria-hidden="true"]:not([data-build])') || el.matches('[data-build]'));
      c = c.filter(el => !c.some(o => o !== el && o.contains(el)));
      c.forEach(el => out.push(el));
    });
    return out;
  }

  const NAMES = ['Ada', 'Linus', 'Grace', 'Alan', 'Margaret', 'Ken', 'Hedy', 'Tim', 'Joan', 'Radia'];
  /* mesma paleta dos cursores do enxame (seção de tecnologia) e do site do Colin: um único estilo de cursor no site todo */
  const TONES = ['#F24E1E', '#A259FF', '#1ABCFE', '#0ACF83', '#FFC700', '#E8467C', '#0D99FF', '#FF8A00', '#14AE5C', '#9747FF'];
  const ARROW = c => `<svg width="22" height="22" viewBox="0 0 26 26" fill="none"><path d="M1.5 1.2L1.5 17.6L5.9 13.6L8.6 19.6L11.4 18.3L8.7 12.4L14.4 12.0Z" fill="${c}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

  let layer, cursors = [], queue = [], built = new WeakSet(), pending = new Map(), mx = -999, my = -999, started = false;

  function hideAll(els) { els.forEach(el => el.classList.add('cb-wait')); }
  function reveal(el, ms = 340) {
    if (built.has(el)) return; built.add(el); pending.delete(el);
    el.style.setProperty('--cb-ms', ms + 'ms'); el.classList.remove('cb-wait'); el.classList.add('cb-in');
    setTimeout(() => el.classList.remove('cb-in'), ms + 60);
  }

  function makeCursor(i) {
    const el = document.createElement('div'); el.className = 'crw';
    el.innerHTML = ARROW(TONES[i % TONES.length]) + `<span style="background:${TONES[i % TONES.length]}">${NAMES[i % NAMES.length]}</span>`;
    layer.appendChild(el);
    const dot = document.createElement('i'); dot.style.background = TONES[i % TONES.length]; dot.title = NAMES[i % NAMES.length]; dock.firstChild.appendChild(dot);
    const p = dockPt(i);
    return { el, dot, x: p.x, y: p.y, job: null, wander: null, i };
  }

  /* doca: uma pílula discreta no canto com a equipe; os cursores saem dela para construir e voltam para ela */
  let dock, dockLbl, dockHide = 0;
  function makeDock() {
    dock = document.createElement('div'); dock.className = 'crw-dock';
    dock.innerHTML = '<span class="crw-dots"></span><b></b>'; dockLbl = dock.lastChild; layer.appendChild(dock);
  }
  function dockPt(i) { const m = innerWidth < 700 ? 12 : 18, h = innerWidth < 700 ? 26 : 30; return { x: m + 12 + i * 11, y: innerHeight - m - h + 8 }; }
  function updDock(now) {
    const busy = cursors.filter(c => c.job && !c.tap).length, en = document.body.classList.contains('lang-en');
    const left = cands.filter(e => !built.has(e)).length;
    const txt = busy ? (en ? `${busy} building` : `${busy} construindo`) : left ? (en ? 'crew on standby' : 'equipe a postos') : (en ? 'site built ✓' : 'site montado ✓');
    if (dockLbl.textContent !== txt) dockLbl.textContent = txt;
    dock.classList.toggle('busy', busy > 0);
    if (!left && !busy) { dockHide = dockHide || now; dock.classList.toggle('gone', now - dockHide > 2500); } else { dockHide = 0; dock.classList.remove('gone'); }
  }

  function boxEl() { const b = document.createElement('div'); b.className = 'crw-box'; b.innerHTML = '<i></i><i></i><i></i><i></i><em></em>'; layer.appendChild(b); return b; }

  /* tarefa de construir: voar até o canto, arrastar a caixa, soltar */
  function buildJob(c, el) {
    const r0 = el.getBoundingClientRect();
    const fx = c.x, fy = c.y, bend = rand(-80, 80);
    const fly = Math.min(300, 120 + Math.hypot(r0.left - fx, r0.top - fy) * .22), drag = 180;
    let t = 0, box = null;
    return dt => {
      t += dt * 1000;
      const r = el.getBoundingClientRect();
      const tx = Math.max(4, r.left), ty = Math.max(4, r.top);
      const w = Math.min(r.width, innerWidth - tx - 4), h = Math.min(r.height, innerHeight - ty - 4);
      if (t < fly) {
        const k = ease(t / fly), dx = tx - fx, dy = ty - fy, d = Math.hypot(dx, dy) || 1, off = Math.sin(Math.PI * k) * bend;
        c.x = fx + dx * k + (-dy / d) * off; c.y = fy + dy * k + (dx / d) * off;
        return false;
      }
      if (!box) { box = boxEl(); c.el.classList.add('press'); }
      const k = easeOut(Math.min(1, (t - fly) / drag));
      Object.assign(box.style, { left: tx + 'px', top: ty + 'px', width: Math.max(0, w * k) + 'px', height: Math.max(0, h * k) + 'px' });
      box.lastChild.textContent = Math.round(r.width * k) + ' × ' + Math.round(r.height * k);
      c.x = tx + w * k; c.y = ty + h * k;
      if (k >= 1) { c.el.classList.remove('press'); reveal(el); const b = box; setTimeout(() => b.remove(), 140); return true; }
      return false;
    };
  }

  /* toque/clique do visitante: os cursores livres correm até o ponto, formam uma roda, "clicam" juntos e voltam */
  function tapJob(c, X, Y, k, n) {
    const fx = c.x, fy = c.y, ang = (k / n) * Math.PI * 2 + rand(-.2, .2), R = 34 + (k % 2) * 16;
    const tx = X + Math.cos(ang) * R, ty = Y + Math.sin(ang) * R, fly = 260 + rand(0, 160) + k * 25, hold = 650;
    let t = 0, pressed = false;
    return dt => {
      t += dt * 1000;
      const q = ease(Math.min(1, t / fly));
      const spin = t > fly ? (t - fly) / 900 : 0, a2 = ang + spin;
      const px = t > fly ? X + Math.cos(a2) * R : tx, py = t > fly ? Y + Math.sin(a2) * R : ty;
      c.x = fx + (px - fx) * q; c.y = fy + (py - fy) * q;
      if (!pressed && t > fly) { pressed = true; c.el.classList.add('press'); setTimeout(() => c.el.classList.remove('press'), 160); }
      return t > fly + hold;
    };
  }
  function ripple(X, Y) {
    const r = document.createElement('div'); r.className = 'crw-tap'; r.style.left = X + 'px'; r.style.top = Y + 'px';
    layer.appendChild(r); setTimeout(() => r.remove(), 900);
  }
  function onTap(e) {
    if (e.button > 0) return;
    const X = e.clientX, Y = e.clientY; ripple(X, Y);
    const free = cursors.filter(c => !c.job).sort((a, b) => Math.hypot(a.x - X, a.y - Y) - Math.hypot(b.x - X, b.y - Y)).slice(0, innerWidth < 700 ? 4 : 7);
    free.forEach((c, k) => { c.job = tapJob(c, X, Y, k, free.length); c.tap = true; });
  }

  let cands = [], last = 0;
  function frame(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    /* ordena a fila pelos que estão mais perto do topo da tela */
    if (queue.length > 1) queue.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    for (const c of cursors) {
      if ((!c.job || c.tap) && queue.length) {
        const el = queue.shift();
        if (!built.has(el)) { c.job = buildJob(c, el); c.tap = false; }
      }
      if (c.job) { if (c.job(dt)) { c.job = null; c.tap = false; } }
      else {
        /* sem trabalho: volta para a doca (a pílula no canto) e some dentro dela */
        const d = dockPt(c.i);
        const k = Math.min(1, dt * 6); c.x += (d.x - c.x) * k; c.y += (d.y - c.y) * k;
      }
      const parked = !c.job && Math.hypot(c.x - dockPt(c.i).x, c.y - dockPt(c.i).y) < 40;
      c.el.classList.toggle('park', !c.job); c.el.classList.toggle('home', parked); c.el.classList.toggle('tap', !!c.tap);
      if (c.dot) c.dot.classList.toggle('on', !!c.job);
      c.el.style.transform = `translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,0)`;
    }
    updDock(now);
    /* segurança: nada fica escondido mais de 2,8 s depois de entrar na tela */
    pending.forEach((t0, el) => { if (now - t0 > 700) reveal(el, 200); });
    /* varredura: qualquer bloco escondido que já está na tela (ou acima) por mais de 1,5 s aparece */
    if (now - (sweepT || 0) > 400) { sweepT = now; cands.forEach(el => { if (built.has(el) || !el.classList.contains('cb-wait')) return; const r = el.getBoundingClientRect(); const vis = r.height > 0 && r.top < innerHeight * .92 && r.bottom > 0; if (r.bottom <= 0) { reveal(el, 0); return; } if (vis) { const t0 = seen.get(el) || now; seen.set(el, t0); if (now - t0 > 900) reveal(el, 200); } else seen.delete(el); }); }
    requestAnimationFrame(frame);
  }
  let sweepT = 0; const seen = new Map();

  function begin() {
    if (OFF || started) return; started = true;
    layer = document.createElement('div'); layer.className = 'crw-layer'; layer.setAttribute('aria-hidden', 'true'); document.body.appendChild(layer);
    makeDock();
    const n = innerWidth < 700 ? 4 : 7;
    for (let i = 0; i < n; i++) cursors.push(makeCursor(i));
    const io = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      if (e.isIntersecting && !built.has(el) && !queue.includes(el)) { queue.push(el); pending.set(el, performance.now()); io.unobserve(el); }
    }), { rootMargin: '0px 0px -6% 0px' });
    cands.forEach(el => io.observe(el));
    /* o que ficou acima (rolagem rápida ou link da navegação) aparece direto */
    addEventListener('scroll', () => { cands.forEach(el => { if (!built.has(el) && el.getBoundingClientRect().bottom < 0) { reveal(el, 0); const k = queue.indexOf(el); if (k >= 0) queue.splice(k, 1); } }); }, { passive: true });
    addEventListener('pointerdown', onTap, { passive: true });
    requestAnimationFrame(frame);
  }

  if (!OFF) { cands = collect(); hideAll(cands); }
  window.__crew = { begin, reveal, get count() { return cands.length; }, get left() { return cands.filter(e => !built.has(e)).length; } };
})();
