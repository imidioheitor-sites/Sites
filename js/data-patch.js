/* Ajustes de conteúdo (16/12/2026): textos de projeto mais completos, Horuss AI como projeto, Mini Factory. Carregado depois de data.js. */
(function () {
  const S = window.SITE, T = S.TECH, P = (pt, en) => ({ pt, en });
  const set = (id, o) => { const t = T.find(x => x.id === id); if (t) Object.assign(t, o); };
  set('cern', { text: P(
    'Nitrogênio líquido a −196 °C, luz UV e vapor de álcool supersaturado tornam visíveis os rastros de múons cósmicos numa câmara que construímos. Como capitão do primeiro time brasileiro de ensino médio convidado ao Beam Line for Students do CERN, liderei 5 pessoas em mais de 20 experimentos e 9 raios cósmicos detectados (1º do estado), com bolsa de cerca de US$ 12 mil. O primeiro múon filmado está na seção Projetos.',
    'Liquid nitrogen at −196 °C, UV light and supersaturated alcohol vapor make the tracks of cosmic muons visible in a chamber we built ourselves. As captain of the first Brazilian high-school team invited to CERN’s Beam Line for Students, I led 5 people through 20+ experiments and 9 detected cosmic rays (1st in the state), backed by a ~US$12K scholarship. The first muon on camera is in the Projects section.') });
  set('iypt', { text: P(
    'Capitão do time que ganhou o Ouro no IYPT Brasil, o torneio nacional de física, e 6º melhor estudante de física do país. Na Copa do Mundo (IYPT), fui membro suplente do Brasil e desenvolvi 4 dos 5 experimentos da Prata, o melhor resultado da história do país. O trabalho cobre mecânica, aerodinâmica e eletromagnetismo, seis artigos de cerca de 14 páginas e debate científico formal em inglês.',
    'Captain of the team that won Gold at IYPT Brazil, the national physics tournament, and 6th best physics student in the country. At the IYPT World Cup I was Team Brazil’s alternate and developed 4 of the 5 experiments behind the Silver, Brazil’s best result ever. The work spans mechanics, aerodynamics and electromagnetism, six ~14-page papers and formal scientific debate in English.') });
  set('ifood', { sub: P('Estágio · maio a setembro de 2026 (concluído)', 'Internship · May to September 2026 (completed)'), text: P(
    'De maio a setembro de 2026, criei e coloquei em produção um agente de IA usado em todo o Brasil, apoiando as operações de delivery da segunda maior empresa de tecnologia do país. O estágio terminou em setembro e me ensinou o que separa uma demo de um produto: escala, confiabilidade e gente de verdade dependendo dele todo dia.',
    'From May to September 2026 I created and deployed an AI agent used nationwide across Brazil, supporting food-delivery operations at the country’s 2nd-largest tech company. The internship ended in September and taught me what separates a demo from a product: scale, reliability and real people relying on it every day.') });
  set('projetei', { text: P(
    'A Projetei é uma ONG de impressão 3D que cofundei e presidi. Uma equipe de 110 pessoas produziu e entregou 1.500 brinquedos e ideias de engenharia impressos em 3D para crianças, escolhidos entre 2.000 inscrições. Uma parceria com um vereador trouxe cerca de US$ 30 mil em doações, e o time recebeu Honra ao Mérito na Câmara Municipal de Goiânia.',
    'Projetei is a 3D-printing nonprofit I co-founded and presided over. A 110-person team produced and delivered 1,500 3D-printed toys and engineering ideas to children, chosen from 2,000 submissions. A partnership with a city council member brought in about US$30K in donations, and the team received an Honor of Merit at Goiânia’s City Council.') });
  set('debate', { text: P(
    'Melhor delegado no HACIA, no Panamá, e no Harvard Summit of the Americas, integrante do Team Brazil de debate em Harvard e premiado em vários MUNs. O debate me ensinou a defender uma ideia e a ouvir a melhor versão da ideia oposta. Também ajudo a organizar o Debate para Todos.',
    'Best Delegate at HACIA in Panama and at the Harvard Summit of the Americas, member of Team Brazil debate at Harvard and awarded at several MUNs. Debate taught me to defend an idea and to hear the strongest version of the opposing one. I also help organize Debate for All.') });
  set('speaking', { text: P(
    'Em maio de 2026, co-apresentei a gala de 15 anos do Prep, o programa da Fundação Estudar, para mais de 300 convidados (alumni, mentores e filantropos). A noite ajudou a arrecadar cerca de R$ 2 milhões para a Fundação, que financia o acesso de estudantes brasileiros às melhores universidades do exterior.',
    'In May 2026 I co-hosted the 15th-anniversary gala of Prep, the Fundação Estudar program, for 300+ guests (alumni, mentors and philanthropic leaders). The night helped raise about R$2 million for the foundation, which funds Brazilian students’ access to top universities abroad.') });
  set('hesites', { text: P(
    'Uma demonstração de que consigo orquestrar várias IAs automatizadas ao mesmo tempo: agentes de código (Claude Code, Google Antigravity) rodam em terminais paralelos para planejar, construir e publicar sites e apps. Cada site ganha sua branch no Git, skills reutilizáveis e deploy automático. O mesmo fluxo serve para outros usos além de sites.',
    'A demo showing I can orchestrate many automated AIs at once: coding agents (Claude Code, Google Antigravity) run in parallel terminals to plan, build and ship websites and apps. Each site gets its own Git branch, reusable skills and automatic deploys. The same workflow applies to uses beyond websites.') });
  if (!T.find(x => x.id === 'horuss')) {
    const i = T.findIndex(x => x.id === 'ifood') + 1;
    T.splice(i, 0, { id: 'horuss', word: 'HORUSS', num: '', imgs: ['horuss-card'], logo: true,
      role: P('AI Trainee · Governança de Dados', 'AI Trainee · Data Governance'), yr: '12/2026 →',
      result: P('Pipelines Bronze/Silver/Gold no Databricks com dados de sinistros de planos de saúde', 'Bronze/Silver/Gold Databricks pipelines with health-plan claims data'),
      where: P('Horuss AI · remoto', 'Horuss AI · remote'),
      title: P('Dados de saúde com IA', 'Health data with AI'), sub: P('AI Trainee · dezembro de 2026 até hoje', 'AI Trainee · December 2026 – present'),
      text: P('Na Horuss AI, healthtech de dados e IA para 25+ planos de saúde e 4M+ vidas, contribuo com pipelines em arquitetura medalhão (Bronze/Silver/Gold) no Databricks, com Python, SQL e PySpark, padronizando dados de sinistros médicos (códigos TUSS; valores cobrados, aprovados e negados). Apoio a entrada de novos clientes na camada Silver por fluxo de branch e pull request e uso o Claude conectado ao Databricks e ao Notion para explorar dados e acelerar análises.',
        'At Horuss AI, a healthtech data & AI platform for 25+ health plans and 4M+ lives, I contribute to medallion-architecture (Bronze/Silver/Gold) data pipelines in Databricks using Python, SQL and PySpark, standardizing medical-claims data (TUSS procedure codes; billed, approved and denied amounts). I support onboarding of new clients into the Silver layer through a Git branch and pull-request flow, and use Claude connected to Databricks and Notion to explore data and speed up analyses.'),
      tags: ['Databricks', 'PySpark', 'SQL', 'Git'], theme: {}, filter: 'none' });
  }
  T.forEach((t, k) => { t.num = String(k + 1).padStart(2, '0'); if (!t.theme) t.theme = {}; });
  if (S.T['tech.chip']) { /* mantém */ }
  /* 22/12/2026: seção de Educação entra como 02; as outras andam uma casa */
  const TT = S.T; const nv = (k, pt, en) => { TT[k] = { pt, en }; };
  nv('nav.tech', '03 · Tech', '03 · Tech'); nv('nav.proj', '04 · Projetos', '04 · Projects'); nv('nav.contact', '07 · Contato', '07 · Contact');
  nv('tech.kicker', 'Seção 03 · Um projeto por vez', 'Section 03 · One project at a time');
  if (TT['proj.kicker']) nv('proj.kicker', TT['proj.kicker'].pt.replace('Seção 03', 'Seção 04'), TT['proj.kicker'].en.replace('Section 03', 'Section 04'));
  if (TT['ct.kicker']) nv('ct.kicker', TT['ct.kicker'].pt.replace('Seção 06', 'Seção 07'), TT['ct.kicker'].en.replace('Section 06', 'Section 07'));
})();
