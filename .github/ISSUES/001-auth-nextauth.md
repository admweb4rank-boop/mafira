# Implementar autenticação com NextAuth + Prisma Adapter

Contexto
- Endpoints e UI precisam de autenticação real. Atualmente muitos endpoints aceitam `x-user-id` para testes.

Tarefas
- [ ] Adicionar NextAuth com Prisma Adapter (`src/pages/api/auth/[...nextauth].ts` ou `src/app/api/auth` conforme App Router)
- [ ] Migrar sessão para cookies (server-side) e garantir acesso em API routes
- [ ] Atualizar endpoints (cart/checkout/orders) para extrair `userId` da sessão
- [ ] Implementar páginas de Login/Registro/Recuperação (UI)
- [ ] Proteger rotas admin/conta com middleware

Critérios de aceite
- Autenticação funciona (login/logout) e session é acessível server-side
- Endpoints não dependem de header `x-user-id`
- Páginas protegidas redirecionam usuários não autorizados

Estimativa: 3–5 dias

Labels: backend, auth, high-priority
