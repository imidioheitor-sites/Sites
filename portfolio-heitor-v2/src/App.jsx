import { useEffect, useMemo, useRef, useState, createContext, useContext } from 'react';
import Lenis from 'lenis';
import GlassSurface from './reactbits/GlassSurface.jsx';
import SplitText from './reactbits/SplitText.jsx';
import DecryptedText from './reactbits/DecryptedText.jsx';
import ScrollVelocity from './reactbits/ScrollVelocity.jsx';
import Magnet from './reactbits/Magnet.jsx';
import CountUp from './reactbits/CountUp.jsx';
import GlareHover from './reactbits/GlareHover.jsx';
import ScrollReveal from './reactbits/ScrollReveal.jsx';
import ClickSpark from './reactbits/ClickSpark.jsx';
import ShinyText from './reactbits/ShinyText.jsx';
import SITE from './data.js';

const BASE = import.meta.env.BASE_URL;
const IMG = n => `${BASE}img/${n}`;
const EMAIL = 'himidio@nd.edu';
const L = createContext('pt');
const useL = () => useContext(L);
const tr = (o, l) => (o && typeof o === 'object' && !Array.isArray(o) ? o[l] : o);
const html = s => ({ __html: s });

const TABS = [
  { id: 'inicio', pt: 'Início', en: 'Home' },
  { id: 'conquistas', pt: 'Conquistas', en: 'Achievements' },
  { id: 'projetos', pt: 'Projetos', en: 'Projects' },
  { id: 'lab', pt: 'Laboratório', en: 'Lab' },
  { id: 'eu', pt: 'Eu', en: 'About me' },
  { id: 'contato', pt: 'Contato', en: 'Contact' },
];

/* cenas do hero rolável: foto real + frase. A rolagem troca de cena. */
const SCENES = [
  { bg: '', cut: true, pos: '50% 40%', pt: ['Engenharia,', 'física e IA.'], en: ['Engineering,', 'physics & AI.'], k: { pt: 'Goiânia → Notre Dame · Class of 2030', en: 'Goiânia → Notre Dame · Class of 2030' } },
  { bg: 'cern-2.jpg', pos: '50% 30%', pt: ['9 raios cósmicos', 'no CERN.'], en: ['9 cosmic rays', 'at CERN.'], k: { pt: 'Capitão · primeiro time brasileiro convidado ao BL4S', en: 'Captain · first Brazilian team invited to BL4S' } },
  { bg: 'iypt-1.jpg', pos: '50% 35%', pt: ['Prata na Copa', 'do Mundo de Física.'], en: ['Silver at the', 'Physics World Cup.'], k: { pt: 'IYPT · capitão do Brasil · top 0,6% do mundo', en: 'IYPT · captain of Brazil · top 0.6% worldwide' } },
  { bg: 'harvard-4.jpg', pos: '50% 40%', pt: ['Debate em Harvard,', 'Panamá e ONU.'], en: ['Debate at Harvard,', 'Panama & the UN.'], k: { pt: 'Best Delegate no HACIA · Team Brazil em Harvard', en: 'Best Delegate at HACIA · Team Brazil at Harvard' } },
  { bg: 'projetei-5.jpg', pos: '50% 50%', pt: ['110 pessoas,', '1.500 brinquedos.'], en: ['110 people,', '1,500 toys.'], k: { pt: 'Projetei · impressão 3D para crianças em Goiás', en: 'Projetei · 3D printing for kids in Goiás' } },
];

