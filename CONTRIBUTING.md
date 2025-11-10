# Guia de Contribuição

## Padrões de Código

### Backend (NestJS)

#### Estrutura de Módulos

```
src/modules/[nome-modulo]/
├── entities/          # Entidades TypeORM
├── dto/              # Data Transfer Objects
├── [nome].controller.ts
├── [nome].service.ts
└── [nome].module.ts
```

#### Convenções de Nomenclatura

- **Arquivos**: kebab-case (ex: `user-profile.service.ts`)
- **Classes**: PascalCase (ex: `UserProfileService`)
- **Variáveis/Funções**: camelCase (ex: `getUserProfile`)
- **Constantes**: UPPER_SNAKE_CASE (ex: `MAX_RETRY_ATTEMPTS`)

#### DTOs

```typescript
import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;
}
```

#### Services

```typescript
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findOne(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
```

#### Controllers

```typescript
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = await this.usersService.findOne(id);
    return {
      data: user,
    };
  }
}
```

### Frontend (Next.js)

#### Estrutura de Componentes

```
components/
├── ui/              # Componentes base (shadcn)
├── forms/           # Formulários específicos
├── layout/          # Componentes de layout
└── features/        # Componentes de features
```

#### Componentes

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
```

#### Hooks Customizados

```typescript
export function useMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      const response = await api.get('/members');
      setMembers(response.data.data);
    } finally {
      setLoading(false);
    }
  };

  return { members, loading, refresh: loadMembers };
}
```

## Git Workflow

### Commits

Use Conventional Commits:

```
feat: adiciona sistema de notificações
fix: corrige validação de email
docs: atualiza README com instruções
test: adiciona testes do UserService
refactor: melhora estrutura de pastas
style: formata código com prettier
chore: atualiza dependências
```

### Branches

- `main` - Produção
- `develop` - Desenvolvimento
- `feature/nome-da-feature` - Features
- `fix/nome-do-bug` - Correções
- `refactor/nome` - Refatorações

### Pull Requests

1. Crie uma branch a partir de `develop`
2. Implemente a feature/fix
3. Escreva testes
4. Atualize documentação se necessário
5. Abra PR para `develop`
6. Aguarde review

## Testes

### Backend - Jest

```typescript
describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should find user by id', async () => {
    const result = await service.findOne('1');
    expect(result).toBeDefined();
  });
});
```

### Cobertura Mínima

- Unitários: 70%
- Integração: Features críticas
- E2E: Fluxos principais

## Code Review

### Checklist

- [ ] Código segue padrões do projeto
- [ ] Testes implementados e passando
- [ ] Documentação atualizada
- [ ] Sem console.logs desnecessários
- [ ] Tratamento de erros adequado
- [ ] Variáveis de ambiente documentadas
- [ ] Performance considerada
- [ ] Segurança verificada

## Performance

### Backend

- Use índices no banco de dados
- Implemente paginação
- Use eager/lazy loading apropriado
- Cache queries frequentes

### Frontend

- Use React.memo para componentes pesados
- Implemente lazy loading de rotas
- Otimize imagens com next/image
- Minimize re-renders desnecessários

## Segurança

### Checklist

- [ ] Validação de inputs (client e server)
- [ ] Sanitização de dados
- [ ] Proteção contra SQL Injection
- [ ] Proteção contra XSS
- [ ] CORS configurado corretamente
- [ ] Secrets em variáveis de ambiente
- [ ] Rate limiting em endpoints sensíveis
- [ ] HTTPS em produção

## Documentação

### Comentários

```typescript
/**
 * Cria um novo membro no sistema
 * @param createMemberDto - Dados do membro
 * @returns Membro criado
 * @throws ConflictException se email já existir
 */
async create(createMemberDto: CreateMemberDto): Promise<Member> {
  // Implementation
}
```

### README

- Atualize se adicionar novas features
- Documente novas variáveis de ambiente
- Inclua exemplos de uso
- Mantenha troubleshooting atualizado

## Dependências

### Adicionar Nova Dependência

1. Avalie necessidade real
2. Verifique licença
3. Verifique vulnerabilidades (npm audit)
4. Documente no README
5. Atualize package.json com versão exata

### Atualizar Dependências

```bash
# Verificar atualizações
npm outdated

# Atualizar com cuidado
npm update

# Testar após atualização
npm test
```

## Deploy

### Checklist Pré-Deploy

- [ ] Testes passando
- [ ] Build sem erros
- [ ] Variáveis de ambiente configuradas
- [ ] Migrations aplicadas
- [ ] Backup do banco de dados
- [ ] Monitoramento ativo

### Rollback

Se algo der errado:

1. Volte para versão anterior
2. Restaure backup do banco se necessário
3. Investigue o problema
4. Corrija e re-deploi

## Suporte

Para dúvidas sobre contribuição:

1. Consulte a documentação
2. Revise PRs anteriores
3. Pergunte no chat da equipe
4. Abra uma issue para discussão

---

Obrigado por contribuir!
