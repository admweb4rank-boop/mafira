# Sincronizar carrinho cliente ↔ servidor

Contexto
- `src/contexts/cart-context.tsx` mantém carrinho em localStorage.
- Existem endpoints e hooks (`/api/cart`, `useCart`, `useAddToCart`) que não estão totalmente integrados às páginas que usam mock data.

Tarefas
- [ ] Implementar merge localStorage ↔ DB no login (preservar quantidades)
- [ ] Atualizar `src/app/(store)/carrinho/page.tsx` para usar `useCart` / `useUpdateCartItem` / `useRemoveFromCart`
- [ ] Remover mocks e passar a usar dados reais do endpoint
- [ ] Garantir comportamento offline (fallback para localStorage)

Critérios de aceite
- Ao adicionar itens sem logar e depois logar, os itens são mesclados corretamente no DB
- Carrinho UI reflete o estado do servidor em tempo real via React Query
- Endpoints retornam subtotal e contagem correta

Estimativa: 1–2 dias

Labels: frontend, backend, medium-priority
