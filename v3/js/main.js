/* Site do Heitor Imídio. Textos em inglês no HTML; a versão em português está em data-pt. */
import { Chamber, reduced } from './chamber.js';
import { BOOKS } from './books-data.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
document.documentElement.classList.add('js');

/* ───── idioma ───── */
const wanted = new URLSearchParams(location.search).get('l') || store.get('lang') || (/^pt/i.test(navigator.language) ? 'pt' : 'en');
let lang = 'en';
const L = (en, pt) => lang === 'pt' ? pt : en;
const onLang = [];
$$('[data-pt]').forEach(e => { e._en = e.innerHTML; });
function setLang(l) {
  lang = l; document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  $$('[data-pt]').forEach(e => { e.innerHTML = l === 'pt' ? e.dataset.pt : e._en; });
  $$('[data-pta]').forEach(e => { const k = e.tagName === 'IMG' ? 'alt' : 'aria-label'; e._ea ??= e.getAttribute(k); e.setAttribute(k, l === 'pt' ? e.dataset.pta : e._ea); });
  $('#lang').textContent = l === 'pt' ? 'EN' : 'PT'; $('#lang').setAttribute('aria-label', l === 'pt' ? 'View in English' : 'Ver em português');
  $$('a[href="resume.html"],a[href="curriculo.html"]').forEach(x => x.setAttribute('href', l === 'pt' ? 'curriculo.html' : 'resume.html'));
  $$('[data-split]').forEach(split); $$('[data-reveal]').forEach(words);
  onLang.forEach(f => f());
}
$('#lang').addEventListener('click', () => { const l = lang === 'pt' ? 'en' : 'pt'; store.set('lang', l); try { const u = new URL(location); if (u.searchParams.has('l')) { u.searchParams.set('l', l); history.replaceState(null, '', u); } } catch {} setLang(l); onScroll(); });
function split(h) { h.innerHTML = h.textContent.split(' ').map((w, i) => `<span class="wd" style="--i:${i}">${w}</span>`).join(' '); }
function words(p) { p.innerHTML = p.textContent.split(' ').map(w => `<span class="rw">${w}</span>`).join(' '); }

/* ───── menu ───── */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
function toggleMenu(o) { menu.classList.toggle('open', o); nav.classList.toggle('menu', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; $('#top').inert = o; if (o) setTimeout(() => $('a', menu).focus(), 60); }
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); burger.focus(); } });
addEventListener('resize', () => { if (innerWidth > 1020 && menu.classList.contains('open')) toggleMenu(false); });

/* ───── nome: a largura das letras responde ao cursor e a linha sempre fecha na mesma medida ───── */
const name = $('#name'), W = $$('.w', name); let letters = [], nameF = [];
W.forEach(w => { w.innerHTML = [...w.textContent].map(c => `<b>${c}</b>`).join(''); });
letters = $$('b', name); nameF = letters.map(() => 1);
const narrow = () => innerWidth <= 700;
function fitName() {
  letters.forEach(l => { l.style.fontStretch = '100%'; });
  const full = name.clientWidth; name.style.fontSize = '100px'; W.forEach(w => { w.style.fontSize = ''; });
  if (narrow()) W.forEach(w => { w.style.fontSize = 100 * full / w.offsetWidth * .97 + 'px'; });
  else { const tot = W.reduce((a, w) => a + w.offsetWidth, 0) + 22; name.style.fontSize = Math.min(100 * full / tot * .985, innerHeight * .34) + 'px'; }
}
let mx = -1e4, my = -1e4, lastMove = -9;
function pressName(t) {
  const idle = t - lastMove > 2.5; if (t - lastMove > 14 && t > 14) return; /* parado há muito tempo: descansa */
  const groups = narrow() ? W.map(w => $$('b', w)) : [letters];
  for (const g of groups) {
    const want = g.map((l, i) => {
      if (idle) return 1 + .45 * Math.max(0, Math.sin(t * .9 - i * .55));
      const r = l.getBoundingClientRect(); return 1 + .8 * Math.exp(-(((r.left + r.width / 2 - mx) / (r.height * .75)) ** 2)) * Math.exp(-(((r.top + r.height / 2 - my) / (r.height * 1.6)) ** 2));
    });
    const avg = want.reduce((a, b) => a + b, 0) / want.length;
    g.forEach((l, i) => { const k = letters.indexOf(l); nameF[k] += (want[i] / avg - nameF[k]) * .12; l.style.fontStretch = clamp(nameF[k] * 100, 52, 150).toFixed(1) + '%'; });
  }
}

