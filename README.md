# Plataforma de Gestão para Grupos de Networking

Este projeto é uma solução fullstack para digitalizar e otimizar a gestão de membros e interações em grupos de networking focados em geração de negócios.

## Tecnologias Utilizadas

### Backend
- **NestJS** - Framework Node.js estruturado e escalável
- **TypeScript** - Tipagem estática e melhor DX
- **TypeORM** - ORM para PostgreSQL
- **PostgreSQL** - Banco de dados relacional
- **Docker** - Containerização do banco de dados
- **Class Validator** - Validação de DTOs
- **Jest** - Framework de testes

### Arquitetura
- **Princípios SOLID** - Aplicados rigorosamente ([ver SOLID.md](SOLID.md))
- **Clean Architecture** - Separação de responsabilidades
- **Dependency Injection** - Gerenciado pelo NestJS
- **Repository Pattern** - Abstração de acesso a dados

### Frontend
- **Next.js 14+** - Framework React com App Router
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utility-first
- **shadcn/ui** - Componentes UI reutilizáveis
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Axios** - Cliente HTTP

## Funcionalidades Implementadas

### Módulo Obrigatório: Fluxo de Admissão de Membros

1. **Página de Intenção** (`/intencao`)
   - Formulário público com campos: nome, email, telefone, empresa
   - Validação client-side e server-side
   - Feedback visual de sucesso/erro

2. **Login Administrativo** (`/admin/login`)
   - Tela de login com senha de administrador
   - Autenticação JWT com token de 8 horas
   - Proteção por senha em variável de ambiente (ADMIN_PASSWORD)

3. **Área do Administrador** (`/admin/intencoes`)
   - Listagem de todas as intenções com filtros
   - Aprovação/rejeição de intenções
   - Geração automática de convite com token único
   - Botão de logout
   - Rota protegida por JWT

4. **Cadastro Completo** (`/cadastro/[token]`)
   - Validação de token (validade de 7 dias)
   - Formulário completo com: cargo, bio, website, linkedin, endereço
   - Criação de membro ativo no sistema

### Módulo Opcional: Sistema de Indicações

1. **Lista de Indicações** (`/membros/indicacoes`)
   - Visualização de todas as indicações
   - Filtros: todas, enviadas, recebidas
   - Atualização de status (pendente → em andamento → fechado/perdido)
   - Badges visuais de status

2. **Nova Indicação** (`/membros/indicacoes/nova`)
   - Seleção de quem indica e quem recebe
   - Dados do cliente e oportunidade
   - Valor estimado opcional

## Estrutura do Projeto

```
teste-ag/
├── ARCHITECTURE.md          # Documento de arquitetura completo
├── README.md                # Este arquivo
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   ├── intentions/  # Módulo de intenções
│   │   │   ├── members/     # Módulo de membros
│   │   │   └── referrals/   # Módulo de indicações
│   │   ├── common/
│   │   │   └── guards/      # Guards de autenticação
│   │   ├── config/          # Configurações
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/                # Testes unitários e e2e
│   ├── .env.example
│   └── package.json
└── frontend/                # App Next.js
    ├── app/                 # Páginas (App Router)
    │   ├── intencao/
    │   ├── admin/
    │   ├── cadastro/
    │   └── membros/
    ├── components/
    │   ├── ui/              # Componentes shadcn
    │   └── forms/           # Formulários
    ├── lib/                 # Utilitários
    ├── types/               # TypeScript types
    ├── .env.example
    └── package.json
```

## Instalação e Configuração

### Pré-requisitos

- Node.js 18+
- PostgreSQL 14+
- npm ou yarn

### 1. Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd teste-ag
```

### 2. Configurar Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

**Arquivo `.env` do Backend:**

```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=networking_platform

PORT=3001
NODE_ENV=development

ADMIN_PASSWORD=admin123
JWT_SECRET=sua_chave_secreta_super_segura_aqui_123456

FRONTEND_URL=http://localhost:3000
```

### 3. Configurar Banco de Dados

#### Opção A: Com Docker (Recomendado)

```bash
# Na raiz do projeto
docker-compose up -d

# Verificar se está rodando
docker ps
```

O arquivo `docker-compose.yml` configura automaticamente o PostgreSQL com:
- Usuário: `postgres`
- Senha: `postgres`
- Database: `networking_platform`
- Porta: `5432`

#### Opção B: PostgreSQL Local

```bash
# Criar banco de dados
createdb networking_platform

# OU via psql
psql -U postgres
CREATE DATABASE networking_platform;
\q
```

O TypeORM está configurado para criar as tabelas automaticamente em modo de desenvolvimento (`synchronize: true`).

**⚠️ IMPORTANTE:** Em produção, use migrations ao invés de `synchronize`.

### 4. Configurar Frontend

```bash
cd ../frontend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env.local
# Edite o arquivo .env.local
```

**Arquivo `.env.local` do Frontend:**

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

**Nota:** A senha de admin é gerenciada no backend. O frontend apenas faz login através da API.

## Executando a Aplicação

### Desenvolvimento

**Terminal 1 - Backend:**

```bash
cd backend
npm run start:dev
```

O backend estará rodando em `http://localhost:3001`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

