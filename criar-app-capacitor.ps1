# ==============================================================================
# Script para criar app React + Vite + Capacitor
# Execute este script no PowerShell APÓS instalar o Node.js (veja instruções abaixo)
# ==============================================================================

$ErrorActionPreference = "Stop"
$projetoNome = "MeuAppCapacitor"
$pastaProjeto = Join-Path -Path (Get-Location) -ChildPath $projetoNome

Write-Host "=== 1. Criando projeto Vite + React ===" -ForegroundColor Cyan
npm create vite@latest $projetoNome -- --template react

Write-Host "=== 2. Entrando na pasta do projeto ===" -ForegroundColor Cyan
Set-Location $pastaProjeto

Write-Host "=== 3. Instalando dependências do Vite/React ===" -ForegroundColor Cyan
npm install

Write-Host "=== 4. Instalando Capacitor (core + CLI) ===" -ForegroundColor Cyan
npm install @capacitor/core @capacitor/cli --save-dev

Write-Host "=== 5. Inicializando o Capacitor ===" -ForegroundColor Cyan
npx cap init

# Informe o nome do app e o ID do pacote (ex: com.empresa.meuapp) quando perguntado

Write-Host "=== 6. Build do projeto React (obrigatório antes de adicionar plataformas) ===" -ForegroundColor Cyan
npm run build

Write-Host "=== 7. Adicionando plataforma Android ===" -ForegroundColor Cyan
npx cap add android

# Opcional: iOS só pode ser adicionado em macOS
# npx cap add ios

Write-Host "=== 8. Sincronizando projeto web com Capacitor ===" -ForegroundColor Cyan
npx cap sync

Write-Host "=== 9. Abrindo no Android Studio ===" -ForegroundColor Cyan
npx cap open android

Write-Host "========================================================" -ForegroundColor Green
Write-Host "APP CRIADO COM SUCESSO!" -ForegroundColor Green
Write-Host "Local: $pastaProjeto" -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Green

Write-Host @'

PRÓXIMOS PASSOS SUGERIDOS:
- Para rodar no navegador (web):            npm run dev
- Para build de produção:                   npm run build
- Para sincronizar com o Android:           npx cap sync
- Para abrir no Android Studio:             npx cap open android
- Para instalar plugins nativos (ex: Camera):
    npm install @capacitor/camera
    npx cap sync

'@
