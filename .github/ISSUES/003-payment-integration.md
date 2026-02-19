# Integrar mecanismo de pagamento (mock → provider)

Contexto
- `src/app/api/checkout/route.ts` cria pedidos, mas o frontend usa fluxo de pagamento mock.
- Dependência `stripe` já presente no package.json; `mercado-pago` não implementado.

Tarefas
- [ ] Implementar endpoint de pagamento mock (se não existir)
- [ ] Implementar integração com provider escolhido (Stripe recomendado para testes; Mercado Pago para Brasil)
- [ ] Implementar webhooks para atualização de status de pagamento
- [ ] Atualizar UI do checkout para redirecionar / exibir status do pagamento

Critérios de aceite
- Fluxo de pagamento mock cria pedido e retorna sucesso/erro
- Integração com Stripe (ou Mercado Pago) realiza autorização e confirma pagamento via webhook
- Pagamentos aprovados atualizam `paymentStatus` do pedido

Estimativa: 2–5 dias (dependendo do provider)

Labels: backend, payments, high-priority
