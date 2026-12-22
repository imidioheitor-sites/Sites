/* Conteúdo bilíngue do portfólio (PT/EN). Edite aqui para trocar textos, fotos e números.
   Fatos conferidos em factory/portfolio/conquistas-heitor.md. Divergências abertas ficam de fora (ver README). */
window.SITE = (function () {
  const T = {
    /* navegação */
    'nav.hero': { pt: '01 · Início', en: '01 · Home' },
    'nav.ach': { pt: '02 · Conquistas', en: '02 · Achievements' },
    'nav.proj': { pt: '03 · Projetos', en: '03 · Projects' },
    'nav.tech': { pt: '02 · Tech', en: '02 · Tech' },
    'nav.contact': { pt: '06 · Contato', en: '06 · Contact' },
    'nav.swarm': { pt: 'Construir com cursores', en: 'Cursor build' },
    'nav.sound': { pt: 'Som', en: 'Sound' },
    /* portal de idioma */
    'gate.kicker': { pt: 'Portfólio · Heitor Imídio', en: 'Portfolio · Heitor Imídio' },
    'gate.title': { pt: 'Escolha o idioma', en: 'Choose your language' },
    'gate.sub': { pt: 'Select your language · Elige idioma', en: 'Selecione o idioma · Elige idioma' },
    'gate.pt': { pt: 'Português', en: 'Português' },
    'gate.en': { pt: 'English', en: 'English' },
    'gate.hint': { pt: 'Passe o mouse e clique · com som', en: 'Hover and click · sound on' },
    /* hero */
    'hero.tag': { pt: 'Seção 01 · Ciência da Computação, física e IA', en: 'Section 01 · Computer Science, physics & AI' },
    'hero.name1': { pt: 'HEITOR', en: 'HEITOR' },
    'hero.name2': { pt: 'IMÍDIO', en: 'IMÍDIO' },
    'hero.role': { pt: 'Ciência da Computação · Goiânia → Notre Dame', en: 'Computer Science · Goiânia → Notre Dame' },
    'hero.lead': {
      pt: 'Calouro de <b>Ciência da Computação</b> na University of Notre Dame (Class of 2030). AI Trainee na <b>HorussAI</b>, ex-estagiário no <b>iFood</b>, onde criei um agente de IA usado no Brasil inteiro, capitão do primeiro time brasileiro de ensino médio convidado ao <b>CERN</b>, ouro na <b>IYPT Brasil</b> como capitão e cofundador da ONG <b>Projetei</b>.',
      en: 'Freshman in <b>Computer Science</b> at the University of Notre Dame (Class of 2030). AI Trainee at <b>HorussAI</b>, former intern at <b>iFood</b>, where I built an AI agent used across Brazil, captain of the first Brazilian high-school team invited to <b>CERN</b>, gold medalist at <b>IYPT Brasil</b> as team captain and co-founder of the nonprofit <b>Projetei</b>.'
    },
    'hero.scroll': { pt: 'Role para baixo', en: 'Scroll down' },
    'hero.chips': { pt: ['Agentes de IA', 'Dados & IA', 'Física de partículas', 'Impacto social', 'Debate & xadrez'], en: ['AI agents', 'Data & AI', 'Particle physics', 'Social impact', 'Debate & chess'] },
    'hero.s2.k': { pt: 'repare nos detalhes', en: 'notice the details' },
    'hero.s2.k2': { pt: 'desfoque o que não importa', en: 'blur out the unimportant' },
    'hero.s2.t': { pt: 'Do experimento ao foguete.', en: 'From experiment to rocket.' },
    'hero.s2.p': {
      pt: 'Saí de Goiânia para Genebra, Panamá, Cambridge e South Bend com uma ideia fixa: transformar curiosidade em coisas que funcionam, de câmaras de nuvem a agentes de IA e brinquedos impressos em 3D.',
      en: 'I left Goiânia for Geneva, Panama, Cambridge and South Bend with one fixed idea: turn curiosity into things that work, from cloud chambers to AI agents and 3D-printed toys.'
    },
    'hero.s3.a': { pt: 'Física de partículas', en: 'Particle physics' },
    'hero.s3.b': { pt: 'IA que roda em produção', en: 'AI running in production' },
    'hero.s3.c': { pt: 'Próximo: ignição', en: 'Next: ignition' },
    'hero.s3.ap': { pt: 'Nove raios cósmicos detectados com uma câmara de nuvem de nitrogênio líquido.', en: 'Nine cosmic rays detected with a liquid-nitrogen cloud chamber.' },
    'hero.s3.bp': { pt: 'Um agente de IA usado no Brasil inteiro, criado durante o estágio no iFood.', en: 'An AI agent used across Brazil, built during the iFood internship.' },
    'hero.s3.cp': { pt: 'Continue rolando: cada projeto muda o site inteiro.', en: 'Keep scrolling: each project changes the whole site.' },
    'fig.1': { pt: 'FIG. 01 // Astronauta · tinta nanquim', en: 'FIG. 01 // Astronaut · India ink' },
    'fig.1b': { pt: 'Modelo 3D: NASA (via Google model-viewer) · arraste para girar', en: '3D model: NASA (via Google model-viewer) · drag to rotate' },
    /* contadores */
    'stat.1': { pt: 'melhores físicos do mundo (seleção prata na IYPT)', en: 'of the world in physics (Team Brazil IYPT silver)' },
    'stat.2': { pt: 'de aprovação no Prep da Estudar', en: 'acceptance rate, Estudar Prep' },
    'stat.3': { pt: 'pessoas na Projetei', en: 'people at Projetei' },
    'stat.4': { pt: 'brinquedos impressos em 3D', en: '3D-printed toys' },
    /* seção 2 */
    'ach.kicker': { pt: 'Seção 02 · Ignição cromática + som', en: 'Section 02 · Chromatic ignition + sound' },
    'ach.title': { pt: 'Conquistas, currículo e <em>por que</em> fiz cada coisa', en: 'Achievements, résumé and <em>why</em> I did each thing' },
    'ach.sub': { pt: 'Arraste os cartões. Cada um tem o que eu fiz e a motivação por trás.', en: 'Drag the cards. Each one has what I did and the motivation behind it.' },
    'ach.replay': { pt: 'Reacender cores + som', en: 'Re-ignite color + sound' },
    'ach.did': { pt: 'O que fiz', en: 'What I did' },
    'ach.why': { pt: 'Por que fiz', en: 'Why I did it' },
    'ach.all': { pt: 'Tudo', en: 'All' },
    'ach.drag': { pt: 'arraste · setas · teclado', en: 'drag · arrows · keyboard' },
    /* seção 3 */
    'proj.kicker': { pt: 'Seção 03 · Física, 3D e primeiro múon', en: 'Section 03 · Physics, 3D & the first muon' },
    'proj.title': { pt: 'Meus <em>projetos</em>, do laboratório ao 3D', en: 'My <em>projects</em>, from lab bench to 3D' },
    'proj.sub': { pt: 'Um exemplo de cada coisa que construí: experimentos, modelos, impressões e produto.', en: 'One example of each thing I built: experiments, models, prints and product.' },
    'muon.k': { pt: 'CERN BL4S · câmara de nuvem', en: 'CERN BL4S · cloud chamber' },
    'muon.t': { pt: 'O momento em que detectei meu primeiro múon', en: 'The moment I detected my first muon' },
    'muon.p': {
      pt: 'Câmara de nuvem feita por nós, com nitrogênio líquido (−196 °C), luz UV e álcool isopropílico supersaturado. O risco branco é a trilha de condensação de uma partícula vinda do espaço.',
      en: 'A cloud chamber we built ourselves, with liquid nitrogen (−196 °C), UV light and supersaturated isopropyl alcohol. The white streak is the condensation track of a particle from space.'
    },
    'muon.s1': { pt: 'experimentos de física de partículas', en: 'particle-physics experiments' },
    'muon.s2': { pt: 'raios cósmicos catalogados (1º do estado)', en: 'cosmic rays catalogued (1st in state)' },
    'muon.s3': { pt: 'bolsa do CERN BL4S', en: 'CERN BL4S grant' },
    'muon.btn': { pt: 'Provocar uma partícula', en: 'Trigger a particle' },
    'muon.live': { pt: 'Simulação ao vivo da câmara', en: 'Live chamber simulation' },
    'muon.cap': { pt: 'Quadro real do vídeo do 1º múon (03:44)', en: 'Real frame of the 1st muon video (03:44)' },
    'ink.k': { pt: 'Modelos 3D · ink viewer', en: '3D models · ink viewer' },
    'ink.t': { pt: 'O foguete que eu fiz', en: 'The rocket I built' },
    'ink.p': { pt: 'Projetei e montei este foguete-modelo. Arraste para girar, role para aproximar.', en: 'I designed and built this model rocket. Drag to rotate, scroll to zoom.' },
    'ink.m1': { pt: 'Astronauta', en: 'Astronaut' },
    'ink.m2': { pt: 'Caça', en: 'Fighter' },
    'ink.m3': { pt: 'Foguete', en: 'Rocket' },
    'ink.s1': { pt: 'Tinta', en: 'Ink' },
    'ink.s2': { pt: 'Cor', en: 'Color' },
    'ink.s3': { pt: 'Malha', en: 'Wire' },
    /* seção 4 */
    'tech.kicker': { pt: 'Seção 02 · O site inteiro muda a cada projeto', en: 'Section 02 · The whole site changes with each project' },
    'tech.next': { pt: 'Próximo projeto', en: 'Next project' },
    'tech.see': { pt: 'Ver mais', en: 'See more' },
    'tech.hint': { pt: 'role para trocar de projeto', en: 'scroll to switch project' },
    /* contato */
    'ct.kicker': { pt: 'Seção 06 · Transmissão direta', en: 'Section 06 · Direct transmission' },
    'ct.title': { pt: 'Vamos <em>conversar</em>', en: 'Let’s <em>talk</em>' },
    'ct.sub': { pt: 'Aberto a pesquisa de graduação em Ciência da Computação e IA em Notre Dame, estágios de verão 2027 e parcerias para a Projetei e a HEsites.', en: 'Open to undergraduate research in Computer Science & AI at Notre Dame, Summer 2027 internships, and partnerships for Projetei and HEsites.' },
    'ct.email': { pt: 'E-mail acadêmico', en: 'Academic e-mail' },
    'ct.copy': { pt: 'Clique para copiar', en: 'Click to copy' },
    'ct.copied': { pt: 'Copiado!', en: 'Copied!' },
    'ct.li': { pt: 'LinkedIn', en: 'LinkedIn' },
    'ct.hes': { pt: 'Fábrica de sites com IA', en: 'AI website factory' },
    'ct.form': { pt: 'Enviar mensagem', en: 'Send a message' },
    'ct.topic': { pt: 'Assunto', en: 'Topic' },
    'ct.name': { pt: 'Seu nome / organização', en: 'Your name / organization' },
    'ct.msg': { pt: 'Mensagem', en: 'Message' },
    'ct.send': { pt: 'Abrir no meu e-mail', en: 'Open in my e-mail' },
    'ct.t1': { pt: 'Pesquisa / laboratório em Notre Dame', en: 'Research / lab at Notre Dame' },
    'ct.t2': { pt: 'Estágio ou oportunidade', en: 'Internship or opportunity' },
    'ct.t3': { pt: 'Projetei / impacto social', en: 'Projetei / social impact' },
    'ct.t4': { pt: 'Site para o meu negócio (HEsites)', en: 'A website for my business (HEsites)' },
    'ct.t5': { pt: 'Só dizer oi', en: 'Just saying hi' },
    'ct.ph.msg': { pt: 'Olá Heitor! Vi seu portfólio e gostaria de conversar.', en: 'Hi Heitor! I saw your portfolio and would like to talk.' },
    'ct.where': { pt: 'South Bend, IN (EUA) · Goiânia, GO (Brasil)', en: 'South Bend, IN (USA) · Goiânia, GO (Brazil)' },
    'ct.foot': { pt: '© 2026 Heitor Imídio de Oliveira Silva · feito com cursores, tinta e física', en: '© 2026 Heitor Imídio de Oliveira Silva · built with cursors, ink and physics' }
  };

  /* Conquistas (seção 2) */
  const ACH = [
    {
      id: 'nd', cat: 'edu', tag: { pt: 'Notre Dame · EUA', en: 'Notre Dame · USA' }, yr: '2026–2030',
      imgs: ['nd-1', 'nd-2', 'nd-3'],
      title: { pt: 'Ciência da Computação na University of Notre Dame', en: 'Computer Science at the University of Notre Dame' },
      meta: { pt: 'Class of 2030 · bolsista TLP · visto F-1 com ajuda financeira significativa', en: 'Class of 2030 · TLP scholar · F-1 visa with significant financial aid' },
      did: { pt: 'Entrei como calouro em Engenharia Mecânica e mudei para Ciência da Computação. Já me envolvi com IrishSAT, Baja SAE, UAV, Enable ND, SIBC, BRASA ND, Building Bridges e powerlifting, e conversei com cerca de 12 professores sobre pesquisa de graduação.', en: 'Joined as a freshman in Mechanical Engineering and switched to Computer Science. Already active in IrishSAT, Baja SAE, UAV, Enable ND, SIBC, BRASA ND, Building Bridges and powerlifting, and reached out to ~12 faculty about undergraduate research.' },
      why: { pt: 'Notre Dame une ensino forte a uma comunidade que se importa, e é um lugar onde dá para pesquisar cedo.', en: 'Notre Dame pairs strong academics with a community that cares, and a place where you can do research early.' }
    },
    {
      id: 'horuss', cat: 'tech', tag: { pt: 'HorussAI · remoto', en: 'HorussAI · remote' }, yr: '12/2026–hoje',
      imgs: ['horuss-card'], logo: true,
      title: { pt: 'AI Trainee na HorussAI', en: 'AI Trainee at HorussAI' },
      meta: { pt: 'Time de governança de dados e IA · healthtech para planos de saúde', en: 'Data & AI governance team · healthtech for health plans' },
      did: { pt: 'Formato e padronizo dados de clientes usando IA, agentes e servidores AWS, e ajudo em pipelines de dados em Databricks com Python, SQL e PySpark.', en: 'I format and standardize client data using AI, agents and AWS servers, and help with Databricks data pipelines in Python, SQL and PySpark.' },
      why: { pt: 'Para trabalhar com IA aplicada a dados reais de saúde, onde precisão importa.', en: 'To work on AI applied to real health data, where accuracy matters.' }
    },
    {
      id: 'cern', cat: 'sci', tag: { pt: 'CERN · Genebra, Suíça', en: 'CERN · Geneva, Switzerland' }, yr: '2024–2025',
      imgs: ['cern-2', 'cern-1', 'cern-5', 'cern-3'],
      title: { pt: 'Capitão · CERN Beam Line for Students (BL4S)', en: 'Team Captain · CERN Beam Line for Students (BL4S)' },
      meta: { pt: '1º time brasileiro de ensino médio convidado · bolsa de ~US$ 12 mil', en: '1st Brazilian high-school team invited · ~US$ 12K grant' },
      did: { pt: 'Liderei um time de 5, projetei uma câmara de nuvem com nitrogênio líquido e luz UV, rodei mais de 20 experimentos e detectei 9 raios cósmicos (1º lugar no estado).', en: 'Led a team of 5, designed a cloud chamber using liquid nitrogen and UV light, ran 20+ experiments and detected 9 cosmic rays (1st place in the state).' },
      why: { pt: 'Queria ver a física de partículas com os próprios olhos, não só no livro. Provar que um time de escola pública e privada de Goiânia chega ao CERN.', en: 'I wanted to see particle physics with my own eyes, not just in a textbook, and prove a team from Goiânia can make it to CERN.' }
    },
    {
      id: 'ifood', cat: 'tech', tag: { pt: 'iFood · Osasco (SP)', en: 'iFood · Osasco, Brazil' }, yr: '05–09/2026',
      imgs: ['ifood-logo'], logo: true,
      title: { pt: 'Estagiário no iFood', en: 'Intern at iFood' },
      meta: { pt: 'Maio a setembro de 2026 · agente de IA em produção em todo o Brasil', en: 'May to September 2026 · AI agent in production across Brazil' },
      did: { pt: 'Criei e coloquei em produção um agente de IA usado em todo o Brasil, apoiando operações de uma das maiores empresas de tecnologia do país.', en: 'Built and deployed an AI agent used across Brazil, supporting the operations of one of the country’s largest technology companies.' },
      why: { pt: 'Para aprender o que separa uma demo de um produto: escala, confiabilidade e gente de verdade usando.', en: 'To learn what separates a demo from a product: scale, reliability and real people using it.' }
    },
    {
      id: 'iypt', cat: 'sci', tag: { pt: 'IYPT Brasil · Copa do Mundo de Física', en: 'IYPT Brasil · Physics World Cup' }, yr: '2024–2026',
      imgs: ['iypt-1', 'iypt-2', 'iypt-4', 'iypt-5'],
      title: { pt: 'Ouro na IYPT Brasil · prata do Brasil no mundial', en: 'Gold at IYPT Brasil · Brazil’s silver at the World Cup' },
      meta: { pt: 'Capitão do time ouro · suplente da seleção brasileira · 6º melhor estudante de física do país', en: 'Captain of the gold team · Team Brazil alternate · 6th best physics student in the country' },
      did: { pt: 'Capitaneei um time de 5 até o ouro na IYPT Brasil. Como suplente da seleção, desenvolvi 4 dos 5 experimentos usados na prata mundial, o melhor resultado da história do Brasil. Escrevi seis artigos de cerca de 14 páginas e defendi os resultados em debate formal.', en: 'Captained a 5-person team to gold at IYPT Brasil. As Team Brazil alternate, I developed 4 of the 5 experiments behind the world silver, Brazil’s best result ever. I wrote six ~14-page papers and defended the results in formal debate.' },
      why: { pt: 'Física de competição ensina a explicar o que você mediu, em inglês, contra os melhores do mundo.', en: 'Competition physics teaches you to explain what you measured, in English, against the best in the world.' }
    },
    {
      id: 'projetei', cat: 'soc', tag: { pt: 'Projetei · impressão 3D', en: 'Projetei · 3D printing' }, yr: '2025–2026',
      imgs: ['projetei-1', 'projetei-4', 'projetei-6', 'projetei-5'],
      title: { pt: 'Cofundador e presidente da ONG Projetei', en: 'Co-founder & President of Projetei (nonprofit)' },
      meta: { pt: '110 pessoas · 1.500 brinquedos · ~US$ 30 mil em doações', en: '110 people · 1,500 toys · ~US$ 30K in donations' },
      did: { pt: 'Coordenei 110 pessoas em todas as etapas de produção e entrega de brinquedos e projetos de engenharia impressos em 3D para crianças. Com uma parceria com um vereador, captamos cerca de US$ 30 mil em doações, e recebemos Honra ao Mérito na Câmara Municipal de Goiânia.', en: 'Managed 110 people across production and delivery of 3D-printed toys and engineering projects for children. A partnership with a city councilman brought in about US$ 30K in donations, and we received an Honor of Merit at Goiânia’s City Council.' },
      why: { pt: 'Engenharia só importa se chega em quem precisa. Uma criança com um brinquedo feito para ela vale mais que qualquer slide.', en: 'Engineering only matters if it reaches the people who need it. A child with a toy made for them beats any slide.' }
    },
    {
      id: 'gala', cat: 'soc', tag: { pt: 'Fundação Estudar · São Paulo', en: 'Fundação Estudar · São Paulo' }, yr: '05/2026',
      imgs: ['gala-1', 'estudar-gala', 'gala-3', 'gala-4', 'gala-5'],
      title: { pt: 'Co-apresentador da gala de 15 anos do Prep', en: 'Co-host of the Prep 15th-anniversary gala' },
      meta: { pt: '300+ convidados · ~R$ 2 milhões arrecadados', en: '300+ guests · ~R$ 2 million raised' },
      did: { pt: 'Apresentei a noite para mais de 300 convidados (alumni, mentores e filantropos) e ajudei a arrecadar cerca de R$ 2 milhões para a Fundação Estudar. Fui aprovado no Prep 2025 numa seleção de 0,7%.', en: 'Hosted the evening for 300+ guests (alumni, mentors and philanthropists) and helped raise about R$ 2 million for Fundação Estudar. I got into the 2025 Prep in a 0.7% selection.' },
      why: { pt: 'A Estudar mudou meu caminho. Subir no palco era a forma de devolver.', en: 'Estudar changed my path. Stepping on stage was my way of giving back.' }
    },
    {
      id: 'debate', cat: 'lead', tag: { pt: 'Harvard · Panamá · Brasil', en: 'Harvard · Panama · Brazil' }, yr: '2024–2026',
      imgs: ['hacia-1', 'harvard-2', 'harvard-cert', 'harvard-4', 'harvard-5'],
      title: { pt: 'Best Delegate no Harvard Summit of the Americas', en: 'Best Delegate at Harvard Summit of the Americas' },
      meta: { pt: 'HACIA, Panamá · Team Brazil de debate em Harvard', en: 'HACIA, Panama · Team Brazil debate at Harvard' },
      did: { pt: 'Melhor delegado no HACIA (Panamá), integrante do Team Brazil de debate em Harvard e premiado em MUNs (Best, Outstanding, Honorable). Também organizo o Debate para Todos.', en: 'Best Delegate at HACIA (Panama), member of Team Brazil debate at Harvard and awarded at MUNs (Best, Outstanding, Honorable). I also help run Debate for All.' },
      why: { pt: 'Debate me ensinou a defender uma ideia e a ouvir a melhor versão da ideia oposta.', en: 'Debate taught me to defend an idea and to hear the strongest version of the opposing one.' }
    },
    {
      id: 'chess', cat: 'lead', tag: { pt: 'Xadrez · Olimpíadas', en: 'Chess · Olympiads' }, yr: '2018–2026',
      imgs: ['chess-1', 'chess-2', 'arena-1', 'arena-2'],
      title: { pt: 'FIDE 1541 · 3 pratas na OBA · 2 bronzes na ONC', en: 'FIDE 1541 · 3 silvers at OBA · 2 bronzes at ONC' },
      meta: { pt: 'Colégio Arena (IB) · coordenador de Física na NOIC', en: 'Colégio Arena (IB) · Physics coordinator at NOIC' },
      did: { pt: 'Rating FIDE 1541, três pratas na Olimpíada Brasileira de Astronomia, dois bronzes na Olimpíada Nacional de Ciências e coordenação de Física na NOIC, ensinando outros alunos.', en: 'FIDE rating 1541, three silvers at the Brazilian Astronomy Olympiad, two bronzes at the National Science Olympiad and Physics coordination at NOIC, teaching other students.' },
      why: { pt: 'Tabuleiro e olimpíada treinam o mesmo músculo: pensar com calma sob pressão.', en: 'Chessboards and olympiads train the same muscle: thinking calmly under pressure.' }
    }
  ];

  /* Seção 4: o site inteiro muda a cada projeto */
  const TECH = [
    {
      id: 'cern', word: 'CERN', num: '01',
      role: { pt: 'Capitão · time de 5', en: 'Captain · team of 5' }, result: { pt: '1º time brasileiro de ensino médio convidado · 9 raios cósmicos · 1º lugar no estado', en: '1st Brazilian high-school team invited · 9 cosmic rays · 1st in the state' }, yr: '2024–2025', where: { pt: 'CERN · Genebra', en: 'CERN · Geneva' },
      title: { pt: 'Câmara de nuvem BL4S', en: 'BL4S cloud chamber' },
      sub: { pt: 'Física de partículas · CERN', en: 'Particle physics · CERN' },
      text: { pt: 'Nitrogênio líquido, luz UV e vapor de álcool: uma câmara que torna visíveis os múons que atravessam a sala. 20+ experimentos, 9 raios cósmicos catalogados.', en: 'Liquid nitrogen, UV light and alcohol vapor: a chamber that makes the muons crossing the room visible. 20+ experiments, 9 cosmic rays catalogued.' },
      tags: ['LN₂ −196 °C', 'UV 365 nm', 'Isopropanol'],
      imgs: ['cern-2', 'cern-1', 'cern-5'], theme: { bg: '#04161c', fg: '#e8fbff', ac: '#14e0c4', ac2: '#0a8f86', strip: '#14e0c4' }, filter: 'hue-rotate(150deg) saturate(1.3)'
    },
    {
      id: 'iypt', word: 'IYPT', num: '02',
      role: { pt: 'Capitão (ouro nacional) · suplente da seleção', en: 'Captain (national gold) · Team Brazil alternate' }, result: { pt: 'Ouro na IYPT Brasil · 4 de 5 experimentos da prata mundial', en: 'Gold at IYPT Brasil · 4 of 5 experiments behind the world silver' }, yr: '2024–2026', where: { pt: 'Copa do Mundo de Física', en: 'Physics World Cup' },
      title: { pt: 'Torneio Internacional de Jovens Físicos', en: 'International Young Physicists’ Tournament' },
      sub: { pt: 'Capitão · ouro na IYPT Brasil · suplente da seleção', en: 'Captain · IYPT Brasil gold · Team Brazil alternate' },
      text: { pt: 'Experimentos de mecânica, aerodinâmica e eletromagnetismo, seis artigos e debate formal em inglês. Desenvolvi 4 dos 5 experimentos da seleção que ganhou prata, o melhor resultado do Brasil.', en: 'Experiments in mechanics, aerodynamics and electromagnetism, six papers and formal debate in English. I developed 4 of the 5 experiments of the team that won silver, Brazil’s best result ever.' },
      tags: ['Mecânica', 'Aerodinâmica', 'Eletromagnetismo'],
      imgs: ['iypt-1', 'iypt-3', 'iypt-2'], theme: { bg: '#0b1b4d', fg: '#f3f1ff', ac: '#ff6a2b', ac2: '#ffb199', strip: '#ff6a2b' }, filter: 'grayscale(1) contrast(1.1)'
    },
    {
      id: 'ifood', word: 'iFOOD', num: '03',
      role: { pt: 'Estagiário', en: 'Intern' }, result: { pt: 'Agente de IA em produção, usado em todo o Brasil', en: 'AI agent in production, used across Brazil' }, yr: '05–09/2026', where: { pt: 'iFood · Osasco', en: 'iFood · Osasco' },
      title: { pt: 'Agente de IA nacional', en: 'Nationwide AI agent' },
      sub: { pt: 'Estágio · 05–09/2026 · Osasco (SP)', en: 'Internship · 05–09/2026 · Osasco, Brazil' },
      text: { pt: 'Um agente de IA construído e colocado em produção, usado em todo o Brasil pelas operações do iFood. Aprendi o que uma demo precisa para virar produto.', en: 'An AI agent built and shipped to production, used across Brazil by iFood operations. I learned what a demo needs to become a product.' },
      tags: ['LLM agents', 'Produção', 'Python'],
      imgs: ['ifood-logo'], logo: true, theme: { bg: '#b0121e', fg: '#fff5f3', ac: '#ffd23f', ac2: '#ffffff', strip: '#ffffff' }, filter: 'none'
    },
    {
      id: 'projetei', word: 'PROJETEI', num: '04',
      role: { pt: 'Cofundador e presidente · ONG', en: 'Co-founder & President · nonprofit' }, result: { pt: '1.500 brinquedos · 110 pessoas · ~US$ 30 mil em doações', en: '1,500 toys · 110 people · ~US$ 30K in donations' }, yr: '2025–2026', where: { pt: 'Goiás', en: 'Goiás, Brazil' },
      title: { pt: 'Projetei · brinquedos em 3D', en: 'Projetei · 3D-printed toys' },
      sub: { pt: 'Cofundador e presidente · 110 pessoas', en: 'Co-founder & President · 110 people' },
      text: { pt: '1.500 brinquedos impressos em 3D de 2.000 inscrições, entregues a crianças em Goiás. Equipe de 110 pessoas, parceria com um vereador que trouxe cerca de US$ 30 mil em doações e Honra ao Mérito na Câmara Municipal.', en: '1,500 3D-printed toys from 2,000 applications, delivered to children in Goiás. A 110-person team, a partnership with a city councilman that brought in about US$ 30K in donations, and an Honor of Merit at the City Council.' },
      tags: ['FDM', 'SolidWorks / Fusion', 'Logística'],
      imgs: ['projetei-5', 'projetei-6', 'projetei-4'], theme: { bg: '#fff1e6', fg: '#1b0f08', ac: '#ff4a1c', ac2: '#ff9a6b', strip: '#ff4a1c' }, filter: 'saturate(1.15)'
    },
    {
      id: 'debate', word: 'DEBATE', num: '05', globe: true,
      role: { pt: 'Delegado · Team Brazil', en: 'Delegate · Team Brazil' }, result: { pt: 'Melhor delegado no HACIA · prêmios em vários MUNs', en: 'Best Delegate at HACIA · awards at several MUNs' }, where: { pt: 'Panamá · Harvard', en: 'Panama · Harvard' },
      title: { pt: 'Debate e simulações da ONU', en: 'Debate & Model UN' },
      sub: { pt: 'HACIA (Panamá) · Harvard · Team Brazil', en: 'HACIA (Panama) · Harvard · Team Brazil' },
      text: { pt: 'Melhor delegado no HACIA, no Panamá, integrante do Team Brazil de debate em Harvard e premiado em vários MUNs. Também organizo o Debate para Todos.', en: 'Best Delegate at HACIA in Panama, member of Team Brazil debate at Harvard and awarded at several MUNs. I also organize Debate for All.' },
      tags: ['MUN', 'Diplomacia', 'Inglês'],
      imgs: ['hacia-1', 'harvard-cert', 'harvard-2'], theme: { bg: '#0b1b4d', fg: '#f3f1ff', ac: '#ff6a2b', ac2: '#ffb199', strip: '#ff6a2b' }, filter: 'grayscale(1) contrast(1.1)'
    },
    {
      id: 'speaking', word: 'PALCO', num: '06',
      role: { pt: 'Co-apresentador da gala', en: 'Gala co-host' }, result: { pt: '300+ convidados · cerca de R$ 2 milhões arrecadados', en: '300+ guests · about R$ 2 million raised' }, where: { pt: 'Fundação Estudar', en: 'Fundação Estudar' },
      title: { pt: 'Public speaking', en: 'Public speaking' },
      sub: { pt: 'Gala do Prep · Fundação Estudar', en: 'Prep gala · Fundação Estudar' },
      text: { pt: 'Co-apresentador da gala de 15 anos do Prep para mais de 300 convidados, que ajudou a arrecadar cerca de R$ 2 milhões para a Fundação Estudar.', en: 'Co-host of the Prep 15th-anniversary gala for 300+ guests, which helped raise about R$ 2 million for Fundação Estudar.' },
      tags: ['Palco', 'Mediação', '300+ pessoas'],
      imgs: ['gala-1', 'gala-3', 'gala-4'], theme: { bg: '#e9e6e1', fg: '#0c0c0d', ac: '#e11d2e', ac2: '#0b1b4d', strip: '#0b1b4d' }, filter: 'grayscale(1) contrast(1.15)'
    },
    {
      id: 'hesites', word: 'FACTORY', num: '07',
      role: { pt: 'Fundador e desenvolvedor', en: 'Founder & developer' }, result: { pt: '23 agentes de IA em paralelo, do plano ao deploy', en: '23 AI agents in parallel, from plan to deploy' }, where: { pt: 'Projeto próprio', en: 'Own project' },
      title: { pt: 'Mini Factory · fábrica de software com IA', en: 'Mini Factory · AI software factory' },
      sub: { pt: 'Demonstração · multiagente · Claude Code, Antigravity, Ollama', en: 'Demo · multi-agent · Claude Code, Antigravity, Ollama' },
      text: { pt: 'Uma demonstração de que consigo orquestrar várias IAs automatizadas ao mesmo tempo: 23 agentes em terminais paralelos planejam, constroem e publicam sites e apps. O mesmo fluxo (branch por projeto, skills de agente e deploy automático) serve para outros usos.', en: 'A demo showing I can orchestrate many automated AIs at once: 23 agents in parallel terminals plan, build and ship websites and apps. The same workflow (a branch per project, agent skills and automatic deploys) applies to other uses.' },
      tags: ['Claude Code', 'Multiagente', 'Vercel'],
      imgs: [], pipeline: true, theme: { bg: '#120a2e', fg: '#f5f1ff', ac: '#8a63ff', ac2: '#3ddc97', strip: '#8a63ff' }, filter: 'none'
    }
  ];

  return { T, ACH, TECH };
})();
