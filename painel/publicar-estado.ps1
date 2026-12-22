# Publica o estado real dos agentes no GitHub Pages (pasta /painel/ da branch gh-pages).
# Uso: .\publicar-estado.ps1 -Origem "C:\Contexto Mini Factory\painel-estado.json"
param([string]$Origem="C:\Contexto Mini Factory\painel-estado.json",[string]$Clone="$env:TEMP\sites-pages")
$ErrorActionPreference='Stop'
$txt=Get-Content $Origem -Raw -Encoding UTF8
$j=$txt|ConvertFrom-Json
if(-not $j.agentes -or -not $j.geradoEm){throw 'JSON sem agentes/geradoEm'}
# trava de privacidade: telefone, R$, chaves
if($txt -match '\+?\d[\d\s\-\(\)]{9,}\d|R\$\s*\d|sk-[A-Za-z0-9]{10,}|api[_-]?key'){throw 'O JSON parece ter telefone, valor ou chave. Abortado.'}
if(-not (Test-Path $Clone)){git clone --branch gh-pages --single-branch https://github.com/imidioheitor-sites/Sites.git $Clone}
git -C $Clone pull -q --ff-only origin gh-pages
$j.fonte='maestri'
$j|ConvertTo-Json -Depth 8|Set-Content "$Clone\painel\estado.json" -Encoding UTF8
git -C $Clone add painel/estado.json
git -C $Clone diff --cached --quiet; if($LASTEXITCODE -eq 0){'sem mudanças';exit}
git -C $Clone commit -q -m "painel: estado dos agentes $($j.geradoEm)"
git -C $Clone push -q origin gh-pages
