# Aplicação dos Princípios SOLID

Este documento explica como os princípios SOLID foram aplicados na arquitetura do projeto.

## S - Single Responsibility Principle (Princípio da Responsabilidade Única)

**Definição**: Uma classe deve ter apenas uma razão para mudar, ou seja, apenas uma responsabilidade.

### Exemplos no Projeto:

#### 1. EmailService
```typescript
// Responsabilidade única: enviar emails
@Injectable()
export class EmailService implements IEmailService {
  async sendInvitationEmail(email: string, token: string, name: string): Promise<void> {
    // Apenas lógica de envio de email
  }
}
```

#### 2. TokenGeneratorService
```typescript
// Responsabilidade única: gerar tokens
@Injectable()
export class TokenGeneratorService implements ITokenGenerator {
  generate(): string {
    return uuidv4();
  }

  generateWithExpiry(days: number): { token: string; expiresAt: Date } {
    // Apenas lógica de geração de tokens
  }
}
```

#### 3. Métodos privados no Service
```typescript
// Cada método tem uma responsabilidade
private async validateUniqueEmail(email: string): Promise<void> {
  // Apenas valida email único
}

private async createInvitation(intention: Intention): Promise<Invitation> {
  // Apenas cria convite
}

private validateInvitationExpiry(invitation: Invitation): void {
  // Apenas valida expiração
}
```

### Anti-padrão (evitado):
```typescript
// Classe com múltiplas responsabilidades
class IntentionManager {
  createIntention() { /* ... */ }
  sendEmail() { /* ... */ }
  generateToken() { /* ... */ }
  validateData() { /* ... */ }
  saveToDatabase() { /* ... */ }
}
```

---

## O - Open/Closed Principle (Princípio Aberto/Fechado)

**Definição**: Entidades de software devem ser abertas para extensão, mas fechadas para modificação.

### Exemplos no Projeto:

#### 1. Interfaces para Extensibilidade
```typescript
//  Interface permite extensão sem modificar código existente
export interface IEmailService {
  sendInvitationEmail(email: string, token: string, name: string): Promise<void>;
}

// Implementação atual (simulada)
export class EmailService implements IEmailService {
  async sendInvitationEmail(...) {
    // Implementação simulada
  }
}

// Futura extensão (sem modificar código existente)
export class SendGridEmailService implements IEmailService {
  async sendInvitationEmail(...) {
    // Implementação real com SendGrid
  }
}

export class AwsSesEmailService implements IEmailService {
  async sendInvitationEmail(...) {
    // Implementação com AWS SES
  }
}
```

#### 2. Strategy Pattern nos Guards
```typescript
//  Facilmente extensível para novos tipos de autenticação
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Validação por secret
  }
}

// Extensão futura
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Validação por JWT
  }
}
```

#### 3. DTOs com Herança
```typescript
// Base extensível
export class BaseIntentionDto {
  name: string;
  email: string;
}

// Extensão sem modificar a base
export class CreateIntentionDto extends BaseIntentionDto {
  phone: string;
  company: string;
}

export class UpdateIntentionDto extends PartialType(BaseIntentionDto) {
  // Campos opcionais para update
}
```

---

## L - Liskov Substitution Principle (Princípio da Substituição de Liskov)

**Definição**: Subtipos devem ser substituíveis por seus tipos base sem alterar a correção do programa.

### Exemplos no Projeto:

#### 1. Repository Pattern
```typescript
// Qualquer implementação de Repository pode substituir a outra
export interface IBaseRepository<T> {
  findAll(): Promise<T[]>;
  findById(id: string): Promise<T | null>;
  create(data: Partial<T>): Promise<T>;
}

// TypeORM Repository
class TypeOrmIntentionRepository implements IBaseRepository<Intention> {
  async findAll(): Promise<Intention[]> {
    return this.repository.find();
  }
}

// MongoDB Repository (substituível)
class MongoIntentionRepository implements IBaseRepository<Intention> {
  async findAll(): Promise<Intention[]> {
    return this.collection.find().toArray();
  }
}
```

#### 2. Service Interfaces
```typescript
// Qualquer implementação de IEmailService é substituível
function notifyUser(emailService: IEmailService, email: string) {
  // Funciona com qualquer implementação de IEmailService
  emailService.sendInvitationEmail(email, token, name);
}

// Todas essas são substituíveis:
notifyUser(new EmailService(), email);
notifyUser(new SendGridEmailService(), email);
notifyUser(new MockEmailService(), email); // Para testes
```

---

## I - Interface Segregation Principle (Princípio da Segregação de Interface)

**Definição**: Clientes não devem ser forçados a depender de interfaces que não usam.

### Exemplos no Projeto:

#### 1. Interfaces Específicas
```typescript
// Interfaces pequenas e específicas
export interface IEmailService {
  sendInvitationEmail(email: string, token: string, name: string): Promise<void>;
}

export interface ITokenGenerator {
  generate(): string;
  generateWithExpiry(days: number): { token: string; expiresAt: Date };
}

export interface IPaginatedRepository<T> {
  findPaginated(page: number, limit: number): Promise<PaginatedResult<T>>;
}
```

