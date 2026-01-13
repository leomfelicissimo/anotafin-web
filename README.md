# Anotafin

App simples para casais/famílias anotarem despesas. Focado em baixa fricção, design feliz e agilidade.

## Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                      Frontend                           │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Next.js + React + Tailwind + Framer Motion     │   │
│  └─────────────────────────────────────────────────┘   │
│                         │                               │
│         ┌───────────────┴───────────────┐              │
│         ▼                               ▼              │
│  ┌─────────────┐                ┌─────────────────┐    │
│  │  Supabase   │                │   API Routes    │    │
│  │    Auth     │                │   (Next.js)     │    │
│  │  (apenas)   │                │                 │    │
│  └─────────────┘                └────────┬────────┘    │
└──────────────────────────────────────────┼─────────────┘
                                           │
                                           ▼
                                   ┌───────────────┐
                                   │    Prisma     │
                                   │     ORM       │
                                   └───────┬───────┘
                                           │
                                           ▼
                                   ┌───────────────┐
                                   │  PostgreSQL   │
                                   │  (Supabase)   │
                                   └───────────────┘
```

**Supabase Auth**: Usado APENAS para autenticação (login/signup)
**Prisma**: Usado para TODAS as operações de banco de dados
**API Routes**: Intermediam as requisições do frontend para o Prisma

## Funcionalidades

- **Mobile First**: Design otimizado para celulares
- **Rápido**: Adicione despesas em segundos
- **Ranking**: Veja onde você mais gasta
- **Histórico**: Gastos por mês
- **Multi-usuário**: Convide familiares para compartilhar despesas
- **Design Brasileiro**: Cores suaves inspiradas na bandeira

## Tecnologias

- [Next.js](https://nextjs.org/) - Framework React
- [Prisma](https://www.prisma.io/) - ORM para banco de dados
- [Supabase Auth](https://supabase.com/) - Autenticação
- [Tailwind CSS](https://tailwindcss.com/) - Estilização
- [Framer Motion](https://www.framer.com/motion/) - Animações

## Configuração

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase Auth
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon

# Prisma - Database Connection
# Encontre em: Supabase Dashboard > Settings > Database > Connection string
DATABASE_URL="postgresql://postgres.[ref]:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[ref]:[PASSWORD]@[HOST]:5432/postgres"

# SEO (opcional, mas recomendado para produção)
NEXT_PUBLIC_SITE_URL=https://anotafin.com
```

### 3. Criar as Tabelas

```bash
# Gerar Prisma Client
npm run db:generate

# Criar tabelas no banco
npm run db:push
```

### 4. Rodar o Projeto

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run db:generate` - Gera Prisma Client
- `npm run db:push` - Aplica schema ao banco
- `npm run db:migrate` - Cria migration
- `npm run db:studio` - Interface visual do banco

## Estrutura do Banco

- **families**: Grupos familiares
- **family_members**: Usuários em cada família
- **expenses**: Despesas
- **invitations**: Convites para novos membros

## API Routes

- `GET/POST /api/family` - Buscar/criar família do usuário
- `GET/POST/DELETE /api/expenses` - CRUD de despesas
- `GET/POST/PATCH /api/invitations` - Gerenciar convites

## SEO

A aplicação inclui configuração completa de SEO:

- **Metadata**: Open Graph, Twitter Cards, keywords
- **Sitemap**: Gerado automaticamente em `/sitemap.xml`
- **Robots.txt**: Configurado em `/robots.txt` e `/robots` (Next.js route)
- **Structured Data**: Pronto para adicionar JSON-LD se necessário

Configure `NEXT_PUBLIC_SITE_URL` no `.env.local` com a URL de produção para otimizar o SEO.

## Migrando para Outro Banco

Como usamos Prisma, é fácil migrar para outro provedor:

1. Atualize o `DATABASE_URL` e `DIRECT_URL` no `.env.local`
2. Execute `npm run db:push`
3. Pronto!

O Prisma abstrai as diferenças entre bancos PostgreSQL, MySQL, SQLite, etc.
