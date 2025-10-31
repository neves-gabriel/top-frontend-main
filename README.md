# top-frontend-main

Aplicação host do Module Federation - gerencia autenticação e roteamento entre os microfrontends.

## Stack

- React + TypeScript
- Vite
- Module Federation
- Chakra UI
- Zustand (state)
- React Hook Form + Zod
- Vitest

## Instalação

```bash
npm install
cp .env.example .env
```

Configure o `.env`:

```env
VITE_API_URL=http://localhost:3333
VITE_USERS_REMOTE=http://localhost:3001/assets/remoteEntry.js
VITE_FINANCE_REMOTE=http://localhost:3002/assets/remoteEntry.js
```

## Executar

###  Desenvolvimento Local

Este é o **HOST** do Module Federation. Você pode rodá-lo em dev mode, mas os **remotes** precisam estar em build/preview mode.

**Passo 1:** Subir os remotes em build mode

```bash
# Terminal 1 - Remote Users
cd ../top-frontend-users
npm install
npm run build && npm run preview  # Porta 3001

# Terminal 2 - Remote Finance
cd ../top-frontend-finance
npm install
npm run build && npm run preview  # Porta 3002
```

**Passo 2:** Subir o host (este projeto)

```bash
# Terminal 3 - Host Main
npm install
npm run dev  # Porta 3000
```

Acesse: **http://localhost:3000**

###  Executar no Docker (Recomendado)

Muito mais simples! Sobe tudo de uma vez com NGINX e CORS configurado:

```bash
# Na pasta docker-compose-infra
docker-compose up -d
```

Acessa em: http://localhost:3000

**Vantagens do Docker:**
-  Todos os remotes já em build mode
-  CORS configurado automaticamente
-  NGINX servindo os assets
-  Um único comando para subir tudo

## Testes

```bash
npm test
npm run test:coverage
```

Cobertura mínima: 80%.

## Credenciais

- Email: `admin@gsw.com`
- Senha: `admin123`

## Estrutura

- `src/pages/Login.tsx` - Autenticação
- `src/store/auth.store.ts` - Zustand store
- `src/services/auth.service.ts` - API de login
- `src/components/Layout.tsx` - Layout principal
- `src/components/PrivateRoute.tsx` - Proteção de rotas

## Remotes

- `/users` - Carrega o microfrontend de usuários
- `/finance` - Carrega o microfrontend de finanças

---

**Desenvolvido por Gabriel Neves**
