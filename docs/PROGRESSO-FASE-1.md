# 📊 Progresso - FASE 1: Infraestrutura de Dados

## ✅ Concluído

### 1.1 - Configuração do Banco de Dados
- ✅ PostgreSQL 12 configurado
- ✅ Banco de dados `mafira` criado
- ✅ Usuário `mafira` com permissões configuradas
- ✅ Autenticação MD5 via pg_hba.conf

**Credenciais:**
```
Host: 127.0.0.1
Port: 5432
Database: mafira
User: mafira
Password: mafira123
```

### 1.2 - Schema Prisma
- ✅ 13 Modelos implementados:
  - User (usuários e admin)
  - Product (produtos)
  - Category (categorias)
  - ProductImage (imagens de produtos)
  - ProductVariant (variantes/tamanhos)
  - Cart (carrinho de compras)
  - CartItem (itens do carrinho)
  - Order (pedidos)
  - OrderItem (itens do pedido)
  - Review (avaliações)
  - Coupon (cupons de desconto)
  - WishlistItem (favoritos)
  - Address (endereços de entrega)

**Enums:**
- UserRole: CUSTOMER, ADMIN
- OrderStatus: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED
- PaymentStatus: PENDING, APPROVED, DECLINED, REFUNDED
- CouponType: PERCENTAGE, FIXED

### 1.3 - Dados Iniciais (Seed)
✅ Seed executado com sucesso:
- 1 usuário admin (admin@mafira.com.br)
- 1 usuário cliente teste (cliente@teste.com)
- 5 produtos de joalheria:
  - Anel Selene
  - Colar Ártemis  
  - Brinco Hécate
  - Pulseira Nyx
  - Anel Ísis
- 4 categorias (Anéis, Colares, Brincos, Pulseiras)
- 2 cupons promocionais

✅ Observações recentes:
- Imagens de exemplo adicionadas e servidas por `/images/products/*` (Destaques exibindo imagens)
- E2E Playwright adicionados (`e2e/products.spec.ts`, `e2e/homepage.spec.ts`)
- Workflow CI (`.github/workflows/ci.yml`) criado para rodar build + seed + E2E em PRs/pushs

### 1.4 - API Routes (REST)
✅ 3 endpoints criados e funcionais:

**GET /api/products**
- Lista produtos com paginação
- Filtros: categoria, busca, featured
- Inclui: imagens, categorias, variantes
- Retorna: { products[], pagination }

**GET /api/products/[slug]**
- Detalhe completo do produto
- Inclui: imagens, categorias, variantes, reviews
- Produtos relacionados (mesma categoria)
- Retorna: { product, relatedProducts[] }

**GET /api/categories**
- Lista todas as categorias ativas
- Ordenação por nome
- Retorna: { categories[] }

### 1.5 - React Query Integration
✅ Configuração completa:
- **QueryProvider** configurado no layout raiz
- **Axios client** com interceptors de autenticação
- **Custom hooks** criados:
  - `useProducts(filters)` - Lista de produtos
  - `useProduct(slug)` - Produto individual
  - `useFeaturedProducts()` - Produtos em destaque
  - `useCategories()` - Categorias

**Configuração:**
- Stale time: 60 segundos
- Cache habilitado
- Refetch on window focus desabilitado

### 1.6 - Páginas Frontend Integradas
✅ 3 páginas conectadas às APIs reais:

**src/app/(store)/page.tsx**
- Home com produtos em destaque
- Loading states (skeletons)
- Imagens dinâmicas dos produtos

**src/app/(store)/joias/page.tsx**
- Listagem de produtos
- Filtros por categoria (dinâmicos)
- Filtros por faixa de preço
- Loading skeletons
- Estado vazio

**src/app/(store)/joias/[slug]/page.tsx**
- Detalhe do produto
- Galeria de imagens dinâmica
- Variantes (tamanhos) com controle de estoque
- Produtos relacionados
- Loading states

## 📦 Pacotes Instalados
```json
{
  "@prisma/client": "5.22.0",
  "prisma": "5.22.0",
  "@tanstack/react-query": "^5.62.11",
  "axios": "^1.7.9",
  "bcryptjs": "^2.4.3"
}
```

## 🗂 Estrutura de Arquivos Criados