### Anti-padrão (evitado):
```typescript
// Interface "fat" que força implementações desnecessárias
interface IUserService {
  create();
  update();
  delete();
  sendEmail();
  generateReport();
  exportToPDF();
  syncWithCRM();
  // ... muitos métodos
}

// ReadOnlyUserService seria forçado a implementar create, update, delete
class ReadOnlyUserService implements IUserService {
  create() { throw new Error('Not supported'); } // ❌
  update() { throw new Error('Not supported'); } // ❌
  delete() { throw new Error('Not supported'); } // ❌
  // ...
}
```

#### 2. Segregação no Controller
```typescript
// Controller depende apenas do que precisa
@Controller('intentions')
export class IntentionsController {
  constructor(
    private readonly intentionsService: IntentionsService, // Apenas service necessário
    // Não injeta EmailService, TokenGenerator, etc diretamente
  ) {}
}
```

---

## D - Dependency Inversion Principle (Princípio da Inversão de Dependência)

**Definição**: Módulos de alto nível não devem depender de módulos de baixo nível. Ambos devem depender de abstrações.

### Exemplos no Projeto:

#### 1. Service com Dependências Invertidas
```typescript
// Depende de abstrações (interfaces), não de implementações
@Injectable()
export class IntentionsService {
  constructor(
    @InjectRepository(Intention)
    private readonly intentionsRepository: Repository<Intention>,
    private readonly emailService: IEmailService,        // Interface, não classe concreta
    private readonly tokenGenerator: ITokenGenerator,    // Interface, não classe concreta
  ) {}

  async approve(id: string) {
    // Usa abstrações
    const { token } = this.tokenGenerator.generate();
    await this.emailService.sendInvitationEmail(...);
  }
}
```

#### 2. Módulo com Providers
```typescript
// Módulo configura as dependências
@Module({
  providers: [
    IntentionsService,
    {
      provide: 'IEmailService',
      useClass: EmailService, // Pode ser trocado facilmente
    },
    {
      provide: 'ITokenGenerator',
      useClass: TokenGeneratorService,
    },
  ],
})
export class IntentionsModule {}
```

#### 3. Facilita Testes
```typescript
// Fácil mockar dependências
describe('IntentionsService', () => {
  let service: IntentionsService;
  let mockEmailService: IEmailService;
  let mockTokenGenerator: ITokenGenerator;

  beforeEach(() => {
    mockEmailService = {
      sendInvitationEmail: jest.fn(),
    };

    mockTokenGenerator = {
      generate: jest.fn().mockReturnValue('mock-token'),
      generateWithExpiry: jest.fn(),
    };

    service = new IntentionsService(
      repository,
      mockEmailService,      // Mock da interface
      mockTokenGenerator,    // Mock da interface
    );
  });
});
```

### Anti-padrão (evitado):
```typescript
// Service dependendo diretamente de implementações concretas
@Injectable()
export class IntentionsService {
  async approve(id: string) {
    // Dependência direta - difícil de testar e trocar
    const token = uuidv4();

    // Dependência direta - acoplado a implementação
    await sendEmailWithNodemailer(email, token);
  }
}
```

---

## Benefícios da Aplicação de SOLID no Projeto

### 1. Testabilidade
- Fácil criar mocks de interfaces
- Testes isolados de dependências externas
- Coverage alto facilitado

### 2. Manutenibilidade
- Código organizado e previsível
- Fácil localizar e corrigir bugs
- Mudanças isoladas e seguras

### 3. Extensibilidade
- Adicionar features sem quebrar existentes
- Trocar implementações facilmente
- Suporta crescimento do projeto

### 4. Reusabilidade
- Services compartilhados entre módulos
- Componentes desacoplados
- DRY (Don't Repeat Yourself)

### 5. Colaboração em Equipe
- Contratos claros (interfaces)
- Menos conflitos de merge
- Onboarding mais rápido

---

## Comparação: Antes vs Depois

### Antes (sem SOLID)
```typescript
@Injectable()
export class IntentionsService {
  async approve(id: string) {
    // Múltiplas responsabilidades
    const token = uuidv4(); // Gera token aqui
    const email = await this.getEmail(id);

    // Envia email diretamente
    const transporter = nodemailer.createTransport({...});
    await transporter.sendMail({...}); // Implementação concreta

    // Salva no banco
    await this.repository.save({...});
  }
}
```

### Depois (com SOLID)
```typescript
@Injectable()
export class IntentionsService {
  constructor(
    private readonly repository: Repository<Intention>,
    private readonly emailService: IEmailService,     // Abstração
    private readonly tokenGenerator: ITokenGenerator, // Abstração
  ) {}

  async approve(id: string) {
    const intention = await this.findOne(id);         // SRP
    this.validatePendingStatus(intention);            // SRP

    intention.status = IntentionStatus.APPROVED;
    await this.repository.save(intention);

    const invitation = await this.createInvitation(intention); // SRP
    await this.emailService.sendInvitationEmail(...);          // DIP

    return { intention, invitation };
  }

  // Métodos privados com responsabilidades únicas
  private validatePendingStatus(intention: Intention): void { }
  private async createInvitation(intention: Intention): Promise<Invitation> { }
}
```

---

## Conclusão

A aplicação rigorosa dos princípios SOLID resultou em:

- Código mais limpo e organizado
- Fácil manutenção e evolução
- Alta testabilidade (>70% coverage)
- Arquitetura escalável
- Baixo acoplamento, alta coesão
- Preparado para produção

