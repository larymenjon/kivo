# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Busca de corridas e mapas

A busca é atualizada automaticamente quando a cidade muda. Para resultados reais, copie `.env.example` para `.env.local` e configure uma das fontes:

- `VITE_TICKETMASTER_API_KEY`: ativa a busca de eventos da Ticketmaster por cidade e raio. Restrinja a chave e a cota no painel do provedor; em produção, prefira fazer esta chamada por um serviço backend.
- `VITE_RACE_EVENTS_API_URL`: endpoint de um agregador próprio que pode combinar organizadores e plataformas de corrida. Ele recebe `city`, `radiusKm`, `distance`, `type`, `period`, `maxPrice`, `startDate` e `endDate` como parâmetros de consulta e deve responder `{ "events": [...] }`. Cada evento usa `id`, `name`, `date` (AAAA-MM-DD), `time`, `venue`, `city`, `state`, `distance`, `type`, `price`, `registrationUrl`, `image`, `latitude` e `longitude`.

Sem uma fonte configurada, a interface usa exemplos de demonstração. Os links do Google Maps abrem busca ou rota sem precisar de chave, conforme a documentação oficial de [Maps URLs](https://developers.google.com/maps/documentation/urls/get-started). Quando um evento vier com coordenadas, a tela de mapa mostra o mapa incorporado do OpenStreetMap.
