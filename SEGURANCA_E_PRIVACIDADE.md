# Segurança, privacidade e LGPD do Kivo

**Escopo desta revisão:** snapshot do repositório em 29/11/2026. Isto descreve o comportamento observável no código presente; não é parecer jurídico, RIPD concluído nem evidência de segurança de serviços externos. O produto ainda é um protótipo React/Vite/Capacitor e não há backend implementado.

## Inventário observado (data mapping)

| Dado | Coleta e uso observados | Destino / compartilhamento observado | Base legal possível (validar com jurídico) | Retenção observada |
|---|---|---|---|---|
| Cidade digitada no perfil ou busca, filtros de raio, distância, tipo, preço e datas | Inseridos manualmente; a busca de eventos usa esses valores | Se `VITE_RACE_EVENTS_API_URL` estiver configurada, cidade e filtros vão como query string ao endpoint. Senão, se `VITE_TICKETMASTER_API_KEY` estiver configurada, cidade/raio vão à Discovery API da Ticketmaster. Sem configuração, usa dados de demonstração. | Procedimentos preliminares/execução de contrato podem ser aplicáveis a uma busca solicitada pelo usuário; confirmar finalidade, controlador e provedor. | Estado em memória da tela; nenhuma persistência própria observada. Logs e retenção dos provedores não foram auditados. |
| Localização precisa do dispositivo | Somente após toque em “Atualizar localização” durante o treino; usa `navigator.geolocation.getCurrentPosition` com alta precisão | Exibida com 3 casas decimais no estado React da tela. Não é enviada a uma API pelo código observado. O sistema operacional/provedor de localização pode processá-la. | Consentimento específico e destacado pode ser necessário para localização precisa; avaliar também execução do serviço solicitado e regras aplicáveis. | Estado em memória; não existe gravação contínua ou histórico GPS implementado. |
| E-mail e senha | Campos visuais na tela de login; nenhum envio ou autenticação implementados | Nenhum destino no código atual | Não há tratamento de autenticação real a classificar neste protótipo. Em produção, execução de contrato e medidas pré-contratuais podem ser aplicáveis; marketing exige análise e escolha própria. | Não há armazenamento observado. |
| Nome, perfil de corrida, metas e estatísticas | Conteúdo demonstrativo fixo na interface. A cidade é editável; demais dados de perfil não são enviados nem salvos. | Apenas renderização local | Sem tratamento real persistente observado. Para serviço futuro, definir finalidade e base antes de lançar. | Dados demonstrativos ou estado em memória. |
| Eventos, coordenadas de eventos, imagens, URLs e preços | Recebidos da fonte configurada ou fornecidos como demonstração | Imagens e mapas podem ser carregados de URLs de terceiros. Um iframe OpenStreetMap é exibido quando há coordenadas; Google Maps abre externamente por ação do usuário. Ticketmaster recebe chave em query string se configurada no cliente. | A definir conforme a fonte, finalidade, transparência e contratos com operadores. | Cache do navegador/WebView e retenção do provedor não foram determinados. |
| Métricas de uso e metadados do app/dispositivo (Firebase Analytics) | SDK Web: coleta desativada até a pessoa ativá-la em Perfil → Configurações → Privacidade; o código não registra eventos personalizados nem envia coordenadas GPS. SDK Android incluído com coleta nativa desativada no Manifest; o controle visual atual ainda não habilita/desabilita o SDK nativo. | Firebase/Google Analytics, usando a configuração pública do projeto Kivo | Consentimento explícito implementado como padrão técnico; validar base legal, texto e configuração do Google Analytics com jurídico/privacidade. | Definir e conferir no console do Analytics; não foi verificado nesta revisão. |
| Cartão, CPF, CNH, contatos, biometria e tokens | Não há coleta ou integração implementada no repositório revisado | Nenhum destino implementado | Não aplicável ao comportamento observado. | Não aplicável. |

**Não inferir ausência operacional:** logs de rede, telemetria do sistema operacional, provedores de eventos/mapas, hospedagem e ferramentas de build não estão todos sob controle deste repositório. Antes de publicar, confirmar comportamento real e contratos de cada fornecedor.

## Controles presentes após esta revisão

- Android desativa backup automático e tráfego em claro; a configuração de segurança da rede aceita autoridades certificadoras do sistema.
- Firebase Android está configurado para com.azaria.kivo; Analytics nativo vem desligado por padrão até integrar o consentimento do app com o SDK Android.
- A política de conteúdo web restringe scripts ao próprio app, bloqueia objetos e formulários externos, permite rede apenas por HTTPS, e limita frames ao OpenStreetMap.
- FileProvider deixou de expor caminhos arbitrários de armazenamento externo; apenas cache permanece compartilhável.
- O manifesto declara apenas `INTERNET`; não há permissões de GPS em segundo plano, câmera ou contatos. GPS em primeiro plano é solicitado sob demanda pelo navegador.
- Nenhum token, sessão, chave privada ou dado sensível é persistido pelo código de aplicação observado.
- A preferência de idioma é salva no `localStorage` do dispositivo. O feed, perfis, comentários e trajetos das telas novas são dados estáticos de demonstração; não representam rotas GPS de usuários nem são publicados em um servidor.
- A configuração do Firebase Web é pública e identifica o projeto; Firebase Analytics só inicia após ativação explícita nas configurações. A preferência de consentimento também fica no `localStorage` e pode ser revogada no mesmo controle.