/* ───── câmaras do começo e do fim ───── */
const hero = $('#hero'), hc = new Chamber($('#heroChamber'), { rate: 2.4, size: 1.2 }), ec = new Chamber($('#endChamber'), { rate: 1.2, size: 1.1 });
for (const [sec, c] of [[hero, hc], [$('#contact'), ec]]) sec.addEventListener('pointermove', e => {
  const r = c.cv.getBoundingClientRect(); c.point(e.clientX - r.left, e.clientY - r.top); mx = e.clientX; my = e.clientY; lastMove = performance.now() / 1000;
});
const say = $('#say'), me = $('#me'), cern = $('#cern'), cernSay = $('#cernSay'), hint = $('#hint');
function heroScroll() {
  const span = hero.offsetHeight - innerHeight; if (reduced || span < 10) return;
  const p = clamp(scrollY / span), q = clamp(p / .75), e = q * q * (3 - 2 * q);
  name.style.transform = `translateY(${-e * 60}px)`; me.style.transform = `translate(${-e * 24}%,${e * 12}%)`;
  const o = clamp(1 - p * 3.4); say.style.opacity = hint.style.opacity = o; say.style.visibility = hint.style.visibility = o ? 'visible' : 'hidden';
  cern.style.setProperty('--r', (e * 125).toFixed(2) + '%'); cern.style.setProperty('--s', (1.5 - p * .45).toFixed(3));
  const c = clamp((p - .6) / .2); cernSay.style.opacity = c; cernSay.style.visibility = c ? 'visible' : 'hidden'; cernSay.style.transform = `translateY(${(1 - c) * 40}px)`;
}

