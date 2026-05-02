# Projeto API Node.js

API RESTful construída com **Node.js + Express + TypeScript + MongoDB (Mongoose)** com autenticação via **JWT**.

---

## Tecnologias

| Tecnologia | Versão |
|---|---|
| Node.js | >= 18 |
| TypeScript | ^5.5 |
| Express | ^4.19 |
| Mongoose | ^8.x |
| bcrypt | ^5.x |
| jsonwebtoken | ^9.x |
| dotenv | ^16.x |
| cors | ^2.x |

---

## Pré-requisitos

- Node.js >= 18
- Conta gratuita no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (M0 Free Tier)

---

## Configuração do MongoDB Atlas

1. Crie uma conta em [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Crie um projeto e clique em **"Create a deployment"** → selecione **M0 Free**
3. Em **Security > Database Access**: crie um usuário e defina uma senha
4. Em **Security > Network Access**: adicione `0.0.0.0/0` (qualquer IP) ou o IP da sua máquina
5. Em **Database > Connect > Drivers**: copie a connection string no formato:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<database>?appName=Cluster0
   ```

---

## Variáveis de Ambiente

Copie `.env.example` para `.env` e preencha os valores:

```bash
cp .env.example .env
```

| Variável | Descrição | Exemplo |
|---|---|---|
| `PORT` | Porta da aplicação | `3000` |
| `MONGODB_URI` | Connection string do MongoDB Atlas | `mongodb+srv://user:pass@cluster...` |
| `JWT_SECRET` | Chave secreta para assinar JWT | string aleatória longa |
| `JWT_EXPIRES_IN` | Tempo de expiração do token | `7d`, `1h`, `30m` |

---

## Instalação e execução

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento (hot reload)
npm run dev

# Build para produção
npm run build

# Rodar build de produção
npm start
```

Na primeira execução o **seed** é executado automaticamente e cria:
- Usuário admin: `admin@admin.com` / `Admin@123`
- 5 produtos de exemplo

---

## Autenticação

Todas as rotas (exceto `/auth/token`) exigem o header:

```
Authorization: Bearer <token>
```

### Obter token

```
POST /auth/token
```

**Body:**
```json
{
  "email": "admin@admin.com",
  "password": "Admin@123"
}
```

**Resposta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": "7d"
}
```

---

## Endpoints

### Health Check

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Status da API |

---

### Usuários — `/usuarios`

> Todas as rotas exigem JWT.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/usuarios` | Lista todos os usuários |
| GET | `/usuarios/:id` | Busca usuário por ID |
| POST | `/usuarios` | Cria novo usuário |
| PUT | `/usuarios/:id` | Atualiza usuário |
| DELETE | `/usuarios/:id` | Remove usuário |

**POST / PUT — campos disponíveis:**

```json
{
  "nome": "João Silva",
  "email": "joao@email.com",
  "senha": "Senha@123",
  "role": "user",
  "ativo": true
}
```

| Campo | Tipo | Obrigatório | Valores |
|---|---|---|---|
| `nome` | string | sim (POST) | — |
| `email` | string | sim (POST) | único |
| `senha` | string | sim (POST) | será armazenada com hash bcrypt |
| `role` | string | não | `admin` \| `user` (padrão: `user`) |
| `ativo` | boolean | não | padrão: `true` |

---

### Produtos — `/produtos`

> Todas as rotas exigem JWT.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/:id` | Busca produto por ID |
| POST | `/produtos` | Cria novo produto |
| PUT | `/produtos/:id` | Atualiza produto |
| DELETE | `/produtos/:id` | Remove produto |

**POST / PUT — campos disponíveis:**

```json
{
  "nome": "Produto Exemplo",
  "preco": 299.99,
  "image": "produto.jpg",
  "descricao": "Descrição do produto",
  "categoria": "Eletrônicos",
  "status": "ativo"
}
```

| Campo | Tipo | Obrigatório | Valores |
|---|---|---|---|
| `nome` | string | sim | — |
| `preco` | number | sim | >= 0 |
| `image` | string | não | — |
| `descricao` | string | sim | — |
| `categoria` | string | sim | — |
| `status` | string | não | `ativo` \| `inativo` (padrão: `ativo`) |

---

## Estrutura do projeto

```
src/
├── config/
│   └── database.ts       # Conexão com MongoDB
├── middleware/
│   └── auth.ts           # Middleware de autenticação JWT
├── models/
│   ├── Usuario.ts        # Mongoose schema de usuário
│   └── Produto.ts        # Mongoose schema de produto
├── routes/
│   ├── auth.ts           # POST /auth/token
│   ├── usuarios.ts       # CRUD /usuarios
│   └── produtos.ts       # CRUD /produtos
├── seed.ts               # Dados iniciais (admin + produtos)
└── index.ts              # Entry point — conecta BD e sobe servidor
.env.example              # Variáveis de ambiente (modelo)
```

---

## Scripts

| Script | Comando | Descrição |
|---|---|---|
| dev | `npm run dev` | Desenvolvimento com hot reload |
| build | `npm run build` | Compila TypeScript → `dist/` |
| start | `npm start` | Executa build de produção |

---

## Migrations / Schema

MongoDB é **schema-less** — não há migrations automáticas como em bancos relacionais. O Mongoose aplica validações apenas no nível da aplicação.

**O que acontece automaticamente ao subir a aplicação:**

- **Collections** são criadas no primeiro `insert` (ex: `usuarios`, `produtos`)
- **Índices** definidos no schema (ex: `unique: true` no email) são sincronizados automaticamente via `syncIndexes()`

**O que exige ação manual:**

| Situação | O que fazer |
|---|---|
| Adicionar campo novo | Nada — docs antigos ficam sem o campo; Mongoose usa o `default` se definido |
| Remover campo | Nada no banco — o campo continua nos docs antigos, Mongoose ignora |
| Renomear campo | Script manual para atualizar os documentos existentes |
| Mudar tipo de dado | Script manual |
| Adicionar índice único | Mongoose cria o índice, mas falha se já houver dados duplicados |

Para projetos que exigem controle de migrations, use a lib [`migrate-mongo`](https://github.com/seppevs/migrate-mongo).

---

## Docker

A aplicação pode ser executada em container Docker. São necessários dois arquivos na raiz do projeto:

### Dockerfile

O `Dockerfile` descreve como construir a imagem da aplicação. Ele segue o padrão **multi-stage build**: compila o TypeScript em um estágio e copia apenas o `dist/` para a imagem final, mantendo-a pequena.

```dockerfile
# Estágio 1 — build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Estágio 2 — produção
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### docker-compose.yml

O `docker-compose.yml` orquestra a aplicação e um container do MongoDB local (alternativa ao Atlas para desenvolvimento).

```yaml
version: '3.9'

services:
  api:
    build: .
    container_name: projeto-api
    ports:
      - '3000:3000'
    env_file:
      - .env
    environment:
      MONGODB_URI: mongodb://mongo:27017/projetoapinodejs
    depends_on:
      - mongo
    restart: unless-stopped

  mongo:
    image: mongo:7
    container_name: projeto-mongo
    ports:
      - '27017:27017'
    volumes:
      - mongo_data:/data/db
    restart: unless-stopped

volumes:
  mongo_data:
```

> **Atenção:** quando usar o Docker Compose, a variável `MONGODB_URI` do `environment` sobrescreve a do `.env`, apontando para o container `mongo` em vez do Atlas.

### Comandos Docker

```bash
# Subir todos os containers (build + start)
docker compose up --build

# Subir em background
docker compose up --build -d

# Ver logs da API
docker compose logs -f api

# Parar e remover containers
docker compose down

# Parar e remover containers + volumes (apaga dados do MongoDB)
docker compose down -v
```

---

## GitHub Actions — CI/CD

O pipeline de CI/CD fica em `.github/workflows/ci.yml` e é executado automaticamente a cada `push` ou `pull request` para a branch `main`.

### Fluxo do pipeline

```
push / pull_request → main
         │
         ▼
  ┌─────────────┐
  │   ci (test) │  Node 18 — npm ci → tsc --noEmit
  └──────┬──────┘
         │ (só em push direto para main)
         ▼
  ┌──────────────┐
  │  build-image │  docker build → push para Docker Hub / GHCR
  └──────────────┘
```

### .github/workflows/ci.yml

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  ci:
    name: Type-check & Build
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Type-check
        run: npx tsc --noEmit

      - name: Build
        run: npm run build

  build-image:
    name: Build & Push Docker image
    runs-on: ubuntu-latest
    needs: ci
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Log in to Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKERHUB_USERNAME }}
          password: ${{ secrets.DOCKERHUB_TOKEN }}

      - name: Build and push image
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: ${{ secrets.DOCKERHUB_USERNAME }}/projeto-api-nodejs:latest
```

### Secrets necessários no GitHub

Configure em **Settings > Secrets and variables > Actions** do repositório:

| Secret | Descrição |
|---|---|
| `DOCKERHUB_USERNAME` | Seu usuário do Docker Hub |
| `DOCKERHUB_TOKEN` | Access token gerado em hub.docker.com > Account Settings > Security |

### Criar o Access Token no Docker Hub

1. Acesse [hub.docker.com](https://hub.docker.com)
2. Vá em **Account Settings > Security > New Access Token**
3. Dê um nome (ex: `github-actions`) e copie o token gerado
4. Cole como valor do secret `DOCKERHUB_TOKEN` no GitHub

---

## Segurança

- Senhas armazenadas com **bcrypt** (salt rounds: 10)
- Tokens JWT assinados com `HS256`
- Campo `senha` excluído por padrão das queries (`select: false`)
- CORS habilitado para todas as origens (configure `cors()` para restringir em produção)
- Variáveis sensíveis (`MONGODB_URI`, `JWT_SECRET`) nunca devem ser commitadas — use `.env` localmente e secrets no CI
