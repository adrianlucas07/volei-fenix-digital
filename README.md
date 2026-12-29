# Vôlei Fênix Digital

Site institucional e área Digital do Vôlei Fênix. Esta versão mantém o site principal e os três desafios; o Fênix Arena foi removido do pacote.

## O que esta versão inclui

- Quiz do Vôlei, Desafio da Arbitragem e Qual é o Fundamento?.
- 10 perguntas diárias por atleta em cada jogo (30 no total por dia), selecionadas de bancos com 30 questões por jogo.
- Conta individual com nome e senha; as senhas são armazenadas como hash PBKDF2 com salt individual.
- Ranking geral público, com pontuação compartilhada entre todos os atletas.
- Histórico por jogo, pontos acumulados, melhor pontuação e sequência diária.
- Bônus de 20 pontos ao concluir os três jogos no mesmo dia.
- Medalhas por sequências de 7, 30 e 100 dias.
- Dia de jogo calculado pelo fuso `America/Sao_Paulo`.
- Validação das respostas e pontuação no servidor (Cloudflare Pages Functions), não no navegador.

## Estrutura relevante

- `/` — site institucional.
- `/digital/` — portal Vôlei Fênix Digital.
- `/digital/desafios.html` — central dos três jogos.
- `/functions/api/[[path]].js` — API de cadastro, login, perguntas diárias, respostas, histórico e ranking.
- `/cloudflare/schema.sql` — estrutura do banco D1.

## Configuração obrigatória do Cloudflare (uma única vez)

A pasta do projeto pode ser enviada ao GitHub de uma vez, mas o ranking online só funciona depois que o banco D1 e as variáveis forem vinculados ao projeto Cloudflare Pages.

### 1. Criar o banco D1

No painel Cloudflare:
1. Abra **Workers & Pages → D1 SQL Database** (ou **Storage & databases → D1**).
2. Crie um banco chamado `volei-fenix-digital`.
3. Abra o banco, entre em **Console** e execute todo o conteúdo do arquivo `cloudflare/schema.sql`.

Alternativa pelo terminal, se você já usa Wrangler:

```bash
npx wrangler d1 create volei-fenix-digital
npx wrangler d1 execute volei-fenix-digital --remote --file=cloudflare/schema.sql
```

Se usar o terminal, confirme que o comando de criação terminou e que o banco está selecionado antes de executar o SQL.

Se você já havia criado o banco D1 usando o pacote anterior (que ainda incluía o jogo Monte a Formação), execute também o arquivo `cloudflare/migrate-remove-formacao.sql` no Console do D1. Ele preserva os registros dos outros três jogos e remove a opção antiga da restrição da tabela. Se ainda não criou o banco, basta usar o `schema.sql` atualizado e ignorar essa migração.

### 2. Vincular o D1 ao Pages

1. Abra **Workers & Pages → seu projeto Pages**.
2. Vá em **Settings → Functions → D1 database bindings**.
3. Adicione uma vinculação com:
   - Variable name: `DB`
   - D1 database: `volei-fenix-digital`
4. Salve. Faça a vinculação no ambiente **Production** (e também em Preview se quiser testar previews).

### 3. Criar o segredo de autenticação

1. Em **Settings → Variables and Secrets**, adicione um secret chamado `AUTH_SECRET`.
2. Use uma chave aleatória longa (pelo menos 32 bytes). Não use uma senha pessoal nem compartilhe esse valor.
3. Configure em Production e, se usar, em Preview.

Se tiver um terminal com OpenSSL, pode gerar uma chave com:

```bash
openssl rand -hex 32
```

### 4. Publicar

1. Extraia o ZIP e envie **todo o conteúdo da pasta `volei-fenix-digital-main`** para a raiz do repositório GitHub, mantendo a pasta `functions` e a pasta `cloudflare`.
2. Faça commit/push na branch conectada ao Cloudflare Pages.
3. Aguarde o novo deployment terminar.
4. Abra `/digital/desafios.html`, crie uma conta e teste os três jogos.
5. Abra o ranking em uma janela anônima para confirmar que a classificação é pública.

O Pages precisa reconhecer a pasta `functions` na raiz do projeto. Não mova `functions` para dentro de `digital`.

## Regras de pontuação

- Cada resposta correta vale 10 pontos; resposta incorreta vale zero.
- Cada jogo permite concluir apenas 10 perguntas por dia por conta.
- As perguntas do dia ficam fixas para aquela conta e jogo; atualizar a página não reinicia a tentativa.
- Ao concluir pelo menos um jogo no dia, a sequência diária é atualizada.
- Ao concluir os três jogos no mesmo dia, a conta recebe 20 pontos extras uma única vez naquele dia.
- Medalhas de sequência são concedidas ao alcançar 7, 30 e 100 dias consecutivos.
- O ranking ordena por pontos acumulados e usa a maior sequência como critério de desempate.

## Observações importantes

- O login usa nome e senha; não há e-mail de recuperação nesta versão. Oriente os atletas a guardar a senha com segurança.
- Pontos antigos salvos somente no `localStorage` do navegador não são migrados para o ranking online.
- Os desafios exigem conexão com a internet para autenticação, validação e sincronização. O site institucional continua com seu funcionamento/PWA habitual.
- A pontuação é validada pela API. Não edite os dados do banco manualmente para ajustar resultados sem um procedimento administrativo.
- Esta entrega não altera o site institucional além da atualização do cache do service worker, e não inclui o Fênix Arena.