```
mafira/
├── prisma/
│   ├── schema.prisma         # Schema completo
│   ├── seed.ts               # Script de seed
│   └── migrations/           # Migrações
├── src/
│   ├── lib/
│   │   ├── db/
│   │   │   └── prisma.ts     # Cliente Prisma singleton
│   │   ├── api/
│   │   │   └── client.ts     # Cliente Axios configurado
│   │   └── hooks/
│   │       ├── use-products.ts
│   │       └── use-categories.ts
│   ├── providers/
│   │   └── query-provider.tsx
│   └── app/
│       ├── api/
│       │   ├── products/
│       │   │   ├── route.ts
│       │   │   └── [slug]/route.ts
│       │   └── categories/
│       │       └── route.ts
│       └── (store)/
│           ├── page.tsx        # ✅ Integrado
│           ├── joias/
│           │   ├── page.tsx    # ✅ Integrado
│           │   └── [slug]/
│           │       └── page.tsx # ✅ Integrado
└── .env.local                  # Variáveis de ambiente
```

## 🔧 Configurações

### .env.local
```bash
DATABASE_URL="postgresql://mafira:mafira123@127.0.0.1:5432/mafira"
```

### PostgreSQL
- Arquivo: `/etc/postgresql/12/main/pg_hba.conf`
- Regra: `host mafira mafira 127.0.0.1/32 md5`
- Status: ✅ Funcionando

## 🚀 Como Testar

### 1. Iniciar o servidor
```bash
cd /var/www/mafira
npm run dev
```

### 2. Acessar
- Frontend: http://localhost:3003
- API Products: http://localhost:3003/api/products
- API Categories: http://localhost:3003/api/categories

### 3. Testar endpoints
```bash
# Listar produtos
curl http://localhost:3003/api/products

# Produto por slug
curl http://localhost:3003/api/products/anel-selene

# Categorias
curl http://localhost:3003/api/categories

# Produtos em destaque
curl http://localhost:3003/api/products?featured=true

# Produtos por categoria
curl "http://localhost:3003/api/products?categoryId=<uuid>"
```

## 📝 Próximos Passos (Atualizado)

### Resumo de status (atual)
- ✅ APIs de Produtos e Categorias — concluídas e em uso
- ✅ API de Carrinho (GET, POST, PATCH, DELETE) — implementada
- ✅ API de Checkout — implementada (cria pedidos, atualiza estoque, limpa carrinho)
- ✅ Validação de cupons — implementada
- 🔁 Frontend: hooks de API (`useCart`, `useProducts`, `useCategories`) — implementados
- ⚠️ UI do carrinho/checkout ainda usa dados mock em algumas páginas — integração com API pendente
- 🔒 Autenticação (NextAuth) — não implementada (endpoints ainda usam header `x-user-id`)

### Prioridade imediata (alta)
- Implementar autenticação com NextAuth e adapter Prisma
- Sincronizar carrinho cliente ↔ servidor (merge localStorage ↔ DB ao logar)
- Integrar UI de `carrinho` e `checkout` com os endpoints reais
- Implementar middleware de rotas protegidas (admin/conta)

### Prioridade média
- Integração com provedor de pagamento (Stripe ou Mercado Pago) — decisão pendente
- Implementar área do cliente (pedidos, endereços, favoritos)
- Painel admin básico (visualizar/gerir pedidos e produtos)

### Prioridade baixa / polimento
- Testes automatizados (unit + e2e) para fluxo de compra
- SEO, imagens otimizadas e caching/CSS críticos
- Configurar CI/CD e deploy (Vercel ou VPS conforme preferência)

### Observações técnicas importantes
- Há um TODO no backend: extrair `userId` da sessão NextAuth (atualmente endpoints aceitam `x-user-id`).
- `src/app/(store)/carrinho/page.tsx` e `checkout/page.tsx` usam dados mock — precisam consumir `useCart`/checkout API.
- `src/app/(admin)` e `src/app/(store)/conta` ainda não implementados (pastas vazias).

---

**Última atualização**: 2026-02-17  
**Status**: FASE 1 - 80% Completo  
**Próxima ação**: Implementar NextAuth e integrar UI com APIs (carrinho/checkout)

## Checklist imediato (baixo nível)
- [ ] Configurar NextAuth (Prisma Adapter) e rotas de autenticação
- [ ] Atualizar endpoints para usar sessão (remover dependência de `x-user-id`)
- [ ] Conectar `useCart`/`useAddToCart` às páginas reais (`/carrinho`, product pages)
- [ ] Integrar `/api/checkout` com UI e adicionar fluxo de pagamento (mock/real)
- [ ] Criar páginas básicas de Admin (lista de pedidos, produtos)
- [ ] Documentar variáveis de ambiente e pipeline de deploy


