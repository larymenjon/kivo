# 🚀 Como criar um app React + Vite + Capacitor

## 1. Pré-requisito: Instalar o Node.js

O Node.js não está instalado nesta máquina. Você precisa instalá-lo antes de criar o projeto.

### Opção A – Download direto (recomendado)
1. Acesse: https://nodejs.org/
2. Baixe a versão **LTS** (indicada como "Recommended for Most Users").
3. Execute o instalador `.msi` e siga as telas (Next → Next → Install).
4. **Reinicie o terminal/PowerShell** após a instalação para o `node` e `npm` serem reconhecidos.
5. Verifique a instalação:
   ```powershell
   node --version
   npm --version
   ```

### Opção B – Via winget (se funcionar)
```powershell
winget install OpenJS.NodeJS -s winget --accept-package-agreements --accept-source-agreements
```

> Se o winget falhar (como aconteceu nesta máquina), use a Opção A.

---

## 2. Criar o projeto

Com o Node.js instalado, execute o script preparado:

```powershell
# No diretório f:\UnityProjects\Kivo
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\criar-app-capacitor.ps1
```

O script fará automaticamente:
1. Criar projeto Vite com template React (`npm create vite@latest`)
2. Instalar dependências (`npm install`)
3. Instalar Capacitor (`@capacitor/core` + `@capacitor/cli`)
4. Inicializar o Capacitor (`npx cap init`) — você deverá informar o **nome do app** e o **ID do pacote** (ex: `com.empresa.meuapp`)
5. Build do projeto React (`npm run build`)
6. Adicionar plataforma Android (`npx cap add android`)
7. Sincronizar (`npx cap sync`)
8. Abrir no Android Studio (`npx cap open android`)

> ⚠️ **iOS:** só pode ser adicionado em macOS (`npx cap add ios`). No Windows, apenas Android é suportado.

---

## 3. Comandos úteis após a criação

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Roda o app no navegador (modo desenvolvimento) |
| `npm run build` | Gera o build de produção na pasta `dist/` |
| `npx cap sync` | Sincroniza o código web com o projeto nativo Android |
| `npx cap open android` | Abre o projeto no Android Studio |
| `npx cap add ios` | Adiciona plataforma iOS (apenas macOS) |

---

## 4. Adicionar plugins nativos do Capacitor

Exemplo – Camera:

```powershell
npm install @capacitor/camera
npx cap sync
npx cap open android
```

Lista de plugins oficiais comuns:
- `@capacitor/camera`
- `@capacitor/geolocation`
- `@capacitor/storage`
- `@capacitor/network`
- `@capacitor/haptics`
- `@capacitor/device`
- `@capacitor/splash-screen`
- `@capacitor/status-bar`

---

## 5. Estrutura final do projeto

```
f:\UnityProjects\Kivo\
├── MeuAppCapacitor\          # Projeto React + Vite + Capacitor
│   ├── src\
│   ├── android\              # Projeto nativo Android (gerado pelo Capacitor)
│   ├── capacitor.config.ts   # Configuração do Capacitor
│   ├── package.json
│   └── vite.config.ts
├── criar-app-capacitor.ps1   # Script de automação
└── INSTRUCOES.md             # Este arquivo
```

---

## Problemas comuns

- **`node` não reconhecido:** Reinicie o PowerShell após instalar o Node.js.
- **Erro de execução de scripts:** Execute `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`.
- **Android Studio não encontrado:** Instale o Android Studio e configure a variável de ambiente `ANDROID_HOME` apontando para o Android SDK.
