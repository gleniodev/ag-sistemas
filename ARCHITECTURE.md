# Documento de Arquitetura - Plataforma de Networking

## 1. Visão Geral

Esta plataforma foi projetada para digitalizar a gestão de um grupo de networking focado em geração de negócios, substituindo planilhas e controles manuais por um sistema centralizado e eficiente.

## 2. Diagrama de Arquitetura

```mermaid
graph TB
    subgraph "Frontend - Next.js"
        A[Páginas Públicas]
        B[Área Administrativa]
        C[Área de Membros]
        D[Componentes Compartilhados]
    end

    subgraph "Backend - NestJS"
        E[Controllers]
        F[Services]
        G[Repositories]
        H[Guards/Middlewares]
    end

    subgraph "Banco de Dados"
        I[(PostgreSQL)]
    end

    subgraph "Serviços Externos"
        J[Serviço de Email]
    end

    A -->|HTTP/REST| E
    B -->|HTTP/REST| E
    C -->|HTTP/REST| E
    E --> F
    F --> G
    G --> I
    F -.->|Notificações| J
    H -->|Validação| E
```

## 3. Escolha de Tecnologias

### Backend: NestJS + TypeScript
- Framework estruturado e escalável
- Suporte nativo a TypeScript
- Arquitetura modular baseada em decorators
- Fácil integração com TypeORM
- Ótima documentação e comunidade ativa

### Frontend: Next.js + React
- SSR/SSG para melhor performance e SEO
- File-based routing
- API Routes para BFF (Backend for Frontend)
- Suporte a TypeScript
- Otimização automática de imagens e código

### Banco de Dados: PostgreSQL
- Banco relacional robusto e confiável
- Suporte a relacionamentos complexos
- ACID compliant para integridade de dados
- Bom para relatórios e agregações
- Suporte a JSON para flexibilidade quando necessário

## 4. Modelo de Dados

### Diagrama ER Simplificado

```
┌─────────────────┐       ┌──────────────────┐       ┌─────────────────┐
│   Intentions    │       │     Members      │       │   Invitations   │
├─────────────────┤       ├──────────────────┤       ├─────────────────┤
│ id (PK)         │──────>│ id (PK)          │<──────│ id (PK)         │
│ name            │       │ name             │       │ token           │
│ email           │       │ email            │       │ member_id (FK)  │
│ phone           │       │ phone            │       │ status          │
│ company         │       │ company          │       │ expires_at      │
│ status          │       │ position         │       │ created_at      │
│ created_at      │       │ bio              │       └─────────────────┘
│ updated_at      │       │ status           │
└─────────────────┘       │ joined_at        │
                          │ created_at       │
                          └──────────────────┘
                                   │
                ┌──────────────────┴──────────────────┐
                │                                     │
                ▼                                     ▼
     ┌──────────────────┐                  ┌──────────────────┐
     │    Referrals     │                  │   Attendances    │
     ├──────────────────┤                  ├──────────────────┤
     │ id (PK)          │                  │ id (PK)          │
     │ from_member (FK) │                  │ member_id (FK)   │
     │ to_member (FK)   │                  │ meeting_id (FK)  │
     │ client_name      │                  │ checked_in_at    │
     │ description      │                  │ created_at       │
     │ value            │                  └──────────────────┘
     │ status           │                           │
     │ created_at       │                           │
     │ updated_at       │                           ▼
     └──────────────────┘                  ┌──────────────────┐
                                           │     Meetings     │
     ┌──────────────────┐                  ├──────────────────┤
     │  Announcements   │                  │ id (PK)          │
     ├──────────────────┤                  │ title            │
     │ id (PK)          │                  │ date             │
     │ title            │                  │ description      │
     │ content          │                  │ type             │
     │ author_id (FK)   │                  │ created_at       │
     │ priority         │                  └──────────────────┘
     │ published_at     │
     │ created_at       │
     └──────────────────┘
                                           ┌──────────────────┐
     ┌──────────────────┐                  │   OneOnOnes      │
     │ Subscriptions    │                  ├──────────────────┤
     ├──────────────────┤                  │ id (PK)          │
     │ id (PK)          │                  │ member1_id (FK)  │
     │ member_id (FK)   │                  │ member2_id (FK)  │
     │ amount           │                  │ date             │
     │ due_date         │                  │ notes            │
     │ status           │                  │ created_at       │
     │ paid_at          │                  └──────────────────┘
     │ created_at       │
     └──────────────────┘
                                           ┌──────────────────┐
                                           │   Thankings      │
                                           ├──────────────────┤
                                           │ id (PK)          │
                                           │ from_member (FK) │
                                           │ to_member (FK)   │
                                           │ referral_id (FK) │
                                           │ message          │
                                           │ value            │
                                           │ created_at       │
                                           └──────────────────┘
```

