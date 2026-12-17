# Finance · App

Interface web do Finance: painel, transações, contas, cartões, metas, orçamentos,
agendados, relatórios e workspace compartilhado.

**Stack:** Next 16, React, Tailwind CSS, next-auth v5, TanStack Query, socket.io.

A API fica no projeto [`finance-api`](https://github.com/IdenilsonSantos/finance-api).
**Para instalar o Finance no seu servidor ou no seu PC, siga o README de lá** (seção "Instalar"):
ele sobe a API, este app, o banco e o backup com Docker Compose.

## Rodar em desenvolvimento

```bash
npm install
# API rodando em http://localhost:3001 (veja finance-api)
npm run dev        # http://localhost:3000
```

| Variável | Para quê |
|---|---|
| `API_URL` | Endereço da API visto pelo servidor do Next. Padrão `http://localhost:3001/api` |
| `NEXT_PUBLIC_API_URL` | Endereço da API visto pelo navegador. Padrão `http://localhost:3001/api`; pode ser relativo (`/backend/api`) |
| `NEXT_PUBLIC_SOCKET_URL` | Origem do socket das notificações. Padrão: a origem de `NEXT_PUBLIC_API_URL`; vazio = mesmo site |
| `NEXT_PUBLIC_SOCKET_PATH` | Caminho do socket.io. Padrão `/socket.io` |
| `AUTH_SECRET` | Segredo do next-auth (`openssl rand -hex 32`) |

As variáveis `NEXT_PUBLIC_*` entram no build. A imagem Docker é gerada com
`NEXT_PUBLIC_API_URL=/backend/api` e `NEXT_PUBLIC_SOCKET_PATH=/backend/socket.io`, por isso
funciona em qualquer endereço atrás do Caddy do compose.

## Imagem

O workflow `Image` publica `ghcr.io/idenilsonsantos/finance-app` para amd64 e arm64 a cada push
na `main` (`latest`) e a cada tag `v*`.

```bash
docker build -t finance-app .
```
