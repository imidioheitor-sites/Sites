# Painel antigo da fábrica (mudou para a Korva)

O painel agora fica em https://korva.higgsfield.app, com login e senha. Nesta pasta, `index.html` só leva para lá e
`sw.js` apaga a cópia antiga que o navegador guardava para abrir sem internet.

`estado.json` e `publicar-estado.ps1` continuam aqui porque o PC da fábrica ainda publica o arquivo.
**Público: nunca colocar nomes/telefones de leads, valores em R$ ou chaves no JSON.**

## Formato de `estado.json`
- `geradoEm` (ISO UTC), `fonte` ("maestri"), `resumo{agentesAtivos,rodandoAgora,execs24h,erros24h,sitesProntos}`
- `agentes[]`: `id` (infra=Maestro, seller, designer, coder, reacher, watchdog, verifier, posvenda), `nome`, `papel`,
  `estado` (work | think | idle | erro | wait), `rodando` (nº de terminais trabalhando), `execs24h`, `erros24h`,
  `fluxosAtivos`, `ultimaExec`, `avisos[]` (texto genérico, sem dados de lead), `fluxos[]` = terminais do Maestri
  (`id,nome,ativo,rodando,ultima,ultimoStatus,execs24h,erros24h`)
- `funil{}` (contagens), `atividade[]` (`{t:ms,agente,texto,status}`, texto genérico)

`publicar-estado.ps1` (no PC) valida e publica o JSON gerado pelo Maestro.