### Detalhamento das Tabelas

#### intentions (Intenções de Participação)
```sql
CREATE TABLE intentions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  company VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, approved, rejected
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### invitations (Convites de Cadastro)
```sql
CREATE TABLE invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token VARCHAR(255) NOT NULL UNIQUE,
  intention_id UUID REFERENCES intentions(id),
  status VARCHAR(50) DEFAULT 'pending', -- pending, completed, expired
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### members (Membros)
```sql
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  intention_id UUID REFERENCES intentions(id),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  company VARCHAR(255) NOT NULL,
  position VARCHAR(255),
  bio TEXT,
  website VARCHAR(255),
  linkedin VARCHAR(255),
  address JSONB,
  status VARCHAR(50) DEFAULT 'active', -- active, inactive, suspended
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### referrals (Indicações de Negócio)
```sql
CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_member_id UUID REFERENCES members(id) NOT NULL,
  to_member_id UUID REFERENCES members(id) NOT NULL,
  client_name VARCHAR(255) NOT NULL,
  client_contact VARCHAR(255),
  description TEXT NOT NULL,
  estimated_value DECIMAL(10,2),
  status VARCHAR(50) DEFAULT 'pending', -- pending, in_progress, closed, lost
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### announcements (Avisos e Comunicados)
```sql
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID REFERENCES members(id) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  priority VARCHAR(50) DEFAULT 'normal', -- low, normal, high, urgent
  published_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### meetings (Reuniões do Grupo)
```sql
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  meeting_date TIMESTAMP NOT NULL,
  type VARCHAR(50) DEFAULT 'weekly', -- weekly, special, training
  location VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### attendances (Presenças em Reuniões)
```sql
CREATE TABLE attendances (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES members(id) NOT NULL,
  meeting_id UUID REFERENCES meetings(id) NOT NULL,
  checked_in_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(member_id, meeting_id)
);
```

#### one_on_ones (Reuniões 1 a 1)
```sql
CREATE TABLE one_on_ones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member1_id UUID REFERENCES members(id) NOT NULL,
  member2_id UUID REFERENCES members(id) NOT NULL,
  meeting_date TIMESTAMP NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CHECK (member1_id != member2_id)
);
```

