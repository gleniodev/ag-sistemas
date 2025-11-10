# Guia Rápido de Instalação

## Setup em 5 Minutos

### Pré-requisitos

- Node.js 18+ instalado
- Docker instalado (ou PostgreSQL 14+)

### 1. Clone e Instale

```bash
# Clone o repositório
cd teste-ag

# Instale dependências do backend
cd backend
npm install
cp .env.example .env

# Instale dependências do frontend
cd ../frontend
npm install
cp .env.example .env.local

cd ..
```

### 2. Configure o Banco de Dados

**Opção A: Com Docker (Recomendado)**

```bash
# Na raiz do projeto
docker-compose up -d

# Aguarde 5 segundos para o PostgreSQL iniciar
```

**Opção B: PostgreSQL Local**

```bash
createdb networking_platform
```

### 3. Inicie os Servidores

**Terminal 1 - Backend:**

```bash
cd backend
npm run start:dev
```

Aguarde ver: `Backend running on http://localhost:3001/api`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Aguarde ver: `Ready in ...`

### 4. Acesse a Aplicação

Abra seu navegador em: **http://localhost:3000**

---

## Testando a Aplicação

### Fluxo Completo de Admissão de Membros

1. **Criar Intenção** (Público)
   - Acesse: http://localhost:3000/intencao
   - Preencha: Nome, Email, Telefone, Empresa
   - Clique em "Enviar Intenção"

2. **Aprovar Intenção** (Admin)
   - Acesse: http://localhost:3000/admin/intencoes
   - Visualize a intenção criada
   - Clique em "Aprovar"
   - Copie o token do console do backend

3. **Completar Cadastro** (Membro)
   - Acesse: http://localhost:3000/cadastro/[TOKEN]
   - Preencha os dados adicionais
   - Clique em "Finalizar Cadastro"

4. **Criar Indicação** (Membro)
   - Acesse: http://localhost:3000/membros/indicacoes
   - Clique em "Nova Indicação"
   - Selecione quem indica e quem recebe
   - Preencha dados do cliente
   - Clique em "Criar Indicação"

---

## Variáveis de Ambiente

### Backend (.env)

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=networking_platform

PORT=3001
NODE_ENV=development

ADMIN_SECRET=admin123

FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_ADMIN_SECRET=admin123
```

---

## Executar Testes

```bash
cd backend

# Testes unitários
npm test

# Testes com coverage
npm run test:cov

# Testes E2E
npm run test:e2e
```

---

## Troubleshooting

### Erro: "Port 3001 already in use"

```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID [PID] /F

# Linux/Mac
lsof -ti:3001 | xargs kill -9
```

### Erro: "PostgreSQL connection failed"

```bash
# Verifique se o Docker está rodando
docker ps

# Reinicie o container
docker-compose down
docker-compose up -d

# Aguarde 10 segundos
```

### Erro: "ADMIN_SECRET not configured"

Certifique-se de que o arquivo `.env.local` existe no frontend com:
```
NEXT_PUBLIC_ADMIN_SECRET=admin123
```

### Frontend não conecta ao backend

1. Verifique se o backend está rodando: http://localhost:3001/api
2. Verifique o arquivo `.env.local` no frontend
3. Limpe o cache: `rm -rf .next && npm run dev`

---

## Comandos Úteis

```bash
# Na raiz do projeto
npm run db:up           # Sobe PostgreSQL com Docker
npm run db:down         # Para PostgreSQL
npm run dev:backend     # Inicia backend
npm run dev:frontend    # Inicia frontend
npm run build:backend   # Build do backend
npm run build:frontend  # Build do frontend
npm run test:backend    # Testes do backend
```

---

## Documentação Completa

- [README.md](README.md) - Documentação completa
- [ARCHITECTURE.md](ARCHITECTURE.md) - Arquitetura do sistema
- [SOLID.md](SOLID.md) - Princípios SOLID aplicados
- [CONTRIBUTING.md](CONTRIBUTING.md) - Guia de contribuição

---

## Checklist de Verificação

- [ ] Docker está rodando (ou PostgreSQL local)
- [ ] Backend iniciou sem erros na porta 3001
- [ ] Frontend iniciou sem erros na porta 3000
- [ ] Consegue acessar http://localhost:3000
- [ ] Consegue criar uma intenção
- [ ] Consegue acessar área admin
- [ ] Consegue aprovar intenção
- [ ] Consegue completar cadastro com token

---

**Tudo funcionando? Parabéns!**

Se precisar de ajuda, consulte a [documentação completa](README.md) ou abra uma issue.