const PAIRS = [
  { n: 'Petróleo', s: '#0A1A19', h: '#05AEA8' },
  { n: 'Teal × Laranja', s: '#057C73', h: '#F66802' },
  { n: 'Cobre', s: '#1E1E21', h: '#D1A584' },
  { n: 'Íris', s: '#060A15', h: '#7B64EA' },
];
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
function DuoFilter({ pair, bal }) {
  const s = hex(pair.s), h = hex(pair.h);
  const t = k => [s[k], s[k] + (h[k] - s[k]) * bal, h[k]].map(v => v.toFixed(3)).join(' ');
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="dg-duo" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={t(0)} /><feFuncG type="table" tableValues={t(1)} /><feFuncB type="table" tableValues={t(2)} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

/* ---------- HERO rolável (aba Início) ---------- */
function Hero({ pair, bal, goto }) {
  const l = useL();
  const wrap = useRef(null);
  const stage = useRef(null);
  const [p, setP] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0, on: false });
  const idx = Math.min(SCENES.length - 1, Math.floor(p * SCENES.length));
  const sc = SCENES[idx];

  useEffect(() => {
    const on = () => {
      const r = wrap.current.getBoundingClientRect();
      const total = r.height - innerHeight;
      setP(Math.min(0.999, Math.max(0, -r.top / total)));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  /* celular/toque: a lente passeia sozinha */
  useEffect(() => {
    if (!matchMedia('(hover: none)').matches) return;
    let raf, t0 = performance.now();
    const loop = t => {
      const r = stage.current?.getBoundingClientRect();
      if (r) { const a = (t - t0) / 2600; setPos({ x: r.width * (0.5 + 0.28 * Math.cos(a)), y: r.height * (0.45 + 0.18 * Math.sin(a * 1.3)), on: true }); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const move = e => { const r = stage.current.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true }); };
  const lens = innerWidth < 700 ? 90 : 130;
  const clip = `circle(${lens}px at ${pos.x}px ${pos.y}px)`;
  const zoom = 1.04 + p * 0.12;
  const layer = (cls, extra) => (
    <div className={`hh-layer ${cls}`} style={extra}>
      {SCENES.map((s, i) => s.bg && (
        <img key={i} className="hh-bg" src={IMG(s.bg)} alt="" style={{ opacity: i === idx ? 1 : 0, objectPosition: s.pos, transform: `scale(${zoom})` }} />
      ))}
      <img className="hh-cut" src={IMG('heitor-un-cut.png')} alt={cls === 'duo' ? 'Heitor Imídio' : ''} style={{ opacity: sc.cut ? 1 : 0, transform: `translateY(${sc.cut ? 0 : 40}px)` }} />
    </div>
  );

  return (
    <section className="hh-wrap" ref={wrap} data-hero="scroll" data-aba-sec="inicio">
      <div className="hh-pin" ref={stage} onPointerMove={move} onPointerLeave={() => setPos(s => ({ ...s, on: false }))}>
        {layer('duo')}
        {layer('raw', { clipPath: clip, opacity: pos.on ? 1 : 0.0001 })}
        <span className="dg-lens" style={{ width: lens * 2.24, height: lens * 2.24, left: pos.x, top: pos.y, opacity: pos.on ? 1 : 0 }} />
        <div className="hh-shade" />
        <div className="hh-text">
          <p className="dg-kick"><span className="dg-cu" />{tr(sc.k, l)}</p>
          <div key={idx + l} className="hh-h1" data-reactbits="SplitText">
            <SplitText text={sc[l][0]} tag="h1" className="dg-h1" splitType="chars" delay={22} textAlign="left" from={{ opacity: 0, y: 50 }} to={{ opacity: 1, y: 0 }} />
            <SplitText text={sc[l][1]} tag="h1" className="dg-h1 b" splitType="chars" delay={22} textAlign="left" from={{ opacity: 0, y: 50 }} to={{ opacity: 1, y: 0 }} />
          </div>
          <p className="dg-hint">{l === 'pt' ? 'Role para ver a história. Passe o mouse na foto: a lente mostra a cor original.' : 'Scroll to see the story. Hover the photo: the lens reveals the original color.'}</p>
        </div>
        <div className="hh-card" data-reactbits="GlassSurface">
          <GlassSurface width={300} height={150} borderRadius={24} brightness={55} opacity={0.75} blur={12} backgroundOpacity={0.08} saturation={1.5} distortionScale={-140}>
            <div className="dg-cardin">
              <small>{l === 'pt' ? `Cena ${idx + 1} de ${SCENES.length}` : `Scene ${idx + 1} of ${SCENES.length}`}</small>
              <b><DecryptedText key={idx + l} text={sc[l].join(' ')} animateOn="view" speed={30} sequential /></b>
              <div className="dg-dots">{SCENES.map((_, i) => <button key={i} className={i === idx ? 'on' : ''} aria-label={`cena ${i + 1}`} onClick={() => { const r = wrap.current; const total = r.offsetHeight - innerHeight; scrollTo({ top: r.offsetTop + total * ((i + 0.5) / SCENES.length), behavior: 'smooth' }); }} />)}</div>
            </div>
          </GlassSurface>
        </div>
        <div className="hh-bar"><i style={{ width: `${p * 100}%` }} /></div>
      </div>
    </section>
  );
}

function Stats() {
  const l = useL();
  const T = SITE.T;
  const items = [[0.6, 'stat.1', '%', 1], [0.7, 'stat.2', '%', 1], [110, 'stat.3', '', 0], [1500, 'stat.4', '+', 0]];
  return (
    <section className="v2-stats">
      {items.map(([v, k, suf, d]) => (
        <div key={k} data-reactbits="GlareHover" className="glass-wrap"><GlareHover borderRadius="22px" glareOpacity={0.35}>
          <div className="glass v2-stat">
            <b data-reactbits="CountUp"><CountUp to={v} duration={2} decimals={d} suffix={suf} separator="." /></b>
            <span>{tr(T[k], l)}</span>
          </div>
        </GlareHover></div>
      ))}
    </section>
  );
}

function Home({ goto, pair, bal }) {
  const l = useL();
  const T = SITE.T;
  return (
    <>
      <Hero pair={pair} bal={bal} goto={goto} />
      <section className="v2-intro" data-reactbits="ScrollReveal">
        <ScrollReveal baseOpacity={0.12} enableBlur baseRotation={2} blurStrength={6}>
          {tr(T['hero.s2.p'], l)}
        </ScrollReveal>
      </section>
      <Stats />
      <div className="dg-marquee" data-reactbits="ScrollVelocity">
        <ScrollVelocity texts={['ENGENHARIA · FÍSICA · IA ·', 'NOTRE DAME ’30 · CERN · IYPT ·']} velocity={40} className="dg-vel" />
      </div>
      <section className="v2-doors">
        {TABS.slice(1).map((t, i) => (
          <Magnet key={t.id} padding={40} magnetStrength={6}>
            <button data-reactbits="Magnet" className="glass v2-door" onClick={() => goto(t.id)}>
              <small>0{i + 2}</small>
              <b data-reactbits="ShinyText"><ShinyText text={t[l]} speed={3} /></b>
              <i>↗</i>
            </button>
          </Magnet>
        ))}
      </section>
    </>
  );
}

/* ---------- Conquistas ---------- */
function Achievements() {
  const l = useL();
  const T = SITE.T, ACH = SITE.ACH;
  const cats = [['all', T['ach.all']], ['edu', { pt: 'Educação', en: 'Education' }], ['sci', { pt: 'Ciência', en: 'Science' }], ['tech', { pt: 'Tecnologia', en: 'Tech' }], ['soc', { pt: 'Impacto', en: 'Impact' }], ['lead', { pt: 'Liderança', en: 'Leadership' }]];
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(null);
  const [im, setIm] = useState(0);
  const list = ACH.filter(a => cat === 'all' || a.cat === cat);
  useEffect(() => {
    const k = e => e.key === 'Escape' && setOpen(null);
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  const a = open != null ? ACH.find(x => x.id === open) : null;
  return (
    <section className="v2-page">
      <p className="dg-kick"><span className="dg-cu" />{tr(T['ach.kicker'], l).replace(/·.*$/, '')}</p>
      <h2 className="v2-h2" dangerouslySetInnerHTML={html(tr(T['ach.title'], l))} />
      <p className="v2-sub">{tr(T['ach.sub'], l)}</p>
      <div className="v2-chips">{cats.map(([k, n]) => <button key={k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)}>{tr(n, l)}</button>)}</div>
      <div className="v2-cards">
        {list.map(x => (
          <button key={x.id} className="v2-ach glass" onClick={() => { setOpen(x.id); setIm(0); }}>
            <img src={IMG(x.imgs[0] + '.jpg')} alt="" className={x.logo ? 'logo' : 'duo'} />
            <span className="v2-tag">{tr(x.tag, l)} · {x.yr}</span>
            <b>{tr(x.title, l)}</b>
            <small>{tr(x.meta, l)}</small>
          </button>
        ))}
      </div>
      {a && (
        <div className="dg-lb" onClick={() => setOpen(null)}>
          <div className="dg-lb-in glass v2-modal" onClick={e => e.stopPropagation()}>
            <img src={IMG(a.imgs[im] + '.jpg')} alt="" style={{ objectFit: a.logo ? 'contain' : 'cover' }} />
            {a.imgs.length > 1 && <div className="v2-thumbs">{a.imgs.map((n, i) => <button key={n} className={i === im ? 'on' : ''} onClick={() => setIm(i)}><img src={IMG(n + '.jpg')} alt="" /></button>)}</div>}
            <h3>{tr(a.title, l)}</h3>
            <p className="v2-m">{tr(a.meta, l)}</p>
            <div className="v2-dw"><div><small>{tr(T['ach.did'], l)}</small><p>{tr(a.did, l)}</p></div><div><small>{tr(T['ach.why'], l)}</small><p>{tr(a.why, l)}</p></div></div>
            <button className="v2-x" onClick={() => setOpen(null)} aria-label="Fechar">×</button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------- Projetos: o site muda de cor a cada projeto ---------- */
function Projects({ setTheme }) {
  const l = useL();
  const TECH = SITE.TECH, T = SITE.T;
  const [i, setI] = useState(0);
  const p = TECH[i];
  useEffect(() => { setTheme(p.theme); return () => setTheme(null); }, [i]);
  useEffect(() => {
    const k = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setI(v => (v + 1) % TECH.length); if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setI(v => (v + TECH.length - 1) % TECH.length); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  return (
    <section className="v2-page v2-proj">
      <p className="dg-kick"><span className="dg-cu" />{l === 'pt' ? 'O site inteiro muda a cada projeto' : 'The whole site changes with each project'}</p>
      <div className="v2-plist">
        {TECH.map((t, k) => (
          <button key={t.id} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
            <small>{t.num}</small>
            <ScrambleWord text={t.word} on={k === i} />
          </button>
        ))}
      </div>
      <div className="v2-pbody glass" key={p.id + l}>
        <div className="v2-pimgs">
          {p.imgs.length ? p.imgs.map((n, k) => (
            <div key={n} data-tilted-card data-rotate="10" data-scale="1.05" data-heitor="tilted-card" className={'v2-tilt k' + k}>
              <img src={IMG(n + '.jpg')} alt="" style={p.logo ? { objectFit: 'contain', background: '#fff' } : { filter: p.filter }} />
            </div>
          )) : <div className="v2-pipe">{['Seller', 'Coder', 'Reacher', 'Watchdog', 'Verifier'].map(n => <span key={n}>{n}</span>)}</div>}
        </div>
        <div className="v2-ptxt">
          <h3>{tr(p.title, l)}</h3>
          <p className="v2-m">{tr(p.sub, l)}</p>
          <p>{tr(p.text, l)}</p>
          <dl>
            <div><dt>{l === 'pt' ? 'Papel' : 'Role'}</dt><dd>{tr(p.role, l)}</dd></div>
            <div><dt>{l === 'pt' ? 'Resultado' : 'Result'}</dt><dd>{tr(p.result, l)}</dd></div>
            {p.yr && <div><dt>{l === 'pt' ? 'Quando' : 'When'}</dt><dd>{p.yr}</dd></div>}
            <div><dt>{l === 'pt' ? 'Onde' : 'Where'}</dt><dd>{tr(p.where, l)}</dd></div>
          </dl>
          <div className="v2-tagrow">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="v2-nav"><button onClick={() => setI((i + TECH.length - 1) % TECH.length)}>←</button><button onClick={() => setI((i + 1) % TECH.length)}>{tr(T['tech.next'], l)} →</button></div>
        </div>
      </div>
    </section>
  );
}
function ScrambleWord({ text, on }) {
  return on ? <span className="w" data-reactbits="DecryptedText"><DecryptedText text={text} animateOn="view" speed={35} sequential /></span> : <span className="w">{text}</span>;
}

/* ---------- Laboratório: ink viewer + múon ---------- */
function Lab() {
  const l = useL();
  const T = SITE.T;
  const [m, setM] = useState('rocket');
  return (
    <section className="v2-page">
      <p className="dg-kick"><span className="dg-cu" />{tr(T['ink.k'], l)}</p>
      <h2 className="v2-h2">{tr(T['ink.t'], l)}</h2>
      <p className="v2-sub">{tr(T['ink.p'], l)}</p>
      <div className="v2-ink glass" data-heitor="ink-model-viewer">
        <iframe title="Ink model viewer" src={`${BASE}ink/index.html?demo=${m}&hud=0`} loading="lazy" />
      </div>
      <div className="v2-chips"><button className={m === 'rocket' ? 'on' : ''} onClick={() => setM('rocket')}>{tr(T['ink.m3'], l)}</button><button className={m === 'astronaut' ? 'on' : ''} onClick={() => setM('astronaut')}>{tr(T['ink.m1'], l)}</button></div>
      <div className="v2-muon glass">
        <img src={IMG('muon-still.jpg')} alt="" className="duo" />
        <div>
          <small>{tr(T['muon.k'], l)}</small>
          <h3>{tr(T['muon.t'], l)}</h3>
          <p dangerouslySetInnerHTML={html(tr(T['muon.p'], l))} />
          <p className="v2-m">{tr(T['muon.cap'], l)}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Eu ---------- */
const STOPS = [
  { c: 'Goiânia', y: { pt: 'Casa · Colégio Arena (IB)', en: 'Home · Colégio Arena (IB)' } },
  { c: 'Genebra', y: { pt: 'CERN · BL4S', en: 'CERN · BL4S' } },
  { c: 'Panamá', y: { pt: 'HACIA · Best Delegate', en: 'HACIA · Best Delegate' } },
  { c: 'Cambridge', y: { pt: 'Harvard · Team Brazil', en: 'Harvard · Team Brazil' } },
  { c: 'São Paulo', y: { pt: 'iFood · gala da Estudar', en: 'iFood · Estudar gala' } },
  { c: 'South Bend', y: { pt: 'Notre Dame · ’30', en: 'Notre Dame · ’30' } },
];
const BOOKS = [
  ['Hábitos Atômicos', 'James Clear'], ['Psycho-Cybernetics', 'Maxwell Maltz'], ['Multivariable Calculus', 'James Stewart'], ['Antifrágil', 'Nassim Taleb'],
];
function Me() {
  const l = useL();
  const [s, setS] = useState(STOPS.length - 1);
  return (
    <section className="v2-page">
      <p className="dg-kick"><span className="dg-cu" />{l === 'pt' ? 'Quem sou eu' : 'About me'}</p>
      <h2 className="v2-h2">{l === 'pt' ? <>Da curiosidade a <em>coisas que funcionam</em></> : <>From curiosity to <em>things that work</em></>}</h2>
      <p className="v2-sub">{l === 'pt' ? 'Autodidata: aprendi piano e inglês sozinho. Gosto de xadrez (FIDE 1541), de debate e de construir máquinas que voam.' : 'Self-taught: I learned piano and English on my own. I like chess (FIDE 1541), debate and building machines that fly.'}</p>
      <div className="v2-route glass">
        <div className="v2-line"><i style={{ width: `${(s / (STOPS.length - 1)) * 100}%` }} /></div>
        {STOPS.map((x, i) => (
          <button key={x.c} className={i <= s ? 'on' : ''} onClick={() => setS(i)}>
            <span />
            <b>{x.c}</b>
          </button>
        ))}
        <p><b>{STOPS[s].c}</b> · {tr(STOPS[s].y, l)}</p>
      </div>
      <h3 className="v2-h3">{l === 'pt' ? 'Na minha estante' : 'On my shelf'}</h3>
      <div className="v2-books">{BOOKS.map(([t, a]) => <div key={t} className="glass"><b>{t}</b><small>{a}</small></div>)}</div>
    </section>
  );
}

/* ---------- Contato: "Monte a conversa" (funcionalidade especial) ---------- */
const TOPICS = [
  { k: 'ct.t1', rec: ['cern', 'iypt', 'nd'], sub: { pt: 'Pesquisa em Notre Dame', en: 'Research at Notre Dame' } },
  { k: 'ct.t2', rec: ['ifood', 'projetei', 'gala'], sub: { pt: 'Estágio ou oportunidade', en: 'Internship or opportunity' } },
  { k: 'ct.t3', rec: ['projetei', 'gala'], sub: { pt: 'Projetei e impacto social', en: 'Projetei & social impact' } },
  { k: 'ct.t4', rec: ['ifood'], sub: { pt: 'Site para o meu negócio (HEsites)', en: 'A website for my business (HEsites)' } },
  { k: 'ct.t5', rec: ['debate', 'chess'], sub: { pt: 'Oi!', en: 'Hi!' } },
];
function Contact() {
  const l = useL();
  const T = SITE.T;
  const [t, setT] = useState(0);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const top = TOPICS[t];
  const rec = top.rec.map(id => SITE.ACH.find(a => a.id === id)).filter(Boolean);
  const body = `${msg || tr(T['ct.ph.msg'], l)}\n\n— ${name || (l === 'pt' ? 'Seu nome' : 'Your name')}`;
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(tr(top.sub, l))}&body=${encodeURIComponent(body)}`;
  return (
    <section className="v2-page" data-especial="monte-a-conversa">
      <p className="dg-kick"><span className="dg-cu" />{tr(T['ct.kicker'], l).replace(/^Seção \d+ · |^Section \d+ · /, '')}</p>
      <h2 className="v2-h2" dangerouslySetInnerHTML={html(tr(T['ct.title'], l))} />
      <p className="v2-sub">{tr(T['ct.sub'], l)}</p>
      <div className="v2-contact">
        <div className="glass v2-build">
          <h3>{l === 'pt' ? 'Monte a conversa em 3 passos' : 'Build the conversation in 3 steps'}</h3>
          <small>1 · {tr(T['ct.topic'], l)}</small>
          <div className="v2-chips">{TOPICS.map((x, i) => <button key={x.k} className={i === t ? 'on' : ''} onClick={() => setT(i)}>{tr(T[x.k], l)}</button>)}</div>
          <small>2 · {l === 'pt' ? 'O que talvez te interesse sobre mim' : 'What may interest you about me'}</small>
          <div className="v2-rec">{rec.map(a => <span key={a.id}>{tr(a.title, l)}</span>)}</div>
          <small>3 · {tr(T['ct.form'], l)}</small>
          <input placeholder={tr(T['ct.name'], l)} value={name} onChange={e => setName(e.target.value)} />
          <textarea rows="4" placeholder={tr(T['ct.ph.msg'], l)} value={msg} onChange={e => setMsg(e.target.value)} />
          <Magnet padding={50} magnetStrength={5}><a className="dg-cta" href={href}>{tr(T['ct.send'], l)} →</a></Magnet>
        </div>
        <div className="glass v2-info">
          <small>{tr(T['ct.email'], l)}</small>
          <button className="v2-mail" onClick={() => { navigator.clipboard?.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1800); }}>{EMAIL}<i>{copied ? tr(T['ct.copied'], l) : tr(T['ct.copy'], l)}</i></button>
          <a href="https://www.linkedin.com/in/heitorimidio/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <p>{tr(T['ct.where'], l)}</p>
        </div>
      </div>
      <p className="v2-foot">{tr(T['ct.foot'], l)}</p>
    </section>
  );
}

/* ---------- App ---------- */
const read = () => { const h = location.hash.replace(/^#\/?/, ''); return TABS.some(t => t.id === h) ? h : 'inicio'; };
export default function App() {
  const [tab, setTab] = useState(read());
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('hi-lang') || 'pt'; } catch { return 'pt'; } });
  const [pi] = useState(0);
  const [bal] = useState(0.5);
  const [theme, setTheme] = useState(null);
  const pair = PAIRS[pi];
  const lenis = useRef(null);

  useEffect(() => {
    const lz = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.current = lz;
    let raf; const loop = t => { lz.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lz.destroy(); };
  }, []);
  useEffect(() => {
    const on = () => { setTab(read()); lenis.current?.scrollTo(0, { immediate: true }); };
    addEventListener('hashchange', on); return () => removeEventListener('hashchange', on);
  }, []);
  useEffect(() => { try { localStorage.setItem('hi-lang', lang); } catch {} document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; }, [lang]);
  const goto = id => { location.hash = '#/' + id; };

  const style = useMemo(() => theme ? { '--duo-s': theme.bg, '--duo-h': theme.ac, '--color-accent': theme.ac, '--color-accent-text': theme.ac, '--color-text': theme.fg, '--gradient-bg': `linear-gradient(160deg, ${theme.bg}, #050808)` } : { '--duo-s': pair.s, '--duo-h': pair.h }, [theme, pair]);

  return (
    <L.Provider value={lang}>
      <ClickSpark sparkColor="#5ee9e1" sparkSize={10} sparkRadius={18} sparkCount={8} duration={400}>
        <main className="dg-page v2" data-reactbits="ClickSpark" data-mood="petroleo" style={style}>
          <DuoFilter pair={pair} bal={bal} />
          <header className="v2-nav-wrap">
            <GlassSurface width="min(980px, calc(100vw - 24px))" height={56} borderRadius={28} brightness={55} opacity={0.75} blur={10} backgroundOpacity={0.06} saturation={1.4} distortionScale={-120} className="dg-gnav">
              <nav className="v2-navin">
                <b onClick={() => goto('inicio')}>Heitor<span> Imídio</span></b>
                {TABS.map(t => <a key={t.id} data-aba={t.id} className={tab === t.id ? 'on' : ''} href={`#/${t.id}`}>{t[lang]}</a>)}
                <button className="v2-lang" onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')} aria-label="idioma">{lang === 'pt' ? 'EN' : 'PT'}</button>
              </nav>
            </GlassSurface>
          </header>
          {tab === 'inicio' && <Home goto={goto} pair={pair} bal={bal} />}
          {tab === 'conquistas' && <Achievements />}
          {tab === 'projetos' && <Projects setTheme={setTheme} />}
          {tab === 'lab' && <Lab />}
          {tab === 'eu' && <Me />}
          {tab === 'contato' && <Contact />}
          <footer className="v2-end"><span>HI · ND ’30</span><a href="https://heitor-imidio.vercel.app" target="_blank" rel="noreferrer">{lang === 'pt' ? 'Ver a versão anterior ↗' : 'See the previous version ↗'}</a></footer>
        </main>
      </ClickSpark>
    </L.Provider>
  );
}
