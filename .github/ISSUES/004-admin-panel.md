# Painel Admin básico (MVP)

Contexto
- Diretório `src/app/(admin)` existe mas está vazio. Painel admin é requerido para gerir pedidos/produtos/clientes.

Tarefas
- [ ] Criar layout/admin shell (autenticação e role=ADMIN)
- [ ] Lista de pedidos com filtros (status, data) e detalhe do pedido
- [ ] Atualizar status de pedido (PROCESSING, SHIPPED, DELIVERED, CANCELLED)
- [ ] Lista de produtos (CRUD básico)
- [ ] Logs/relatórios básicos (nº pedidos por dia, vendas)

Critérios de aceite
- Usuário com role ADMIN acessa painel
- Admin consegue atualizar status do pedido, e isso reflete no DB
- CRUD de produtos funciona e é refletido no site (produtos ativos/inativos)

Estimativa: 4–8 dias

Labels: admin, frontend, backend, medium-priority