/* ───── o rastro vermelho que atravessa a página ───── */
const NS = 'http://www.w3.org/2000/svg', tracks = $$('[data-track]').map(sec => {
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'track'); svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(NS, 'path'), dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', 8); svg.append(path, dot); sec.prepend(svg);
  return { sec, path, dot, len: 0, w: 0, h: 0 };
});
const slim = () => innerWidth <= 1020; /* mesmas larguras em que as seções viram uma coluna */
/* um rastro por quadro, só quando a seção está perto: medir o caminho custa caro */
function buildTrack(t) {
  {
    const w = t.sec.clientWidth, h = t.sec.clientHeight; t.dirty = false; if (w === t.w && h === t.h) return false; t.w = w; t.h = h;
    const pts = [];
    (slim() ? t.sec.dataset.trackM : t.sec.dataset.track).split(';').forEach(s => {
      const [x, y, r] = s.replace('@', '').split(','), X = x / 100 * w, Y = y[0] === 't' ? +y.slice(1) : y[0] === 'b' ? h - y.slice(1) : y / 100 * h; /* t60 = 60 px do topo, b60 = 60 px do fim */
      if (s[0] !== '@') return pts.push([X, Y]);
      for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4, k = r * (1 - i / 40 * .6), p = [X - +r + Math.cos(a) * k, Y + Math.sin(a) * k + i * .6]; if (i % 40 === 0) p.down = true; /* entra e sai do laço na vertical, sem quina */ pts.push(p); }
    });
    let d = `M${pts[0]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)], m = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const v = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l * m / 3, (q[1] - p[1]) / l * m / 3]; }, t1 = b.down ? [0, m / 3] : v(a, c), t2 = c.down ? [0, m / 3] : v(b, e);
      d += `C${(b[0] + t1[0]).toFixed(1)},${(b[1] + t1[1]).toFixed(1)} ${(c[0] - t2[0]).toFixed(1)},${(c[1] - t2[1]).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`;
    }
    t.path.setAttribute('d', d); t.len = t.path.getTotalLength(); t.path.style.strokeDasharray = t.len; t.s = -1;
    /* tabela altura → comprimento, para a ponta acompanhar a rolagem */
    t.tab = []; let my_ = 0; for (let i = 0; i <= 80; i++) { const y = t.path.getPointAtLength(t.len * i / 80).y; my_ = Math.max(my_, y); t.tab.push(my_); }
  }
  return true;
}
function drawTracks() {
  let built = false;
  for (const t of tracks) {
    const r = t.sec.getBoundingClientRect(); if (r.top > innerHeight * 1.6 || r.bottom < -innerHeight * .6) continue;
    if (t.dirty && !built) built = buildTrack(t);
    if (!t.len) continue;
    const y = innerHeight * .72 - r.top; let s;
    if (reduced || y >= t.h) s = t.len; else if (y <= 0) s = 0; else { const i = t.tab.findIndex(v => v >= y); const a = t.tab[i - 1] ?? 0, k = i > 0 ? i - 1 + (y - a) / (t.tab[i] - a || 1) : i < 0 ? 80 : 0; s = t.len * k / 80; }
    if (t.s < 0) t.s = s; t.s += (s - t.s) * .14; if (Math.abs(s - t.s) < .5) t.s = s; if (t.s === t.d) continue; t.d = t.s;
    t.path.style.strokeDashoffset = t.len - t.s; const live = t.s > 1 && t.s < t.len - 1; t.dot.style.display = live ? '' : 'none';
    if (live) { const p = t.path.getPointAtLength(t.s); t.dot.setAttribute('cx', p.x); t.dot.setAttribute('cy', p.y); }
  }
}
const sizes = new ResizeObserver(es => es.forEach(e => { tracks.find(t => t.sec === e.target).dirty = true; })); tracks.forEach(t => sizes.observe(t.sec));

/* ───── rolagem ───── */
const secs = $$('main>section'), links = $$('#menu a');
function onScroll() {
  heroScroll();
  const y = innerHeight * .4; let cur = ''; for (const s of secs) if (s.getBoundingClientRect().top <= y) cur = s.id;
  links.forEach(a => a.hash === '#' + cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  nav.classList.toggle('solid', scrollY > hero.offsetHeight - 70);
  $$('[data-reveal]').forEach(p => { const r = p.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) { if (r.bottom < 0) $$('.rw', p).forEach(w => w.classList.add('on')); return; } const k = clamp((innerHeight * .95 - r.top) / (innerHeight * .3)), ws = $$('.rw', p); ws.forEach((w, i) => w.classList.toggle('on', i / ws.length < k)); });
}
addEventListener('scroll', onScroll, { passive: true });
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .25 });
$$('.h').forEach(h => seen.observe(h));

/* ───── camadas de dados (linhas fictícias) ───── */
const rowsEl = $('#rows'); let layer = 0, scr = 0;
const cell = (l, v, c = '') => `<div data-l="${l}"${c ? ` class="${c}"` : ''}>${v}</div>`;
function drawRows(anim) {
  const H = [L('Procedure', 'Procedimento'), L('Code', 'Código'), L('Billed', 'Cobrado'), L('Approved', 'Aprovado'), L('Denied', 'Negado')];
  const table = rs => `<div class="row hd">${H.map(h => `<div>${h}</div>`).join('')}</div>` + rs.map(r => `<div class="row ${r[5] || ''}">${r.slice(0, 5).map((c, i) => Array.isArray(c) ? cell(H[i], c[0], 'bad') : cell(H[i], c)).join('')}</div>`).join('');
  if (layer === 0) rowsEl.innerHTML = table([[['consulta consult.'], ['1010101-2 '], ['R$ 180,00'], '150', ['null']], [['HEMOGR. C/ PLAQ'], '40304361', ['32,5'], ['-'], ['null']], [['consulta consult.'], ['1010101-2 '], ['R$ 180,00'], '150', ['null'], 'dup']]);
  if (layer === 1) rowsEl.innerHTML = table([['Consulta em consultório', '10101012', '180.00', '150.00', '30.00'], ['Hemograma com plaquetas', '40304361', '32.50', '0.00', '32.50']]) + `<p class="note">${L('Duplicate removed, codes matched to the TUSS table, amounts as numbers, denied amount calculated.', 'Duplicata removida, códigos conferidos com a tabela TUSS, valores como números, glosa calculada.')}</p>`;
  if (layer === 2) rowsEl.innerHTML = `<div class="gold"><p><b>${L('212.50', '212,50')}</b>${L('billed', 'cobrado')}</p><p><b>${L('150.00', '150,00')}</b>${L('approved', 'aprovado')}</p><p><b>${L('29.4%', '29,4%')}</b>${L('denied', 'negado')}</p><div class="bar"><i style="width:29.4%"></i></div></div><p class="note">${L('Same rows, now answering a question: how much of what was billed gets denied, and in which procedure? Here, all of the blood count and a sixth of the consultation.', 'As mesmas linhas, agora respondendo a uma pergunta: quanto do que foi cobrado é negado, e em qual procedimento? Aqui, todo o hemograma e um sexto da consulta.')}</p>`;
  $$('#medal [role=tab]').forEach(b => b.setAttribute('aria-selected', +b.dataset.s === layer));
  if (anim && !reduced) { /* texto se decifra */
    const cs = $$('.row:not(.hd) div,.gold b', rowsEl).map(e => [e, e.textContent]), id = ++scr, t0 = performance.now(), A = '0123456789abcdefx#';
    (function f(n) { if (id !== scr) return; const k = (n - t0) / 550; cs.forEach(([e, s]) => { e.textContent = [...s].map((c, i) => c === ' ' || i / s.length < k ? c : A[Math.random() * A.length | 0]).join(''); }); if (k < 1) requestAnimationFrame(f); else cs.forEach(([e, s]) => { e.textContent = s; }); })(t0);
  }
}
$('#medal').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { layer = +b.dataset.s; drawRows(true); } });
$('.steps').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { layer = (layer + d + 3) % 3; drawRows(true); $(`[data-s="${layer}"]`).focus(); } });
onLang.push(() => drawRows());

/* ───── fábrica: 23 agentes em paralelo (encenação) ───── */
const lanesEl = $('#lanes'), N = 23, stagesOf = () => L(['queued', 'planning', 'building', 'reviewing', 'live'], ['na fila', 'planejando', 'construindo', 'revisando', 'no ar']);
lanesEl.innerHTML = '<div class="lane"><span></span></div>'.repeat(N); const lanes = $$('.lane', lanesEl).map(el => ({ el, s: 0 }));
const paintLane = l => { l.el.style.setProperty('--p', l.s / 4); l.el.classList.toggle('f', l.s > 1); l.el.classList.toggle('ok', l.s === 4); l.el.firstChild.textContent = stagesOf()[l.s]; };
let facT = [];
function runFactory() {
  facT.forEach(clearTimeout); facT = []; lanes.forEach(l => { l.s = reduced ? 4 : 0; paintLane(l); });
  if (!reduced) lanes.forEach(l => { let t = 150 + Math.random() * 900; for (let s = 1; s <= 4; s++) { facT.push(setTimeout(() => { l.s = s; paintLane(l); }, t)); t += 600 + Math.random() * 1500; } });
}
$('#runFac').addEventListener('click', runFactory); onLang.push(() => lanes.forEach(paintLane));
const facIO = new IntersectionObserver(e => { if (e[0].isIntersecting) { runFactory(); facIO.disconnect(); } }, { threshold: .4 }); facIO.observe(lanesEl);

/* ───── faixas horizontais: sites e fotos ───── */
const live = 'https://imidioheitor-sites.github.io/Sites/', base = location.hostname.endsWith('github.io') || location.hostname === 'localhost' ? '' : live;
const SITES = [['sagrado-boulangerie', 'Sagrado Boulangerie'], ['bluemoon-buffet', 'Blue Moon Buffet'], ['tapioca-da-ilha', 'Tapioca da Ilha'], ['jmr-classicos', 'JM&amp;R Clássicos'], ['goodbox', 'Goodbox'], ['arbo-sempre-verde', 'Arbo Sempre Verde'], ['santa-fermata', 'Santa Fermata'], ['volt-glass', 'VOLT/RX'], ['alfaiataria-assis', 'Alfaiataria Assis'], ['angela-spa', 'Angela Spa'], ['modelo-confeitaria', 'Ateliê da Bia'], ['casa-mikka', 'Casa Mikka'], ['ambra', 'Âmbra']];
$('#sites').innerHTML = SITES.map(([s, n]) => `<a class="site" href="${base}${s}/" target="_blank" rel="noopener"><span><img src="v3/img/site-${s}.webp" width="720" height="450" loading="lazy" alt=""></span>${n}</a>`).join('');
const PHOTOS = [
  ['embraer-ita', 960, 1280, 'By an Embraer fuselage, on a visit to ITA', 'Ao lado de uma fuselagem da Embraer, em visita ao ITA'],
  ['cern-4', 768, 1024, 'CERN’s data center', 'O centro de dados do CERN'],
  ['chess-1', 960, 1280, 'Chess, in a larger size', 'Xadrez, em tamanho maior'],
  ['zurique-rio', 1100, 1467, 'Zurich, by the river', 'Zurique, à beira do rio'],
  ['harvard-1', 1400, 933, 'With the delegation at Harvard', 'Com a delegação em Harvard'],
  ['chess-2', 960, 1280, 'At a chess tournament', 'Em um torneio de xadrez'],
  ['estudar-1', 1400, 1050, 'With people from the Fundação Estudar network', 'Com gente da rede da Fundação Estudar'],
  ['orion', 960, 1280, 'Goiânia, where I grew up', 'Goiânia, onde cresci'],
  ['aero-museu', 640, 640, 'At an open-air aviation museum', 'Em um museu de aviação ao ar livre'],
  ['nd-1', 1050, 1400, 'The envelope from Notre Dame', 'O envelope da Notre Dame'],
  ['zurique-museu', 844, 1500, 'Swiss National Museum, Zurich', 'Museu Nacional Suíço, Zurique']];
onLang.push(() => { $('#photos').innerHTML = PHOTOS.map(([f, w, h, en, pt], i) => `<figure><button type="button" class="ph" data-i="${i}"><img src="img/${f}.jpg" width="${w}" height="${h}" loading="lazy" alt="${L(en, pt)}"></button><figcaption>${L(en, pt)}</figcaption></figure>`).join(''); });
/* foto ampliada */
const lb = $('#lb'); let li = 0;
function showPhoto(i) { li = (i + PHOTOS.length) % PHOTOS.length; const [f, w, h, en, pt] = PHOTOS[li], im = $('img', lb); im.width = w; im.height = h; im.src = `img/${f}.jpg`; im.alt = $('p', lb).textContent = L(en, pt); if (!lb.open) lb.showModal(); }
$('#photos').addEventListener('click', e => { const b = e.target.closest('.ph'); if (b) showPhoto(+b.dataset.i); });
lb.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (g && +g.dataset.g) showPhoto(li + +g.dataset.g); else if (g || e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) showPhoto(li + d); });
$$('[data-for]').forEach(b => b.addEventListener('click', () => { const s = $('#' + b.dataset.for); s.scrollBy({ left: b.dataset.d * s.clientWidth * .7, behavior: reduced ? 'auto' : 'smooth' }); }));

/* ───── câmara jogável ───── */
const sim = new Chamber($('#sim'), { rate: 1.1, size: 1.25, life: 6.5 }), verdict = $('#verdict'); let caught = 0, msg = null;
const tell = (en, pt) => { msg = [en, pt]; verdict.textContent = L(en, pt); }; onLang.push(() => { if (msg) verdict.textContent = L(...msg); });
$('#sim').addEventListener('pointerdown', e => {
  const r = sim.cv.getBoundingClientRect(), k = sim.pick(e.clientX - r.left, e.clientY - r.top, e.pointerType === 'touch' ? 36 : 24);
  if (!k) return tell('Nothing there. Click right on a white track.', 'Nada aí. Clique bem em cima de um rastro branco.');
  k.hit = true; k.age = Math.min(k.age, k.life * .3);
  if (k.kind === 'alpha') return tell('Alpha particle: short and thick. It is heavy and slow, so it stops quickly.', 'Partícula alfa: curta e grossa. É pesada e lenta, então para logo.');
  if (k.kind === 'electron') return tell('Electron: thin and curly. It is light, so everything knocks it around.', 'Elétron: fino e enrolado. É leve, então qualquer coisa o desvia.');
  caught = caught % 9 + 1; /* depois de nove, a contagem recomeça */ $('#caught').textContent = caught;
  if (caught === 9) tell('Nine muons. That is as many cosmic rays as our team detected. Keep going to start over.', 'Nove múons. É o mesmo número de raios cósmicos que o nosso time detectou. Continue para recomeçar.');
  else tell('Muon! Long and straight: it came from space and barely noticed the chamber.', 'Múon! Longo e reto: veio do espaço e quase não notou a câmara.');
});
function knobs() {
  sim.o.temp = +$('#sT').value; sim.o.field = $('#sB').value / 100; sim.o.uv = $('#sU').checked;
  $('#oT').textContent = $('#sT').value.replace('-', '−') + ' °C'; $('#oB').textContent = $('#sB').value + '%';
  if (!sim.o.uv) tell('Without light, the droplets are still there. You just can’t see them.', 'Sem luz, as gotículas continuam lá. Só não dá para ver.');
  else if (sim.sat === 0) tell('Too warm: the alcohol vapor doesn’t condense, so no tracks form.', 'Quente demais: o vapor de álcool não condensa, então não há rastro.');
  else tell('', '');
}
['#sT', '#sB', '#sU'].forEach(s => $(s).addEventListener('input', knobs)); knobs();
$('#send').addEventListener('click', () => { const k = sim.emit(); if (reduced && k) { k.head = k.p.length; sim.draw(); } });

/* ───── 2.000 inscrições, 1.500 brinquedos ───── */
const tc = $('#toys'), tg = tc.getContext('2d'); let tw = 0, th = 0, tk = 0, tp = null, tv = false;
function toys() {
  const cols = Math.ceil(Math.sqrt(2000 * tw / th)), s = tw / cols; tg.clearRect(0, 0, tw, th);
  for (let i = 0; i < 2000; i++) {
    let x = (i % cols) * s, y = (i / cols | 0) * s, z = s * .68; const on = i < 1500 * tk;
    if (tp) { const dx = x - tp[0], dy = y - tp[1], d = Math.hypot(dx, dy); if (d < 90) { const f = (1 - d / 90) ** 2 * 26; x += dx / (d || 1) * f; y += dy / (d || 1) * f; } }
    if (on) { tg.fillStyle = '#080c3a'; tg.fillRect(x, y, z, z); } else { tg.strokeStyle = '#080c3a88'; tg.lineWidth = 1; tg.strokeRect(x + .5, y + .5, z - 1, z - 1); }
  }
}
new ResizeObserver(() => { const d = Math.min(devicePixelRatio || 1, 2); tw = tc.clientWidth; th = tc.clientHeight; tc.width = tw * d; tc.height = th * d; tg.setTransform(d, 0, 0, d, 0, 0); if (tw) toys(); }).observe(tc);
const cnt = $('[data-count]'), fmt = n => Math.round(n).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US');
const toyIO = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; toyIO.disconnect(); if (reduced) { tk = 1; toys(); return; } const t0 = performance.now(); (function f(n) { const k = clamp((n - t0) / 2200); tk = 1 - (1 - k) ** 3; toys(); cnt.textContent = fmt(1500 * tk); if (k < 1) requestAnimationFrame(f); })(t0); }, { threshold: .4 }); toyIO.observe(tc);
onLang.push(() => { cnt.textContent = fmt(1500); });
if (!reduced) { tc.addEventListener('pointermove', e => { const r = tc.getBoundingClientRect(); tp = [e.clientX - r.left, e.clientY - r.top]; toys(); }); tc.addEventListener('pointerleave', () => { tp = null; toys(); }); }

/* ───── livros ───── */
let bi = 0, bp = 0; const HB = [300, 268, 330, 286], CB = ['#ff4a2a', '#1a2bd6', '#0f7a4d', '#0a0f45'];
function drawShelf() { $('#shelf').innerHTML = BOOKS.map((b, i) => `<button type="button" role="tab" aria-selected="${i === bi}" tabindex="${i === bi ? 0 : -1}" data-i="${i}" style="--h:${HB[i]}px;--c1:${CB[i]};--c2:${i ? '#fff' : '#080c3a'}"><span>${b.t[lang]}</span></button>`).join(''); }
function drawBook(dir) {
  const b = BOOKS[bi]; $('#book').style.setProperty('--c1', CB[bi]); $('#book').style.setProperty('--c2', bi ? '#fff' : '#080c3a');
  $('#book').innerHTML = `<div class="pg l"><b>${b.t[lang]}</b><span>${b.a}</span></div><div class="pg r"><p>${b.q[bp][lang]}</p></div>` + (dir && !reduced ? `<i class="flip${dir < 0 ? ' back' : ''}"></i>` : '');
  $('#bCount').textContent = `${bp + 1} / ${b.q.length}`; $('#bkWhy').textContent = b.p[lang];
}
const turn = d => { const n = BOOKS[bi].q.length; bp += d; if (bp >= n) { bi = (bi + 1) % BOOKS.length; bp = 0; } if (bp < 0) { bi = (bi + BOOKS.length - 1) % BOOKS.length; bp = BOOKS[bi].q.length - 1; } drawShelf(); drawBook(d); };
$('#bNext').addEventListener('click', () => turn(1)); $('#bPrev').addEventListener('click', () => turn(-1));
$('#shelf').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { bi = +b.dataset.i; bp = 0; drawShelf(); drawBook(1); $(`#shelf [data-i="${bi}"]`).focus(); } });
$('#shelf').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); bi = (bi + d + BOOKS.length) % BOOKS.length; bp = 0; drawShelf(); drawBook(d); $(`#shelf [data-i="${bi}"]`).focus(); } });
onLang.push(() => { drawShelf(); drawBook(); });