## Lacunas para produção

1. **Backend e identidade:** implementar autenticação real (OIDC/OAuth com provedor confiável ou solução equivalente), sessões curtas e renovação segura; nunca tratar o botão demonstrativo de login como autenticação. Fazer autorização por recurso/usuário no servidor e validar ownership em toda consulta e mutação (IDOR). Acrescentar MFA/reauth para operações sensíveis.
2. **Segredos e integrações:** `VITE_*` é incorporado no bundle web e pode ser extraído do APK. Não colocar segredo de Ticketmaster ou chave privada nesse ambiente. Mover chamadas autenticadas para backend ou usar credencial pública restrita e quotas limitadas. Validar domínios de endpoint e URLs de imagens/registro retornadas pelo agregador.
3. **TLS/pinning:** o app Android bloqueia HTTP sem criptografia, mas certificate pinning não foi configurado. Não é seguro inventar pins sem hostname, cadeia e plano de rotação. Definir domínios de produção, arquitetura de pin de backup e mecanismo de atualização antes de adotar pinning. Validar TLS também na hospedagem e no backend.
4. **Dados e retenção:** não há banco local/servidor nem rotina de expurgo a verificar. Definir prazos por categoria, exclusão de conta, anonimização de trajetos e retenções legais no backend; não reter coordenadas detalhadas além do necessário.
5. **Direitos LGPD:** não há telas funcionais de acesso/exportação, correção, exclusão/revogação, aviso de privacidade ou contato do encarregado. Implementar no app e backend antes de alegar atendimento self-service. Identificar controlador, encarregado/canal e operadores.
6. **Criptografia em repouso:** não existe banco de dados no protótipo. Ao adicionar armazenamento, minimizar dados; guardar credenciais em Keychain/Keystore via plugin mantido e avaliar criptografia do banco/backup com gestão de chaves apropriada.
7. **Build e cadeia de suprimentos:** release Android está com `minifyEnabled false`; R8/obfuscation ainda não está ativo. Revisar dependências com SCA, configurar assinatura e segredos fora do repositório, e executar SAST/DAST e teste de intrusão antes do lançamento. Detecção de root/jailbreak é defesa complementar, nunca controle de autorização.
8. **Privacidade e lojas:** elaborar aviso de privacidade com finalidades, bases legais, compartilhamentos, retenção e direitos; documentar consentimentos separados quando necessários. Preencher declarações das lojas após instrumentar telemetria e integrações reais. Avaliar e produzir RIPD para localização/tratamento de risco elevado com responsável jurídico/privacidade.
9. **Compartilhamento de trajetos:** quando o feed e a publicação forem ligados a dados reais, tornar o escopo de público explícito e aplicar ocultação do início/fim no servidor antes de exibir ou exportar qualquer coordenada. O seletor de privacidade atual é apenas demonstrativo e não processa um trajeto real.
10. **Firebase:** restringir a API key pelas APIs e domínios de produção aplicáveis; publicar/validar regras de Firebase, App Check e retenção antes de conectar Authentication, Firestore ou Storage. A chave web não autoriza acesso a dados por si só; regras e App Check são controles essenciais.

## Próximas decisões de produto necessárias

- Escolher backend, hospedagem, provedor de identidade, mapas e agregador; registrar contratos, regiões, suboperadores e retenção.
- Definir se o treino terá rastreamento em background. Hoje não tem; se entrar, adicionar explicação just-in-time e permissão mínima, além de controles de pausa e exclusão.
- Definir prazos e exceções legais por classe de dados, canal do encarregado e fluxo de exclusão/exportação.
- O pacote Android `com.azaria.kivo` corresponde ao Firebase; revisar o nome de exibição genérico antes de gerar release.

## Evidência técnica

Fontes principais: `MeuAppCapacitor/src/services/raceService.js`, `src/components/RunnerProfile.jsx`, `src/components/LoginScreen.jsx`, `src/components/FeatureScreens.jsx` (localização), `android/app/src/main/AndroidManifest.xml`, `android/app/build.gradle` e `MeuAppCapacitor/index.html`.

Uma revisão estática do repositório não demonstra que um servidor, fornecedor ou APK publicado esteja configurado como descrito. A matriz deve ser atualizada quando funcionalidades ou SDKs forem adicionados.
