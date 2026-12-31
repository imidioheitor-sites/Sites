// node viva2.cjs <pasta> [rotas] [tamanhos] [espera] [cheia] : fotografa o painel publicado com a sessão guardada em /tmp/estado-rev.json
const { chromium } = require('playwright'); const fs = require('fs');
const B = 'https://korva.higgsfield.app';
(async () => {
  const [pasta, rotas = '/ligacoes,/fabrica,/metas,/reels,/equipe', tams = '390x844,1440x900', espera = '3000', cheia = ''] = process.argv.slice(2);
  fs.mkdirSync(pasta, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const t of tams.split(',')) for (const rota of rotas.split(',')) {
    const [w, h] = t.split('x').map(Number), cel = w < 700;
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: cel, isMobile: cel, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', ...(rota === '/' ? {} : { storageState: '/tmp/estado-rev.json' }) });
    if (process.env.FOLEGO !== 'auto') await c.addInitScript((v) => { try { sessionStorage.setItem('korva-folego', v); } catch {} }, process.env.FOLEGO || '0'); const p = await c.newPage(), log = [];
    p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|swiftshader|fonts.googleapis/i.test(m.text())) log.push(m.type() + ': ' + m.text().slice(0, 260)); }); p.on('pageerror', (e) => log.push('PAGEERROR ' + String(e.stack || e).slice(0, 500))); p.on('response', (r) => { if (r.status() >= 400) log.push(r.status() + ' ' + r.url().slice(0, 140)); });
    const i = Date.now(); await p.goto(B + rota, { waitUntil: 'load' }); const carga = Date.now() - i; await p.waitForTimeout(+espera);
    if (cheia) { await p.evaluate(async () => { const d = document.documentElement; for (let y = 0; y < d.scrollHeight; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 420)); } scrollTo(0, 0); }); await p.waitForTimeout(900); }
    const m = await p.evaluate(() => ({ url: location.pathname + location.search, sw: document.documentElement.scrollWidth, iw: innerWidth, sh: document.documentElement.scrollHeight, h1: document.querySelector('h1')?.innerText?.slice(0, 60) }));
    const f = `${pasta}/${rota.replace(/\W+/g, '') || 'entrar'}-${w}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 72, fullPage: !!cheia });
    console.log(f.split('/').pop(), carga + ' ms', JSON.stringify(m)); if (log.length) console.log('   ' + [...new Set(log)].slice(0, 8).join('\n   ')); await c.close();
  }
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
