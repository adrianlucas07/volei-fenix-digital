# Vôlei Fênix — primeiro protótipo

Este é o primeiro esqueleto visual de um site responsivo com estrutura de PWA (aplicativo web instalável).

## O que já funciona
- Interface responsiva com identidade preto, azul-escuro e dourado.
- Navegação por seções.
- Manifesto PWA e service worker para cache básico/offline.
- Botão de instalação quando o navegador oferece suporte.
- Formulário de interesse que pode abrir uma conversa no WhatsApp.

## O que ainda é demonstração
Agenda, elenco e notícias usam conteúdo ilustrativo. Ainda não existe banco de dados, login, painel administrativo ou envio privado de comunicados. O formulário não armazena dados; ele prepara uma mensagem para o WhatsApp depois de configurado.

## Antes de publicar
1. Abra `app.js` e configure `WHATSAPP_NUMBER` com o número oficial no formato internacional, apenas números (ex.: `5571999999999`).
2. Substitua os conteúdos ilustrativos por informações aprovadas pelo projeto.
3. Adicione ícones PNG reais `assets/icon-192.png` e `assets/icon-512.png` para a instalação PWA ficar completa.
4. Faça testes em celular e computador.
5. Para instalação PWA, publique em HTTPS.

## Testar localmente
A forma simples é usar um servidor local (não abrir o HTML diretamente como arquivo). Com Python instalado:
```bash
python -m http.server 8000
```
Depois abra `http://localhost:8000`.

## Publicação gratuita
Pode ser hospedado em serviços com plano gratuito, como GitHub Pages ou Firebase Hosting, respeitando os limites e condições vigentes. Para recursos de backend, autenticação e banco de dados, integrar Supabase ou Firebase numa próxima etapa.

## Próximas etapas de desenvolvimento
1. Criar identidade definitiva e ícones do aplicativo.
2. Definir perfis e permissões (público, atleta/responsável, professor/admin).
3. Integrar banco de dados e autenticação.
4. Criar painel administrativo.
5. Implementar comunicados privados com regras de acesso.
6. Revisar privacidade, consentimentos e LGPD antes de cadastrar menores.