### Produção

**Backend:**

```bash
cd backend
npm run build
npm run start:prod
```

**Frontend:**

```bash
cd frontend
npm run build
npm start
```

## Testes

### Backend

```bash
cd backend

# Testes unitários
npm test

# Testes unitários em modo watch
npm run test:watch

# Cobertura de testes
npm run test:cov

# Testes e2e (integração)
npm run test:e2e
```

### Testes Implementados

- Testes unitários do IntentionsService
- Testes e2e do IntentionsController
- Validação de DTOs
- Tratamento de erros

**Cobertura esperada:** 70%+

### Frontend

Testes podem ser adicionados usando Jest e React Testing Library (estrutura já configurada no package.json).

## Autenticação Administrativa

### Visão Geral

O sistema utiliza **autenticação JWT** (JSON Web Token) para proteger a área administrativa. A autenticação é feita através de uma senha única armazenada em variável de ambiente.

### Fluxo de Autenticação

```
1. Admin acessa /admin/login
   ↓
2. Digite a senha (variável de ambiente)
   ↓
3. Backend valida senha e retorna JWT token
   ↓
4. Frontend armazena token no localStorage
   ↓
5. Token é enviado automaticamente em todas as requisições (header Authorization: Bearer)
   ↓
6. Backend valida token em rotas protegidas
```

### Componentes de Autenticação

**Backend:**
- `auth.service.ts`: Lógica de validação e geração de token
- `auth.controller.ts`: Endpoint POST /api/auth/login
- `admin.guard.ts`: Valida token JWT em rotas protegidas

**Frontend:**
- `app/admin/login/page.tsx`: Página de login
- `app/admin/intencoes/page.tsx`: Verifica autenticação
- `lib/api.ts`: Interceptors para adicionar token e tratar 401

### Login via Interface

1. Acesse `http://localhost:3000/admin/login`
2. Digite a senha: `admin123` (padrão)
3. Clique em "Entrar"
4. Será redirecionado para `/admin/intencoes`

### Login via API (curl)

```bash
# 1. Fazer login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"password":"admin123"}'

# Response:
# {
#   "data": {
#     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
#   },
#   "message": "Login realizado com sucesso"
# }

# 2. Usar token nas requisições protegidas
curl -X GET http://localhost:3001/api/intentions \
  -H "Authorization: Bearer [TOKEN_AQUI]"
```

### Segurança

**O que é seguro:**
- Token JWT expira em 8 horas automaticamente
- Senha em variável de ambiente (não hardcoded)
- Validação sempre no backend
- Senha NUNCA enviada ao frontend

**Limitações (contexto de teste técnico):**
- ⚠️ Senha única para todos os admins
- ⚠️ Sem refresh token
- ⚠️ Sem rate limiting
- ⚠️ Sem 2FA

**Para produção seria necessário:**
- Múltiplos usuários admin com banco de dados
- Refresh tokens (access token de 15min + refresh de 7 dias)
- Rate limiting (ex: 5 tentativas por minuto)
- Two-Factor Authentication (2FA)
- Logs de auditoria
- Sessões no banco

## API Endpoints

### Autenticação

```
POST /api/auth/login - Login administrativo (retorna JWT token)
```

### Intenções

```
POST   /api/intentions              - Criar intenção (público)
GET    /api/intentions              - Listar intenções (admin)
GET    /api/intentions/:id          - Buscar intenção (admin)
PATCH  /api/intentions/:id/approve  - Aprovar intenção (admin)
PATCH  /api/intentions/:id/reject   - Rejeitar intenção (admin)
GET    /api/intentions/invitations/:token/validate - Validar token
```

### Membros

```
POST   /api/members       - Criar membro (com token)
GET    /api/members       - Listar membros
GET    /api/members/:id   - Buscar membro
GET    /api/members/:id/stats - Estatísticas do membro
```

### Indicações

```
POST   /api/referrals              - Criar indicação
GET    /api/referrals              - Listar indicações
GET    /api/referrals/:id          - Buscar indicação
PATCH  /api/referrals/:id/status   - Atualizar status
GET    /api/referrals/stats/:memberId - Estatísticas
```

**Rotas Protegidas:** Requerem header `Authorization: Bearer {token}`

Todas as rotas de intentions (exceto POST /intentions), members e referrals exigem autenticação JWT.

## Fluxo de Uso

### 1. Candidato Manifesta Interesse

1. Acesse `http://localhost:3000/intencao`
2. Preencha o formulário com seus dados
3. Aguarde aprovação do administrador

### 2. Administrador Faz Login

