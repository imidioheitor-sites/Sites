/* Seções novas: foguete (transição), "eu como pessoa" (xadrez, piano, Spotify, frases) e contato com iPhone */
import { Chess } from '../vendor/chess/chess.js';
import { createBoard3D } from './chess3d.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const CFG = window.SITE_EXTRAS || {};

/* ── foguete na frente: transição Tech → Projetos ── */
const gap = $('#rocketGap');
function rocketLoop() {
  if (!gap) return;
  const r = gap.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1);
  gap.style.setProperty('--rp', p.toFixed(4));
  try { const IV = $('#rocketInk').contentWindow.InkViewer; if (IV && IV.sections) { IV.seek(p * IV.sections.length * 3.5 * .999); } } catch (err) {}
}
addEventListener('scroll', rocketLoop, { passive: true }); rocketLoop();

/* ── Spotify: só aparece com o link da playlist (CFG.spotify) ── */
const sp = $('#spotifyBox');
if (!CFG.spotify) { const mc = $('#meMusic'); if (mc) mc.hidden = true; }
if (sp && CFG.spotify) sp.innerHTML = `<iframe title="Spotify" style="border:0;border-radius:18px" src="${CFG.spotify}" width="100%" height="352" allow="encrypted-media; clipboard-write" loading="lazy"></iframe>`;

/* ── Piano: toca a gravação do Heitor (audio/piano.mp3) e as teclas acendem pela análise de frequência do áudio.
      O visitante não toca; só assiste. Sem a gravação (CFG.pianoAudio=false) o cartão fica escondido. ── */
(function piano() {
  const box = $('#pianoKeys'), card = $('#mePiano'); if (!box) return;
  if (!CFG.pianoAudio) { if (card) card.hidden = true; return; }
  const LOW = 48, HIGH = 72; /* C3 a C5: duas oitavas */
  const isBlk = m => [1, 3, 6, 8, 10].includes(m % 12);
  const whites = []; for (let m = LOW; m <= HIGH; m++) if (!isBlk(m)) whites.push(m);
  const ww = 100 / whites.length;
  box.innerHTML = '';
  const keyEl = {};
  for (let m = LOW; m <= HIGH; m++) {
    const k = document.createElement('span'); k.className = 'pk ' + (isBlk(m) ? 'blk' : 'wht');
    if (isBlk(m)) { const wi = whites.indexOf(m - 1); k.style.left = `calc(${(wi + 1) * ww}% - ${ww * .32}%)`; k.style.width = ww * .64 + '%'; }
    box.appendChild(k); keyEl[m] = k;
  }
  const rec = $('#pianoRec'), au = new Audio('audio/piano.mp3'); au.preload = 'auto'; rec.hidden = false;
  let ctx = null, an = null, buf = null, raf = 0;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const clear = () => Object.values(keyEl).forEach(k => k.classList.remove('on'));
  function frame() {
    an.getFloatFrequencyData(buf);
    const binHz = ctx.sampleRate / an.fftSize, e = {};
    let mx = -Infinity;
    for (let m = LOW - 13; m <= HIGH + 13; m++) { const i = Math.round(hz(m) / binHz); const v = Math.max(buf[i - 1] || -200, buf[i] || -200, buf[i + 1] || -200); e[m] = v; if (v > mx) mx = v; }
    for (let m = LOW; m <= HIGH; m++) {
      /* nota acesa quando a energia está perto do pico do quadro e é máximo local entre meios-tons vizinhos */
      const v = Math.max(e[m], e[m - 12] - 6, e[m + 12] - 6);
      const on = v > mx - 9 && v > -62 && e[m] >= e[m - 1] && e[m] >= e[m + 1];
      keyEl[m].classList.toggle('on', on);
    }
    raf = requestAnimationFrame(frame);
  }
  rec.addEventListener('click', () => {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); an = ctx.createAnalyser(); an.fftSize = 8192; an.smoothingTimeConstant = .55; buf = new Float32Array(an.frequencyBinCount); const src = ctx.createMediaElementSource(au); src.connect(an); an.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    if (au.paused) { if (window.__player) window.__player.audio.pause(); au.play(); rec.classList.add('on'); raf = requestAnimationFrame(frame); } else { au.pause(); rec.classList.remove('on'); cancelAnimationFrame(raf); clear(); }
  });
  au.addEventListener('ended', () => { rec.classList.remove('on'); cancelAnimationFrame(raf); clear(); });
})();

