## Monetização Free e Pro

O Kivo deve resolver treino livre, descoberta de provas em lista e privacidade no plano Free. O Pro destrava mapa de provas, preparação avançada, calendário sem limite, widgets, integrações e personalização do compartilhamento. A zona de privacidade continua disponível para todos.

No protótipo, os gatilhos contextuais implementados são segunda prova ativa, seleção de treino intervalado, abertura do mapa e escolha de um modelo premium de compartilhamento. O paywall apresenta os preços sugeridos e informa que a compra ainda não está conectada. Não existe upgrade simulado.

Preços de referência: R$ 14,90 por mês ou R$ 99,90 por ano, com sete dias de teste no anual e três no mensal, quando elegíveis na loja. O anual equivale a R$ 8,33 por mês (R$ 99,90 ÷ 12) e representa aproximadamente 44% de economia frente a doze mensalidades. O preço e a duração do trial devem vir da configuração do Google Play/RevenueCat antes do lançamento.

## Entitlement e segurança

A tela usa Free como padrão e persiste localmente a lista de provas apenas para demonstrar o limite. Isso não concede nem protege uma assinatura. O app ainda não tem Firebase Authentication, Firestore nem RevenueCat configurados.

Para produção:

1. Criar os produtos mensal/anual no Google Play Console e associá-los ao RevenueCat; validar os preços e as ofertas de trial exibidos pela loja.
2. Receber webhooks do RevenueCat em uma Cloud Function autenticada por segredo, validar o evento e atualizar `users/{uid}.subscriptionTier`, `entitlementActive`, `expiresAt` e `updatedAt`. O cliente não pode escrever esses campos.
3. As regras do Firestore devem permitir que a pessoa leia seus próprios dados e impedir escrita direta em campos de assinatura. Cloud Functions devem ser a autoridade para operações com limites, com contadores atualizados em transação; não confiar em contagem calculada só pelo cliente.
4. Validar o entitlement na inicialização e após compra/restauração. Tratar cancelamento, expiração, período de carência, reembolso, chargeback e troca de plano. O cache offline deve expirar e nunca transformar uma assinatura vencida em Pro permanente.
5. Separar métricas de conversão de dados de treino. Não enviar coordenadas GPS, rotas, nome ou e-mail em eventos de paywall. Respeitar o consentimento do Analytics.
6. No Google Play Console, fornecer conta de avaliação ou instruções de acesso Pro e configurar License Testing para revisão.

## Limites propostos

| Área | Free | Pro |
| --- | --- | --- |
| Busca de provas | Busca por filtros e lista | Lista, mapa e alertas de novas provas |
| Calendário | Uma prova ativa; lembrete D-1 | Provas ilimitadas, widget e lembretes D-30/D-7/D-1/no dia |
| Checklist | Modelo padrão | Personalizado por distância e clima |
| Treino | Corrida livre ilimitada e métricas básicas | Intervalos, metas em tempo real e splits detalhados |
| Metas | Uma meta semanal | Metas ligadas à prova e histórico completo |
| Relógios | Sem sincronização avançada | Health Connect / Apple Health, conforme plataforma |
| Compartilhamento | Um card Kivo e zona de privacidade | Templates, foto/rota, cores e opção sem marca |
| Comunidade | Medalhas básicas e amigos | Desafios temáticos, ligas e benefícios em desafios físicos |

A busca, o treino livre, os dados pessoais e a zona de privacidade não devem ser bloqueados para pressionar a compra. Mostrar o paywall apenas após uma ação que pede um benefício Pro, com saída clara para continuar no Free.