1. Acesse `http://localhost:3000/admin/login`
2. Digite a senha de administrador (padrão: `admin123`)
3. Clique em "Entrar"
4. Será redirecionado para a área administrativa

### 3. Administrador Analisa Intenção

1. Na página `/admin/intencoes`, visualize todas as intenções pendentes
2. Aprove ou rejeite cada intenção
3. Ao aprovar, um token é gerado e exibido no console
4. Use o botão "Sair" para fazer logout quando necessário

### 4. Candidato Completa Cadastro

1. Use o link gerado: `http://localhost:3000/cadastro/[TOKEN]`
2. Complete o formulário com dados adicionais
3. Após finalizar, você se torna um membro ativo

### 4. Membros Criam Indicações

1. Acesse `http://localhost:3000/membros/indicacoes`
2. Clique em "Nova Indicação"
3. Selecione quem indica e quem recebe
4. Preencha dados do cliente
5. Acompanhe o status das indicações

## Decisões de Arquitetura

### Por que NestJS?

- Estrutura modular e escalável
- TypeScript nativo
- Excelente para trabalhar em equipe (padrões claros)
- Documentação completa
- Fácil integração com TypeORM

### Por que Next.js?

- SSR/SSG para melhor performance e SEO
- File-based routing (menos configuração)
- Otimização automática de assets
- API Routes para BFF
- Excelente DX

### Por que PostgreSQL?

- Banco relacional robusto
- Suporte a ACID (integridade de dados)
- Relacionamentos complexos bem suportados
- Bom para relatórios e agregações
- Suporte a JSONB para flexibilidade

### Por que shadcn/ui?

- Componentes acessíveis e customizáveis
- Usa Tailwind CSS (sem bundle adicional)
- Copy/paste (você possui o código)
- Design moderno e profissional

## Melhorias Futuras

### Curto Prazo
- [ ] Implementar autenticação JWT completa para membros
- [ ] Adicionar paginação nas listagens
- [ ] Implementar upload de avatar de membros
- [ ] Adicionar filtros avançados nas listagens
- [ ] Implementar soft delete

### Médio Prazo
- [ ] Dashboard de performance com gráficos
- [ ] Sistema de notificações em tempo real (WebSockets)
- [ ] Módulo de mensalidades completo
- [ ] Controle de presença em reuniões
- [ ] Sistema de "obrigados" públicos
- [ ] Relatórios em PDF

### Longo Prazo
- [ ] Mobile app (React Native)
- [ ] Integração com calendários (Google Calendar)
- [ ] Integração com CRM
- [ ] Sistema de gamificação
- [ ] Multi-tenancy (vários grupos)

## Segurança

- Validação de dados em todas as entradas
- Sanitização de inputs
- Proteção contra SQL Injection (TypeORM)
- CORS configurado
- Variáveis de ambiente para secrets
- Rate limiting recomendado para produção
- HTTPS obrigatório em produção

## Performance

- Índices no banco de dados (email unique)
- Paginação (estrutura pronta)
- Eager/Lazy loading apropriado
- Code splitting automático (Next.js)
- Otimização de imagens (next/image)

## Troubleshooting

### Backend não inicia

```bash
# Verificar se o PostgreSQL está rodando
pg_isready

# Verificar se a porta 3001 está livre
netstat -ano | findstr :3001  # Windows
lsof -i :3001                  # Linux/Mac

# Verificar logs
npm run start:dev
```

### Frontend não conecta ao backend

1. Verifique se o backend está rodando
2. Verifique as variáveis de ambiente no `.env.local`
3. Confirme que NEXT_PUBLIC_API_URL está correto
4. Abra o console do navegador para ver erros

### Erro 401 (Não Autorizado) na área admin

1. Verifique se você fez login em `/admin/login`
2. Verifique se a senha está correta (padrão: `admin123`)
3. Token pode ter expirado (8 horas) - faça login novamente
4. Limpe o localStorage: `localStorage.removeItem('admin_token')` no console do navegador

### Senha de admin não funciona

1. Verifique o arquivo `backend/.env`
2. Confirme que `ADMIN_PASSWORD=admin123`
3. Reinicie o backend após alterar `.env`
4. Verifique se o banco de dados está acessível

### Token de convite inválido

1. Verifique se o token não expirou (7 dias de validade)
2. Confirme que o token está correto na URL
3. Verifique logs do backend

## Contato e Suporte

Para dúvidas sobre este teste técnico:

- Consulte o [ARCHITECTURE.md](ARCHITECTURE.md) para detalhes da arquitetura
- Revise os comentários no código
- Verifique os testes para exemplos de uso

## Licença

Este projeto foi desenvolvido como teste técnico.

---

**Desenvolvido por Glenio Anderson - Desenvolvedor Fullstack Pleno**

Stack: NestJS + TypeScript + React + Next.js + PostgreSQL + Tailwind CSS + shadcn/ui
