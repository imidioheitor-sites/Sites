# Hotel da Fábrica (painel 3D público)

Página estática em `/painel/`. Lê só `estado.json` (mesma pasta), a cada 30 s. Sem chave, sem n8n.
**Público: nunca colocar nomes/telefones de leads, valores em R$ ou chaves no JSON.**

## Formato de `estado.json`
- `geradoEm` (ISO UTC), `fonte` ("maestri"), `resumo{agentesAtivos,rodandoAgora,execs24h,erros24h,sitesProntos}`
- `agentes[]`: `id` (infra=Maestro, seller, designer, coder, reacher, watchdog, verifier, posvenda), `nome`, `papel`,
  `estado` (work | think | idle | erro | wait), `rodando` (nº de terminais trabalhando), `execs24h`, `erros24h`,
  `fluxosAtivos`, `ultimaExec`, `avisos[]` (texto genérico, sem dados de lead), `fluxos[]` = terminais do Maestri
  (`id,nome,ativo,rodando,ultima,ultimoStatus,execs24h,erros24h`)
- `funil{}` (contagens), `atividade[]` (`{t:ms,agente,texto,status}`, texto genérico)

`publicar-estado.ps1` (no PC) valida e publica o JSON gerado pelo Maestro.

## Mundo 3D (aba padrão)
`mundo.js` (three.js local em `../vendor`): uma ilha por agente, um boneco por terminal, ligações pulsando com o Maestro.
Cor/animação seguem `estado` (work verde, erro vermelho piscando, idle azul). Clique numa ilha abre o detalhe.
