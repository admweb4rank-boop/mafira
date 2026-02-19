# Roadmap para Finalização 100% — Mafira

## Sumário executivo ✅
Plano objetivo, priorizado e com critérios de aceite para levar o projeto da situação atual (core implementado) até a entrega completa (MVP + Admin + deploy). Prioridade imediata: Autenticação, sincronização de carrinho, integração de checkout (fluxo end-to-end).

---

## 1) Últimas implementações (detectadas no código)
- API de Produtos e Categorias — concluída
- API de Carrinho — GET/POST/PATCH/DELETE implementadas
- API de Checkout — cria pedidos, atualiza estoque e limpa carrinho
- Validação de cupons — endpoint disponível
- Hooks de cliente (`useCart`, `useProducts`, `useCategories`) — implementados
- Prisma schema + seed — implementados
- Páginas store (home, lista de joias, produto) — integradas com API

## 2) Gaps principais (o que falta)
- Autenticação/Autorização (NextAuth + middleware)
- Sincronização cliente ↔ servidor do carrinho (UI atualmente usa mock/localStorage)
- Integração de pagamento (Stripe ou Mercado Pago)
- Área do cliente (pedidos, perfil, endereços, favoritos)
- Painel Admin (CRUD de produtos, visão de pedidos, relatórios)
- Testes automatizados + CI/CD
- SEO / otimizações de performance / imagens
- Documentação de deploy (VPS / Vercel) e variáveis de ambiente

## 3) Estratégia de entrega (MVP → Full)
1. Core e segurança (Auth + Cart Sync + Checkout end-to-end) — lançável como MVP.
2. Área do cliente + histórico de pedidos + favoritos.
3. Painel admin básico (gestão pedidos/produtos).
4. Testes, SEO, performance e deploy.

## 4) Roadmap detalhado (tarefas, critérios de aceite, estimativas)
Observação: estimativas por desenvolvedor full‑stack experiente, em dias úteis.

Sprint A — "Core e Autenticação" (4–6 dias)
- Implementar NextAuth com Prisma Adapter (AC: login/logout, session em SSR/API)
- Atualizar endpoints para usar sessão (remover `x-user-id`) (AC: endpoints autorizam/identificam usuário corretamente)
- Proteção de rotas (middleware) (AC: /admin e /conta requerem sessão/role)

Sprint B — "Carrinho & Checkout (integração)" (3–5 dias)
- Sincronizar estado do carrinho local com DB (merge on login) (AC: nenhum item perdido, prioridade preservada)
- Conectar `carrinho` e `checkout` UI às APIs existentes (AC: fluxo compra finaliza e cria pedido real)
- Implementar fluxo de pagamento mock / endpoint para provider (AC: pedido criado; success/error tratados)

Sprint C — "Pagamento e Pós-compra" (4–7 dias)
- Integrar provedor de pagamento (escolha: Stripe ou Mercado Pago) (AC: pagamento real aprovado/rejeitado e webhook tratado)
- Atualizar `checkout/sucesso` com dados reais do pedido

Sprint D — "Admin + Conta do Usuário" (6–10 dias)
- Painel admin (lista pedidos, ver detalhe, atualizar status)
- Área do cliente (meus pedidos, endereços, editar perfil)

Sprint E — "Polimento, Tests e Deploy" (3–6 dias)
- Testes unitários e e2e para fluxo compra
- SEO básico, sitemap, meta tags, imagens otimizadas
- CI (GitHub Actions) + instruções de deploy (Vercel ou Docker/VPS)

Estimativa total (MVP completo): ~3–6 semanas dependendo do escopo (pagamento + admin extras).

## 5) Critérios de aceite (exemplos)
- Cadastro/login funciona e sessão está disponível em endpoints server-side
- Usuário consegue adicionar ao carrinho, ir ao checkout e criar pedido real
- Pagamento (mock ou real) retorna estado e atualiza pagamentoDoPedido
- Admin consegue listar pedidos e alterar status
- Build de produção executa e deploya sem erros

## 6) Riscos & Mitigações
- Integração de pagamento (variabilidade de provider): começar com mock + webhooks simulados, depois integrar provider real.
- Autenticação: usar NextAuth + Prisma adapter (padrão seguro e bem documentado).
- Sincronização carrinho: testar merge com casos (duplicatas, conflito de quantidades).

## 7) Próximos passos imediatos (ordem sugerida)
1. Implementar NextAuth (Prisma adapter) — desbloqueia endpoints protegidos. ✅
2. Atualizar endpoints para ler userId da sessão. ✅
3. Conectar UI do carrinho/checkout às APIs existentes. ✅
4. Implementar pagamento mock e planejar provider real.
5. Criar issues e PRs para as tasks prioritárias (feito). ✅

## 8) Entregáveis que eu posso preparar agora (se quiser)
- Branch + PR com configuração NextAuth inicial (Prisma adapter)
- Branch + PR integrando `useCart` com `/api/cart` (UI)
- Integração de checkout + mock payments
- Issues e checklist (já criados no repositório)

---

Se quiser, eu crio as issues/PRs e começo a implementação por ordem de prioridade (NextAuth → Cart sync → Checkout). Deseja que eu inicie a implementação agora? 👇

- [ ] Começar por NextAuth (recomendado)
- [ ] Começar por sincronização do carrinho
- [ ] Começar pela integração de pagamento

