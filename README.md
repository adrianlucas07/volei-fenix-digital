# Vôlei Fênix Digital

Projeto do site institucional e da área Digital do Vôlei Fênix, publicado no Cloudflare Pages.

## Estrutura pública
- `/` — site institucional.
- `/digital/` — portal Vôlei Fênix Digital.
- `/digital/desafios.html` — central de desafios.
- `/digital/desafios/` — Fênix Arena.

## PWA
O projeto está preparado como Progressive Web App (PWA):
- Manifesto em `manifest.webmanifest`, com escopo na raiz do domínio.
- Ícones de instalação em `assets/icon-192.png`, `assets/icon-512.png` e `assets/icon-maskable-512.png`.
- Registro do service worker em `pwa.js`.
- Cache inicial das páginas principais, jogos e imagens em `sw.js`.
- Estratégia de navegação online primeiro e fallback para conteúdo em cache quando estiver offline.
- Botão de instalação com suporte ao prompt nativo do navegador e instruções para instalação manual.

## Publicação no Cloudflare Pages
1. Envie todos os arquivos e pastas deste projeto para a raiz do repositório GitHub, mantendo a estrutura.
2. Faça commit na branch de produção (`main`, se essa for a branch configurada no Cloudflare Pages).
3. Aguarde o deployment ficar concluído no Cloudflare Pages.
4. Acesse `https://volei-fenix-digital.pages.dev/` em HTTPS.
5. No Android, abra pelo Chrome e use o botão **Instalar aplicativo** ou o menu do navegador > **Instalar app**.
6. No iPhone/iPad, abra no Safari, toque em Compartilhar e escolha **Adicionar à Tela de Início**.

## Atualizações e modo offline
Quando houver uma nova versão do site, o service worker utilizará um novo nome de cache e substituirá o cache anterior na ativação. A primeira visita precisa de internet para baixar os arquivos. Recursos externos, como fontes hospedadas por terceiros e funcionalidades que dependam de conexão, podem não estar disponíveis offline.

## Observações
- A PWA é o mesmo site adaptado para instalação; não é um APK e não exige publicação na Play Store.
- O funcionamento offline depende de cada conteúdo ter sido visitado ou incluído no cache. Conteúdo dinâmico ou remoto continua dependendo de conexão.
- O projeto não implementa contas, sincronização de progresso entre aparelhos ou ranking online.