/* ── Xadrez: você de brancas contra o Stockfish 17.1 (lite) de pretas, que abre com a Siciliana Najdorf ── */
(function chessGame() {
  const host = $('#chessBoard'); if (!host) return;
  const G = new Chess(), U = { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' }, UW = U;
  let sel = null, last = null, busy = false;
  const status = $('#chessStatus');
  const PT = () => document.documentElement.lang !== 'en' && !document.body.classList.contains('lang-en');
  /* Livro de abertura das pretas (Siciliana; linha principal Najdorf). Chave = lances desde o início, em SAN. */
  const BOOK = {
    'e4': 'c5',
    'e4 c5 Nf3': 'd6', 'e4 c5 Nf3 d6 d4': 'cxd4', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4': 'Nf6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3': 'a6',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5': 'e6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2': 'e5',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4': 'e6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f3': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 h3': 'e5',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 f4': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 a4': 'e5', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 g3': 'e5',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3': 'Be6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nf3': 'Qc7',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3': 'Be7', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4': 'Be7',
    'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3': 'b5',
    'e4 c5 Nf3 d6 Bb5+': 'Bd7', 'e4 c5 Nf3 d6 c3': 'Nf6', 'e4 c5 Nf3 d6 d4 cxd4 Qxd4': 'Nc6', 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 f3': 'e5',
    'e4 c5 Nc3': 'Nc6', 'e4 c5 c3': 'Nf6', 'e4 c5 d4': 'cxd4', 'e4 c5 d4 cxd4 c3': 'Nf6', 'e4 c5 f4': 'd5', 'e4 c5 Bc4': 'e6', 'e4 c5 b4': 'cxb4'
  };
  /* Stockfish em Web Worker (arquivo local em vendor/stockfish) */
  let sf = null, sfReady = false, pending = null;
  try {
    sf = new Worker('vendor/stockfish/stockfish.js');
    sf.onmessage = e => {
      const line = String(e.data || '');
      if (line === 'uciok') { sf.postMessage('setoption name Skill Level value 16'); sf.postMessage('isready'); }
      else if (line === 'readyok') sfReady = true;
      else if (line.startsWith('bestmove') && pending) { const mv = line.split(' ')[1]; const r = pending; pending = null; r(mv); }
    };
    sf.postMessage('uci');
  } catch (err) { sf = null; }
  const history = () => G.history().join(' ');
  function engineMove() {
    const bk = BOOK[history()];
    if (bk) { try { return Promise.resolve(G.move(bk)); } catch (err) {} }
    if (!sf) return Promise.resolve(null);
    return new Promise(res => {
      pending = uci => { if (!uci || uci === '(none)') return res(null); try { res(G.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' })); } catch (err) { res(null); } };
      sf.postMessage('position fen ' + G.fen()); sf.postMessage('go movetime 900');
    });
  }
  const over = () => { if (!G.isGameOver()) return false; status.textContent = G.isCheckmate() ? (G.turn() === 'w' ? (PT() ? 'Xeque-mate. O Heitor venceu.' : 'Checkmate. Heitor wins.') : (PT() ? 'Xeque-mate. Você venceu!' : 'Checkmate. You win!')) : (PT() ? 'Empate.' : 'Draw.'); return true; };
  let b3 = null; try { b3 = createBoard3D(host, { onSquare: sq => onSq(sq) }); } catch (err) { console.warn('chess3d', err); }
  function kingSq() { for (const row of G.board()) for (const c of row) if (c && c.type === 'k' && c.color === G.turn()) return c.square; return null; }
  function draw() {
    const legal = sel ? G.moves({ square: sel, verbose: true }).map(m => m.to) : [];
    if (b3) b3.update(G.board(), { sel, legal, last, check: G.inCheck() ? kingSq() : null });
    if (!G.isGameOver()) status.textContent = G.inCheck() ? (PT() ? 'Xeque!' : 'Check!') : (G.turn() === 'w' ? (PT() ? 'Sua vez (brancas)' : 'Your move (white)') : (PT() ? 'Pensando…' : 'Thinking…'));
  }
  async function onSq(sq) {
    if (busy || G.turn() !== 'w' || G.isGameOver()) return;
    const p = G.get(sq);
    if (sel && sel !== sq) {
      let mv = null; try { mv = G.move({ from: sel, to: sq, promotion: 'q' }); } catch (err) { mv = null; }
      if (mv) { last = mv; sel = null; busy = true; draw(); if (over()) { busy = false; return; } await new Promise(r => setTimeout(r, 650)); const em = await engineMove(); if (em) last = em; busy = false; draw(); over(); return; }
    }
    sel = p && p.color === 'w' ? sq : null; draw();
  }
  $('#chessNew').addEventListener('click', () => { G.reset(); sel = last = null; busy = false; pending = null; if (sf) sf.postMessage('stop'); draw(); });
  window.__chess = { G, engineMove, ready: () => sfReady };
  draw();
})();

/* ── Frases com efeito "Arrival": camadas vindo em direção à tela (frases do Heitor em CFG.phrases) ── */
(function arrival() {
  const stage = $('#arrival'); if (!stage) return;
  const list = CFG.phrases || []; if (!list.length) { stage.closest('.me-phrases').hidden = true; return; }
  let i = 0;
  const show = () => {
    const el = document.createElement('div'); el.className = 'arr-line'; el.textContent = list[i % list.length]; i++;
    stage.appendChild(el);
    el.animate([{ transform: 'translateZ(-900px) scale(.15)', opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0)', offset: .45 }, { transform: 'translateZ(0) scale(1)', opacity: 1, filter: 'blur(0)', offset: .7 }, { transform: 'translateZ(520px) scale(2.4)', opacity: 0, filter: 'blur(10px)' }], { duration: 5200, easing: 'cubic-bezier(.3,.1,.3,1)' }).onfinish = () => el.remove();
  };
  show(); setInterval(show, 3400);
})();

/* grade da seção Eu conforme os cartões visíveis */
(() => { const g = $('.me-grid'); if (!g) return; const n = $$('.me-card', g).filter(c => !c.hidden).length; g.dataset.n = n; })();

/* ═════════ Livros: estante + livro que abre, com páginas virando e 5 trechos de cada um ═════════ */
(() => {
  const shelf = document.getElementById('bkShelf'); if (!shelf) return;
  const L = () => document.body.classList.contains('lang-en') ? 'en' : 'pt';
  const Q = (pt, en) => ({ pt, en });
  const B = [
    { t: { pt: 'Hábitos Atômicos', en: 'Atomic Habits' }, a: 'James Clear', y: '2018', k: { pt: 'Hábitos', en: 'Habits' }, c: ['#e0662f', '#a8401a'],
      p: { pt: 'Melhorar 1% por dia e deixar o sistema trabalhar: sistemas valem mais do que metas.', en: 'Get 1% better every day and let the system do the work: systems beat goals.' },
      q: [Q('Você não sobe ao nível das suas metas. Você cai ao nível dos seus sistemas.', 'You do not rise to the level of your goals. You fall to the level of your systems.'),
        Q('Cada ação que você toma é um voto no tipo de pessoa que você quer se tornar.', 'Every action you take is a vote for the type of person you wish to become.'),
        Q('Hábitos são os juros compostos do autoaperfeiçoamento.', 'Habits are the compound interest of self-improvement.'),
        Q('Metas servem para definir uma direção, mas sistemas são o melhor jeito de progredir.', 'Goals are good for setting a direction, but systems are best for making progress.'),
        Q('Seja o designer do seu mundo, e não apenas o consumidor dele.', 'Be the designer of your world and not merely the consumer of it.')] },
    { t: { pt: 'Psycho-Cybernetics', en: 'Psycho-Cybernetics' }, a: 'Maxwell Maltz', y: '1960', k: { pt: 'Mentalidade', en: 'Mindset' }, c: ['#2a4fa3', '#14295e'],
      p: { pt: 'A autoimagem define o teto do que você tenta. Treinar a cabeça como se treina o corpo.', en: 'Your self-image sets the ceiling of what you attempt. Train the mind the way you train the body.' },
      q: [Q('A autoimagem é a chave da personalidade e do comportamento humanos.', 'The self-image is the key to human personality and human behavior.'),
        Q('Agimos e sentimos não conforme as coisas são, mas conforme a imagem que nossa mente faz delas.', 'We act and feel, not according to what things are really like, but according to the image our mind holds of what they are like.'),
        Q('O sistema nervoso não distingue uma experiência real de uma imaginada com nitidez.', 'Our nervous system cannot tell the difference between an actual experience and one that is vividly imagined.'),
        Q('O cérebro e o sistema nervoso funcionam como um mecanismo que busca objetivos.', 'The brain and nervous system operate as a goal-striving mechanism.'),
        Q('Dentro de você já existe o poder de fazer coisas que nunca sonhou ser possíveis.', 'Within you right now is the power to do things you never dreamed possible.')] },
    { t: { pt: 'Multivariable Calculus', en: 'Multivariable Calculus' }, a: 'James Stewart', y: '', k: { pt: 'Matemática', en: 'Mathematics' }, c: ['#2f7a4c', '#174a2c'],
      p: { pt: 'Gradientes, integrais múltiplas e campos vetoriais: a matemática por trás de tudo que voa.', en: 'Gradients, multiple integrals and vector fields: the math behind everything that flies.' },
      q: [Q('O gradiente aponta na direção de maior crescimento de uma função.', 'The gradient points in the direction of steepest increase of a function.'),
        Q('Multiplicadores de Lagrange: no ótimo com restrição, ∇f = λ∇g.', 'Lagrange multipliers: at a constrained optimum, ∇f = λ∇g.'),
        Q('Teorema de Green: a circulação na borda de uma região é uma integral dupla dentro dela.', 'Green’s theorem: circulation around a region’s boundary equals a double integral inside it.'),
        Q('Teorema de Stokes: o rotacional na superfície encontra a circulação na borda.', 'Stokes’ theorem: the curl over a surface meets the circulation around its edge.'),
        Q('Teorema da divergência: o fluxo que sai de um volume é a divergência dentro dele.', 'Divergence theorem: the flux out of a volume is the divergence inside it.')], note: true },
    { t: { pt: 'Antifrágil', en: 'Antifragile' }, a: 'Nassim Nicholas Taleb', y: '2012', k: { pt: 'Risco e incerteza', en: 'Risk & uncertainty' }, c: ['#2b2420', '#120e0c'],
      p: { pt: 'Há coisas que ganham com o caos. Como construir projetos, e uma vida, que ficam mais fortes com o choque.', en: 'Some things gain from disorder. How to build projects, and a life, that get stronger from shocks.' },
      q: [Q('O vento apaga a vela e alimenta o fogo.', 'Wind extinguishes a candle and energizes fire.'),
        Q('O frágil quer tranquilidade, o antifrágil cresce com a desordem, e o robusto não se importa muito.', 'The fragile wants tranquility, the antifragile grows from disorder, and the robust doesn’t care too much.'),
        Q('Algumas coisas se beneficiam dos choques: prosperam e crescem quando expostas à volatilidade, ao acaso, à desordem e aos estressores.', 'Some things benefit from shocks; they thrive and grow when exposed to volatility, randomness, disorder, and stressors.'),
        Q('Tudo ganha ou perde com a volatilidade. Fragilidade é o que perde com a volatilidade e a incerteza.', 'Everything gains or loses from volatility. Fragility is what loses from volatility and uncertainty.'),
        Q('A antifragilidade vai além da resiliência: o resiliente resiste ao choque e fica igual; o antifrágil melhora.', 'Antifragility is beyond resilience or robustness. The resilient resists shocks and stays the same; the antifragile gets better.')] }
  ];
  let cur = 0, opened = false, flipped = 0, timer = 0;
  const $id = i => document.getElementById(i);
  const cover = (b, lg) => `<div class="bk-cover" style="--c1:${b.c[0]};--c2:${b.c[1]}"><span class="mono bk-cat">${b.k[lg]}</span><b>${b.t[lg]}</b><small>${b.a}</small></div>`;
  const ob = $id('ob'), pages = $id('obPages'), cov = $id('obCover');
  function build() {
    const lg = L(), b = B[cur], pt = lg === 'pt';
    ob.style.setProperty('--c1', b.c[0]); ob.style.setProperty('--c2', b.c[1]);
    cov.querySelector('.ob-front').innerHTML = cover(b, lg);
    cov.querySelector('.ob-inside').innerHTML = `<div class="ob-title"><span class="mono">${b.k[lg]}</span><b>${b.t[lg]}</b><i>${pt ? 'por ' : 'by '}${b.a}</i><em class="mono">${b.y || ''}</em></div>`;
    pages.innerHTML = b.q.map((q, i) => `<div class="ob-pg" data-i="${i}" style="--z:${(5 - i) * .6}px"><div class="ob-face ob-r"><span class="ob-qm">“</span><p>${q[lg]}</p><small class="mono">${b.note ? (pt ? 'ideia' : 'idea') : '—'} ${b.note ? '' : b.a}</small><u class="mono">${i + 1}/5</u></div><div class="ob-face ob-b"><b class="mono">0${i + 1}</b><span class="mono">${b.t[lg]}</span><i>${b.note ? (pt ? 'Ideias' : 'Ideas') : (pt ? 'Trechos' : 'Passages')}</i></div></div>`).join('') + `<div class="ob-end"><span class="mono">${pt ? 'fim dos 5 trechos' : 'end of the 5 passages'}</span><i>${pt ? 'próximo livro →' : 'next book →'}</i></div>`;
    $id('bkK').textContent = b.k[lg]; $id('bkT').textContent = b.t[lg]; $id('bkA').textContent = (pt ? 'por ' : 'by ') + b.a; $id('bkP').textContent = b.p[lg]; $id('bkY').textContent = b.y;
    shelf.innerHTML = B.map((x, i) => `<button class="bk-card${i === cur ? ' on' : ''}" type="button" data-i="${i}">${cover(x, lg)}<div class="bk-meta"><div><b>${x.t[lg]}</b><small>${x.a}</small></div><span class="mono bk-ok">● ${pt ? 'lido' : 'read'}</span></div></button>`).join('');
    apply();
  }
  function apply() {
    ob.classList.toggle('open', opened); cov.style.setProperty('--r', opened ? '-179deg' : '0deg');
    pages.querySelectorAll('.ob-pg').forEach((pg, i) => { const f = i < flipped; pg.style.setProperty('--a', f ? '-179deg' : '0deg'); pg.style.setProperty('--zz', (f ? i : (5 - i)) * .6 + 'px'); pg.classList.toggle('fl', f); });
    $id('obCount').textContent = (opened ? Math.min(5, flipped + 1) : 0) + ' / 5';
  }
  const sfx = n => { try { window.__hi && window.Sfx && window.Sfx.play(n, { vol: .35 }); } catch (e) {} };
  /* modo automático: abre o livro, mostra um trecho a cada 5 s e passa para o próximo livro; pausa fora da tela; clique manual assume o controle */
  let vis = false, auto = true;
  const later = (ms) => { clearTimeout(timer); timer = setTimeout(function tick() { if (!auto) return; if (!vis) { timer = setTimeout(tick, 800); return; } next(true); }, ms); };
  function next(a) {
    clearTimeout(timer); if (a === false) auto = false;
    if (!opened) { opened = true; sfx('swipe'); apply(); if (auto) later(5000); return; }
    if (flipped < 4) { flipped++; sfx('swipe'); apply(); if (auto) later(5000); return; }
    if (flipped === 4) { flipped = 5; sfx('swipe'); apply(); if (auto) later(2200); return; }
    select((cur + 1) % B.length);
  }
  function prev() { clearTimeout(timer); if (flipped > 0) { flipped--; sfx('swipe'); } else if (opened) { opened = false; sfx('swipe'); } apply(); }
  function select(i) { clearTimeout(timer); opened = false; flipped = 0; cur = i; build(); if (auto) later(900); }
  shelf.addEventListener('click', e => { const c = e.target.closest('.bk-card'); if (c) { auto = true; select(+c.dataset.i); } });
  $id('obNext').addEventListener('click', () => next(false)); $id('obPrev').addEventListener('click', prev);
  ob.addEventListener('click', () => next(false));
  let lastLg = L(); new MutationObserver(() => { if (L() !== lastLg) { lastLg = L(); build(); } }).observe(document.body, { attributes: true, attributeFilter: ['class'], attributeOldValue: false });
  let first = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && first) { first = false; later(700); } }, { threshold: .35 }).observe($id('bkFeat'));
  build();
})();

/* ═════════ Contato: iPhone em 3D (espessura em camadas, gira com o mouse e flutua) ═════════ */
(() => {
  const ph = document.querySelector('#contact .iphone'); if (!ph) return;
  const wrap = document.createElement('div'); wrap.className = 'ip3d'; ph.parentNode.insertBefore(wrap, ph); wrap.appendChild(ph);
  for (let i = 1; i <= 14; i++) { const s = document.createElement('i'); s.className = 'ip-slice'; s.style.transform = `translateZ(${-i}px)`; if (i === 14) s.classList.add('back'); ph.appendChild(s); }
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx = -22, ty = 8, rx = 8, ry = -22, t0 = performance.now(), on = false;
  const sec = document.getElementById('contact');
  sec.addEventListener('pointermove', e => { const r = wrap.getBoundingClientRect(); ty = Math.max(-35, Math.min(35, (e.clientX - (r.left + r.width / 2)) / 12)); tx = Math.max(-20, Math.min(20, -(e.clientY - (r.top + r.height / 2)) / 18)); });
  sec.addEventListener('pointerleave', () => { tx = 8; ty = -22; });
  new IntersectionObserver(es => { on = es[0].isIntersecting; if (on) loop(); }).observe(wrap);
  function loop() {
    if (!on) return;
    const t = (performance.now() - t0) / 1000;
    rx += (tx - rx) * .08; ry += (ty - ry) * .08;
    const fl = RM ? 0 : Math.sin(t * 1.3) * 6;
    ph.style.transform = `translateY(${fl}px) rotateX(${rx + (RM ? 0 : Math.sin(t * .9) * 2)}deg) rotateY(${ry + (RM ? 0 : Math.sin(t * .7) * 4)}deg)`;
    requestAnimationFrame(loop);
  }
})();