#### thankings (Agradecimentos por Negócios Fechados)
```sql
CREATE TABLE thankings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_member_id UUID REFERENCES members(id) NOT NULL,
  to_member_id UUID REFERENCES members(id) NOT NULL,
  referral_id UUID REFERENCES referrals(id),
  message TEXT NOT NULL,
  business_value DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### subscriptions (Mensalidades)
```sql
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID REFERENCES members(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  due_date DATE NOT NULL,
  status VARCHAR(50) DEFAULT 'pending', -- pending, paid, overdue, canceled
  paid_at TIMESTAMP,
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 5. Estrutura de Componentes (Frontend)

### Organização de Pastas

```
src/
├── app/                          # App Router do Next.js 14+
│   ├── (public)/                 # Rotas públicas
│   │   ├── intencao/
│   │   │   └── page.tsx
│   │   └── cadastro/
│   │       └── [token]/
│   │           └── page.tsx
│   ├── (admin)/                  # Rotas administrativas
│   │   └── admin/
│   │       ├── intencoes/
│   │       │   └── page.tsx
│   │       └── layout.tsx
│   ├── (members)/                # Rotas de membros
│   │   └── membros/
│   │       ├── indicacoes/
│   │       │   ├── page.tsx
│   │       │   └── nova/
│   │       │       └── page.tsx
│   │       └── dashboard/
│   │           └── page.tsx
│   ├── api/                      # API Routes (proxy/BFF)
│   │   └── health/
│   │       └── route.ts
│   └── layout.tsx
│
├── components/                   # Componentes reutilizáveis
│   ├── ui/                       # Componentes base de UI
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Table.tsx
│   │   └── Badge.tsx
│   ├── forms/                    # Componentes de formulários
│   │   ├── IntentionForm.tsx
│   │   ├── MemberRegistrationForm.tsx
│   │   └── ReferralForm.tsx
│   ├── layout/                   # Componentes de layout
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   └── features/                 # Componentes específicos
│       ├── intentions/
│       │   └── IntentionsList.tsx
│       └── referrals/
│           ├── ReferralCard.tsx
│           └── ReferralStatusBadge.tsx
│
├── lib/                          # Utilitários e configurações
│   ├── api.ts                    # Cliente HTTP (axios/fetch)
│   ├── validators.ts             # Schemas de validação (zod)
│   └── utils.ts                  # Funções auxiliares
│
├── hooks/                        # Custom React Hooks
│   ├── useIntentions.ts
│   ├── useMembers.ts
│   └── useReferrals.ts
│
├── types/                        # Tipos TypeScript
│   ├── intention.ts
│   ├── member.ts
│   └── referral.ts
│
└── styles/                       # Estilos globais
    └── globals.css
```

### Estratégia de Estado

- **Estado Local**: React hooks (useState, useReducer) para UI state
- **Estado de Servidor**: SWR ou React Query para cache e sincronização
- **Estado Global**: Context API para autenticação e temas (se necessário)

### Componentização - Princípios

1. **Atomic Design**: Componentes UI seguem hierarquia átomo → molécula → organismo
2. **Separação de Responsabilidades**: Componentes de apresentação vs containers
3. **Composição**: Preferência por composição sobre herança
4. **Props Tipadas**: Uso rigoroso de TypeScript para props
5. **Reutilização**: Componentes genéricos em `components/ui/`

## 6. Definição da API (Backend)

### Padrão de Response

```typescript
// Sucesso
{
  "data": T,
  "message"?: string
}

// Erro
{
  "statusCode": number,
  "message": string | string[],
  "error": string
}

// Paginação
{
  "data": T[],
  "meta": {
    "total": number,
    "page": number,
    "limit": number,
    "totalPages": number
  }
}
```

### Endpoints Principais

#### 1. Gestão de Intenções

**POST /api/intentions**
```typescript
// Request
{
  "name": string,
  "email": string,
  "phone": string,
  "company": string
}

// Response 201
{
  "data": {
    "id": string,
    "name": string,
    "email": string,
    "phone": string,
    "company": string,
    "status": "pending",
    "createdAt": string
  },
  "message": "Intenção enviada com sucesso!"
}
```

**GET /api/intentions**
```typescript
// Query Params
?status=pending&page=1&limit=10

// Response 200
{
  "data": [
    {
      "id": string,
      "name": string,
      "email": string,
      "phone": string,
      "company": string,
      "status": "pending" | "approved" | "rejected",
      "createdAt": string,
      "updatedAt": string
    }
  ],
  "meta": {
    "total": number,
    "page": number,
    "limit": number,
    "totalPages": number
  }
}
```

**PATCH /api/intentions/:id/approve**
```typescript
// Response 200
{
  "data": {
    "intention": {...},
    "invitation": {
      "id": string,
      "token": string,
      "expiresAt": string
    }
  },
  "message": "Intenção aprovada e convite gerado!"
}
```

**PATCH /api/intentions/:id/reject**
```typescript
// Response 200
{
  "data": {
    "id": string,
    "status": "rejected"
  },
  "message": "Intenção rejeitada."
}
```

#### 2. Gestão de Membros

**POST /api/members**
```typescript
// Request
{
  "invitationToken": string,
  "position": string,
  "bio": string,
  "website"?: string,
  "linkedin"?: string,
  "address": {
    "street": string,
    "city": string,
    "state": string,
    "zipCode": string
  }
}

// Response 201
{
  "data": {
    "id": string,
    "name": string,
    "email": string,
    "company": string,
    "position": string,
    "status": "active",
    "joinedAt": string
  },
  "message": "Cadastro concluído com sucesso!"
}
```

**GET /api/members**
```typescript
// Query Params
?status=active&page=1&limit=20

// Response 200
{
  "data": [
    {
      "id": string,
      "name": string,
      "email": string,
      "company": string,
      "position": string,
      "status": "active" | "inactive" | "suspended",
      "joinedAt": string
    }
  ],
  "meta": {...}
}
```

**GET /api/members/:id**
```typescript
// Response 200
{
  "data": {
    "id": string,
    "name": string,
    "email": string,
    "phone": string,
    "company": string,
    "position": string,
    "bio": string,
    "website": string,
    "linkedin": string,
    "address": {...},
    "status": string,
    "joinedAt": string,
    "stats": {
      "referralsGiven": number,
      "referralsReceived": number,
      "thankingsReceived": number,
      "meetingsAttended": number
    }
  }
}
```

#### 3. Sistema de Indicações (Referrals)

**POST /api/referrals**
```typescript
// Request
{
  "toMemberId": string,
  "clientName": string,
  "clientContact": string,
  "description": string,
  "estimatedValue"?: number
}

// Response 201
{
  "data": {
    "id": string,
    "fromMember": {
      "id": string,
      "name": string
    },
    "toMember": {
      "id": string,
      "name": string
    },
    "clientName": string,
    "description": string,
    "status": "pending",
    "createdAt": string
  },
  "message": "Indicação criada com sucesso!"
}
```

**GET /api/referrals**
```typescript
// Query Params
?memberId=xxx&type=received&status=pending

// Response 200
{
  "data": [
    {
      "id": string,
      "fromMember": {
        "id": string,
        "name": string,
        "company": string
      },
      "toMember": {
        "id": string,
        "name": string,
        "company": string
      },
      "clientName": string,
      "clientContact": string,
      "description": string,
      "estimatedValue": number,
      "status": "pending" | "in_progress" | "closed" | "lost",
      "createdAt": string,
      "updatedAt": string
    }
  ],
  "meta": {...}
}
```

**PATCH /api/referrals/:id/status**
```typescript
// Request
{
  "status": "in_progress" | "closed" | "lost",
  "notes"?: string
}

// Response 200
{
  "data": {
    "id": string,
    "status": string,
    "updatedAt": string
  },
  "message": "Status atualizado com sucesso!"
}
```

#### 4. Avisos e Comunicados

**POST /api/announcements**
```typescript
// Request
{
  "title": string,
  "content": string,
  "priority": "low" | "normal" | "high" | "urgent"
}

// Response 201
```

**GET /api/announcements**
```typescript
// Query Params
?published=true&page=1&limit=10

// Response 200
```

#### 5. Presenças e Reuniões

**POST /api/meetings**
```typescript
// Request
{
  "title": string,
  "description": string,
  "meetingDate": string,
  "type": "weekly" | "special" | "training",
  "location": string
}
```

**POST /api/attendances/check-in**
```typescript
// Request
{
  "meetingId": string,
  "memberId": string
}
```

#### 6. Dashboard e Relatórios

**GET /api/dashboard/overview**
```typescript
// Response 200
{
  "data": {
    "totalMembers": number,
    "activeMembers": number,
    "referralsThisMonth": number,
    "thankingsThisMonth": number,
    "totalBusinessValue": number,
    "averageAttendance": number
  }
}
```

**GET /api/reports/member/:id**
```typescript
// Query Params
?period=monthly&year=2024&month=1

// Response 200
{
  "data": {
    "member": {...},
    "period": {
      "referralsGiven": number,
      "referralsReceived": number,
      "referralsClosed": number,
      "businessGenerated": number,
      "meetingsAttended": number,
      "oneOnOnesCompleted": number
    }
  }
}
```

#### 7. Mensalidades

**GET /api/subscriptions**
```typescript
// Query Params
?memberId=xxx&status=pending

// Response 200
```

**POST /api/subscriptions/:id/pay**
```typescript
// Request
{
  "paymentMethod": string,
  "transactionId"?: string
}
```

### Autenticação e Autorização

Para este teste, será implementado:
- **Área Admin**: Proteção via variável de ambiente (ADMIN_SECRET)
- **Área Membros**: Token JWT simples (para o módulo opcional)
- **Validação**: Guards do NestJS para rotas protegidas

Em produção, recomenda-se:
- OAuth 2.0 / OpenID Connect
- Refresh tokens
- Rate limiting
- RBAC (Role-Based Access Control)

## 7. Fluxos Principais

### Fluxo de Admissão de Membros

```
1. Candidato preenche formulário de intenção (público)
   ↓
2. Sistema cria registro com status "pending"
   ↓
3. Admin acessa área privada e visualiza intenções pendentes
   ↓
4. Admin aprova ou rejeita
   ↓
5. Se aprovado:
   - Sistema gera token único
   - Cria registro de convite
   - Simula envio de email com link: /cadastro/{token}
   ↓
6. Candidato acessa link e completa cadastro
   ↓
7. Sistema valida token e cria membro com status "active"
```

### Fluxo de Indicações

```
1. Membro A faz login
   ↓
2. Acessa "Nova Indicação"
   ↓
3. Seleciona Membro B para receber a indicação
   ↓
4. Preenche dados do cliente e descrição
   ↓
5. Sistema cria referral com status "pending"
   ↓
6. Membro B recebe notificação (lista de indicações recebidas)
   ↓
7. Membro B atualiza status: in_progress → closed/lost
   ↓
8. Se closed, pode gerar um "obrigado" público
```

## 8. Segurança

### Implementações de Segurança

1. **Validação de Dados**
   - Class-validator no NestJS
   - Zod no Frontend
   - Sanitização de inputs

2. **Proteção contra Ataques**
   - CORS configurado adequadamente
   - Helmet.js para headers de segurança
   - Rate limiting (express-rate-limit)
   - SQL Injection prevenido pelo TypeORM

3. **Autenticação**
   - Tokens com expiração
   - Senhas hasheadas (bcrypt)
   - HTTPS obrigatório em produção

4. **Variáveis de Ambiente**
   - Secrets nunca commitados
   - Uso de .env com validação

## 9. Performance e Escalabilidade

### Estratégias

1. **Caching**
   - Cache de queries frequentes (Redis em produção)
   - SWR/React Query no frontend
   - HTTP caching headers

2. **Otimização de Queries**
   - Eager/Lazy loading apropriado
   - Índices no banco de dados
   - Paginação em todas as listagens

3. **Frontend**
   - Code splitting (Next.js automático)
   - Lazy loading de componentes
   - Otimização de imagens (next/image)
   - Server Components quando possível

4. **Escalabilidade Futura**
   - Arquitetura permite múltiplas instâncias do backend
   - Banco de dados pode ser escalado verticalmente
   - CDN para assets estáticos

## 10. Testes

### Estratégia de Testes

1. **Backend (NestJS)**
   - **Unitários**: Services e validações
   - **Integração**: Controllers + Services + DB
   - **E2E**: Fluxos completos da API
   - Cobertura mínima: 70%

2. **Frontend (Next.js)**
   - **Unitários**: Componentes UI isolados
   - **Integração**: Formulários e fluxos
   - **E2E**: Cypress (opcional)
   - React Testing Library

3. **Testes Essenciais**
   - Criação de intenção
   - Aprovação/rejeição por admin
   - Cadastro com token válido/inválido
   - Criação de indicação
   - Validações de formulários

## 11. Monitoramento e Logs

Para produção:
- Logs estruturados (Winston/Pino)
- APM (Application Performance Monitoring)
- Error tracking (Sentry)
- Métricas de negócio (indicações, presença, etc.)

## 12. Deploy e CI/CD

### Sugestão de Infraestrutura

```
┌─────────────────────┐
│   Vercel/Netlify    │  → Frontend (Next.js)
└─────────────────────┘
           │
           ↓
┌─────────────────────┐
│   Railway/Render    │  → Backend (NestJS)
└─────────────────────┘
           │
           ↓
┌─────────────────────┐
│  PostgreSQL Cloud   │  → Database
│  (Supabase/Neon)    │
└─────────────────────┘
```

### CI/CD Pipeline

1. Push para branch → Testes automáticos
2. Merge para main → Deploy automático
3. Migrations rodadas antes do deploy
4. Rollback automático em caso de falha

## 13. Melhorias Futuras

1. **Notificações em Tempo Real**
   - WebSockets para notificações instantâneas
   - Push notifications

2. **Gamificação**
   - Pontuação por indicações
   - Rankings de performance
   - Badges e conquistas

3. **Analytics Avançado**
   - Gráficos de tendências
   - Previsão de negócios
   - Análise de ROI por membro

4. **Mobile App**
   - React Native
   - Compartilhamento de código com web

5. **Integrações**
   - Calendário (Google Calendar)
   - CRM (Salesforce, Pipedrive)
   - Pagamentos (Stripe, PagSeguro)

## 14. Conclusão

Esta arquitetura foi projetada para ser:
- **Escalável**: Pode crescer com o grupo
- **Manutenível**: Código organizado e bem estruturado
- **Performática**: Otimizações desde o início
- **Segura**: Boas práticas de segurança implementadas
- **Testável**: Estrutura facilita testes em todos os níveis

A implementação será feita de forma incremental, começando pelo fluxo de admissão de membros e sistema de indicações, permitindo validar a arquitetura e ajustar conforme necessário.
