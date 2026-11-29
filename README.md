# Kivo

O Kivo é um app de corrida em desenvolvimento, feito para ajudar corredores a encontrar provas, acompanhar treinos e organizar metas. Este repositório contém um protótipo mobile construído com React, Vite e Capacitor, com projeto Android incluído.

> **Estado atual:** a interface demonstra os principais fluxos do produto. Login, perfil, histórico, metas e treinos ainda não estão ligados a um backend e não devem ser usados como serviços reais. A busca de provas funciona com dados demonstrativos ou com um provedor configurado.

## O que você encontra

- Onboarding e perfil de corredor demonstrativos.
- Busca de provas por cidade, distância, data, tipo e preço.
- Resultados de demonstração ou integração opcional com Ticketmaster e um agregador de eventos.
- Telas conceituais para treinos, metas, estatísticas, provas e conquistas.
- Leitura pontual da localização durante o treino, após ação do usuário.
- Projeto Android com Capacitor.

## Tecnologias

- React
- Vite
- Capacitor 8
- Android Gradle

## Executar localmente

Requisitos: Node.js e npm. Para compilar ou executar a versão Android, instale também o Android Studio e o Android SDK.

```bash
cd MeuAppCapacitor
npm ci
npm run dev
```

O Vite mostrará o endereço local para abrir no navegador.

### Comandos disponíveis

Execute dentro de `MeuAppCapacitor`:

| Comando | Ação |
| --- | --- |
| `npm run dev` | Inicia o servidor local do Vite |
| `npm run build` | Gera o build web em `dist/` |
| `npm run preview` | Serve localmente o build gerado |
| `npm run lint` | Analisa o código com ESLint |

## Executar no Android

Depois de instalar as dependências:

```bash
cd MeuAppCapacitor
npm run build
npx cap sync android
npx cap open android
```

O último comando abre o projeto no Android Studio. Para executar em um emulador ou dispositivo, use os controles do Android Studio. Os arquivos gerados do build e a configuração local do SDK não são versionados.

## Busca de provas

Sem configuração, o app apresenta eventos de demonstração. Para configurar um provedor, copie `MeuAppCapacitor/.env.example` para `MeuAppCapacitor/.env.local` e preencha uma das opções:

```dotenv
VITE_TICKETMASTER_API_KEY=
VITE_RACE_EVENTS_API_URL=
```

- `VITE_TICKETMASTER_API_KEY`: consulta a API Ticketmaster Discovery.
- `VITE_RACE_EVENTS_API_URL`: endpoint HTTPS de um agregador próprio. Ele recebe parâmetros de busca como cidade, raio, distância, tipo, preço e período, e deve responder com uma lista de eventos (`{ "events": [...] }`).

**Atenção:** variáveis `VITE_*` são incluídas no bundle web e podem ser extraídas do app. Não coloque segredos ou credenciais privadas nelas. Restrinja chaves públicas por origem/uso e quota; para credenciais privadas, faça as chamadas por um backend.

## Estrutura

```text
.
├── README.md
├── SEGURANCA_E_PRIVACIDADE.md
└── MeuAppCapacitor/
    ├── src/                 # Aplicação React e componentes
    ├── android/             # Projeto nativo Android
    ├── public/              # Arquivos estáticos
    ├── package.json
    └── capacitor.config.json
```

## Segurança e privacidade

Consulte [SEGURANCA_E_PRIVACIDADE.md](SEGURANCA_E_PRIVACIDADE.md) para o inventário de dados observado no código, os controles atuais e as pendências antes de um lançamento. O app ainda não implementa autenticação real, armazenamento de contas, exportação/exclusão de dados ou backend.

## Contribuições

Sugestões e correções são bem-vindas por meio de Issues e Pull Requests. Ao propor mudanças, descreva o comportamento esperado e inclua imagens ou passos para reproduzir alterações visuais e funcionais.
