// abre um convite de verdade no servidor, passo a passo, e guarda a sessão. Código e senha vêm do ambiente.
const { chromium } = require('playwright'); const fs = require('fs');
const B = 'https://korva.higgsfield.app', { CONVITE, SENHA_CONTA, EMAIL_CONTA, NOME_CONTA = 'Revisão' } = process.env, pasta = process.argv[2], tam = (process.argv[3] || '390x844').split('x').map(Number);
(async () => {
  fs.mkdirSync(pasta, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const cel = tam[0] < 700, c = await b.newContext({ viewport: { width: tam[0], height: tam[1] }, hasTouch: cel, isMobile: cel, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' }), p = await c.newPage(), log = [];
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|swiftshader|fonts.googleapis/i.test(m.text())) log.push(m.type() + ': ' + m.text().slice(0, 240)); }); p.on('pageerror', (e) => log.push('PAGEERROR ' + String(e.stack || e).slice(0, 400))); p.on('response', (r) => { if (r.status() >= 400) log.push(r.status() + ' ' + r.url().slice(0, 120)); });
  await p.goto(B + '/convite#' + CONVITE, { waitUntil: 'load' }); await p.waitForTimeout(3500);
  const foto = (n) => p.screenshot({ path: `${pasta}/${n}-${tam[0]}.jpg`, type: 'jpeg', quality: 72 });
  console.log('título:', await p.locator('h1').innerText()); await foto('1-nome');
  const seguir = p.getByRole('button', { name: 'Continuar' });
  await p.locator('input[autocomplete=name]').fill('R'); console.log('nome curto trava:', await seguir.isDisabled());
  await p.locator('input[autocomplete=name]').fill(NOME_CONTA); await seguir.click(); await p.waitForTimeout(700);
  await p.locator('input[type=email]:visible').fill('sem-arroba'); console.log('e-mail torto trava:', await seguir.isDisabled());
  await p.locator('input[type=email]:visible').fill(EMAIL_CONTA); await p.waitForTimeout(300); await foto('2-email'); await seguir.click(); await p.waitForTimeout(700);
  const criar = p.getByRole('button', { name: 'Criar conta' }); await p.locator('input[type=password]:visible').fill('curta'); console.log('senha curta trava:', await criar.isDisabled());
  await p.locator('input[type=password]:visible').fill(SENHA_CONTA); await p.waitForTimeout(400); await foto('3-senha'); await criar.click();
  await p.waitForURL('**/ligacoes', { timeout: 20000 }); await p.waitForTimeout(3500); await foto('4-dentro'); console.log('entrou em', p.url());
  await c.storageState({ path: '/tmp/estado-rev.json' }); if (log.length) console.log([...new Set(log)].join('\n')); await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
