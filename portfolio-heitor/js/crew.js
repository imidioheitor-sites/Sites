/* Crew: cursores multiplayer que constroem o site conforme o visitante rola e depois continuam vagando pela tela.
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

  const ATOMIC = '[data-build],[data-lit],.me-card,.bk-card,.bk-feat,.t-top,.t-strip,.t-word,.t-pick,.t-copy,.t-spec,.t-foot,.chips,.seg,.mac-wrap,.ip-phone,.rg-cap,form,.stats,.foot';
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

  const NAMES = ['Ada', 'Linus', 'Grace', 'Alan', 'Hedy', 'Ken', 'Joan', 'Tim', 'Radia', 'Margaret'];
  const TONES = ['#111111', '#2b2b2b', '#444444', '#5d5d5d', '#1c1c1c', '#383838', '#505050', '#262626', '#3d3d3d', '#141414'];
  const ARROW = c => `<svg width="20" height="20" viewBox="0 0 26 26" fill="none"><path d="M1.5 1.2L1.5 17.6L5.9 13.6L8.6 19.6L11.4 18.3L8.7 12.4L14.4 12.0Z" fill="${c}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

  let layer, cursors = [], queue = [], built = new WeakSet(), pending = new Map(), mx = -999, my = -999, started = false;

  function hideAll(els) { els.forEach(el => el.classList.add('cb-wait')); }
  function reveal(el, ms = 340) {
    if (built.has(el)) return; built.add(el); pending.delete(el);
    el.style.setProperty('--cb-ms', ms + 'ms'); el.classList.remove('cb-wait'); el.classList.add('cb-in');
    setTimeout(() => el.classList.remove('cb-in'), ms + 60);
  }

  function makeCursor(i) {
    const el = document.createElement('div'); el.className = 'cw';
    el.innerHTML = ARROW(TONES[i % TONES.length]) + `<span style="background:${TONES[i % TONES.length]}">${NAMES[i % NAMES.length]}</span>`;
    layer.appendChild(el);
    const side = i % 2 ? innerWidth + 30 : -30;
    return { el, x: side, y: rand(innerHeight * .2, innerHeight * .8), job: null, wander: null, i };
  }

  function boxEl() { const b = document.createElement('div'); b.className = 'cw-box'; b.innerHTML = '<i></i><i></i><i></i><i></i><em></em>'; layer.appendChild(b); return b; }

  /* tarefa de construir: voar até o canto, arrastar a caixa, soltar */
  function buildJob(c, el) {
    const r0 = el.getBoundingClientRect();
    const fx = c.x, fy = c.y, bend = rand(-80, 80);
    const fly = Math.min(420, 160 + Math.hypot(r0.left - fx, r0.top - fy) * .3), drag = 260;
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

  /* vagar: escolhe um ponto (de preferência sobre algo já construído), vai devagar e para um pouco */
  function wanderJob(c) {
    let tx, ty;
    const vis = cands.filter(e => built.has(e)).map(e => e.getBoundingClientRect()).filter(r => r.bottom > 40 && r.top < innerHeight - 40 && r.width > 30);
    if (vis.length && Math.random() < .65) { const r = vis[(Math.random() * vis.length) | 0]; tx = rand(r.left + 10, Math.min(r.right, innerWidth - 40)); ty = rand(Math.max(r.top, 70), Math.min(r.bottom, innerHeight - 40)); }
    else { tx = rand(40, innerWidth - 80); ty = rand(80, innerHeight - 60); }
    const fx = c.x, fy = c.y, dur = rand(1600, 3200), hold = rand(500, 2200), bend = rand(-60, 60);
    let t = 0;
    return dt => {
      t += dt * 1000;
      const k = ease(Math.min(1, t / dur)), dx = tx - fx, dy = ty - fy, d = Math.hypot(dx, dy) || 1, off = Math.sin(Math.PI * k) * bend;
      c.x = fx + dx * k + (-dy / d) * off + Math.sin(t / 700 + c.i) * 2; c.y = fy + dy * k + (dx / d) * off + Math.cos(t / 800 + c.i) * 2;
      return t > dur + hold;
    };
  }

  let cands = [], last = 0;
  function frame(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    /* ordena a fila pelos que estão mais perto do topo da tela */
    if (queue.length > 1) queue.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    for (const c of cursors) {
      if (!c.job && queue.length) {
        const el = queue.shift();
        if (!built.has(el)) { c.job = buildJob(c, el); c.wander = null; }
      }
      if (c.job) { if (c.job(dt)) c.job = null; }
      else { if (!c.wander) c.wander = wanderJob(c); if (c.wander(dt)) c.wander = null; }
      /* desvia do mouse do visitante */
      const ddx = c.x - mx, ddy = c.y - my, dd = Math.hypot(ddx, ddy);
      if (!c.job && dd < 90 && dd > 0) { c.x += ddx / dd * (90 - dd) * .15; c.y += ddy / dd * (90 - dd) * .15; }
      c.el.style.transform = `translate3d(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px,0)`;
    }
    /* segurança: nada fica escondido mais de 2,8 s depois de entrar na tela */
    pending.forEach((t0, el) => { if (now - t0 > 2000) reveal(el, 220); });
    requestAnimationFrame(frame);
  }

  function begin() {
    if (OFF || started) return; started = true;
    layer = document.createElement('div'); layer.className = 'cw-layer'; layer.setAttribute('aria-hidden', 'true'); document.body.appendChild(layer);
    const n = innerWidth < 700 ? 6 : 12;
    for (let i = 0; i < n; i++) cursors.push(makeCursor(i));
    const io = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      if (e.isIntersecting && !built.has(el) && !queue.includes(el)) { queue.push(el); pending.set(el, performance.now()); io.unobserve(el); }
    }), { rootMargin: '0px 0px -6% 0px' });
    cands.forEach(el => io.observe(el));
    /* o que ficou acima (rolagem rápida ou link da navegação) aparece direto */
    addEventListener('scroll', () => { cands.forEach(el => { if (!built.has(el) && el.getBoundingClientRect().bottom < 0) { reveal(el, 0); const k = queue.indexOf(el); if (k >= 0) queue.splice(k, 1); } }); }, { passive: true });
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    requestAnimationFrame(frame);
  }

  if (!OFF) { cands = collect(); hideAll(cands); }
  window.__crew = { begin, reveal, get count() { return cands.length; }, get left() { return cands.filter(e => !built.has(e)).length; } };
})();