/* ───── contato ───── */
const mail = $('#mail'); mail.innerHTML = [...mail.textContent].map(c => `<b>${c}</b>`).join(''); mail.setAttribute('aria-label', 'himidio@nd.edu'); const mb = $$('b', mail);
if (!reduced) { mail.addEventListener('pointermove', e => mb.forEach(b => { const r = b.getBoundingClientRect(); b.style.fontStretch = 80 + 34 * Math.exp(-(((r.left + r.width / 2 - e.clientX) / 90) ** 2)) + '%'; })); mail.addEventListener('pointerleave', () => mb.forEach(b => { b.style.fontStretch = ''; })); }
let topic = $('#topics button');
function setMail() { $('#write').href = `mailto:himidio@nd.edu?subject=${encodeURIComponent(topic.textContent + L(' (from your website)', ' (pelo seu site)'))}`; }
$('#topics').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; topic = b; $$('#topics button').forEach(x => x.setAttribute('aria-pressed', x === b)); setMail(); }); onLang.push(setMail);
$('#copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('himidio@nd.edu'); b.textContent = L('Copied', 'Copiado'); } catch { getSelection().selectAllChildren(mail); b.textContent = L('Selected, press Ctrl+C', 'Selecionado, aperte Ctrl+C'); } setTimeout(() => { b.textContent = L('Copy address', 'Copiar endereço'); }, 2200); });

/* ───── detalhes: botões magnéticos, fotos que inclinam, faíscas no clique ───── */
if (!reduced && matchMedia('(hover:hover)').matches) {
  $$('.btn').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .16}px ${(e.clientY - r.top - r.height / 2) * .24}px`; }); b.addEventListener('pointerleave', () => { b.style.translate = ''; }); });
  $$('[data-tilt]').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `rotateY(${((e.clientX - r.left) / r.width - .5) * 14}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 14}deg) scale(1.03)`; }); b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });
  addEventListener('click', e => { if (!e.clientX || !e.target.closest('a,button')) return; for (let i = 0; i < 8; i++) { const s = document.createElement('i'); s.className = 'spark'; s.style.cssText = `left:${e.clientX}px;top:${e.clientY - 7}px`; document.body.append(s); const a = i * 45; s.animate([{ transform: `rotate(${a}deg) translateY(-10px)` }, { transform: `rotate(${a}deg) translateY(-34px) scaleY(0)` }], { duration: 420, easing: 'ease-out' }).onfinish = () => s.remove(); } });
}

/* ───── 3D só quando chega perto ───── */
const lazy = (sel, f) => { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); f().catch(err => { console.warn(sel, err); $(sel).closest('.dome,.chess').hidden = true; /* sem WebGL, some em vez de ficar vazio */ }); } }, { rootMargin: '700px' }); io.observe($(sel)); };
$('#chessType').addEventListener('submit', e => e.preventDefault());
lazy('#dome', async () => (await import('./dome.js')).dome($('#dome')));
lazy('#chessBoard', async () => { const c = (await import('./chess.js')).chess({ host: $('#chessBoard'), status: $('#chessStatus'), again: $('#chessNew'), form: $('#chessType'), L }); onLang.push(c.say); });

/* ───── partida ───── */
setLang(wanted === 'pt' ? 'pt' : 'en'); if (new URLSearchParams(location.search).has('l')) store.set('lang', lang); /* o currículo volta para o mesmo idioma */
document.fonts.load('800 100px Anybody').then(() => { fitName(); onScroll(); });
fitName(); onScroll();
/* no celular, o retrato ocupa o espaço que sobra entre o nome e o texto */
function fitMe() { hero.style.setProperty('--sayh', say.offsetHeight + 4 + 'px'); hero.style.setProperty('--meh', Math.max(130, $('.pin').clientHeight - say.offsetHeight - 24 - name.offsetTop - name.offsetHeight + 34) + 'px'); }
const sayRO = new ResizeObserver(fitMe); sayRO.observe(say); sayRO.observe(name);
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; fitName(); } fitMe(); onScroll(); });
(function tick(t) { drawTracks(); if (!reduced && scrollY < innerHeight * 1.5) pressName(t / 1000); requestAnimationFrame(tick); })(0);
