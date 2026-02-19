import Link from 'next/link';
import { Icon } from '@/components/ui';

export default function TrocasPage() {
  return (
    <div className="pt-20">
      <div className="container-luxury py-16 md:py-24">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-foreground-muted">
          <Link href="/" className="hover:text-gold transition-colors">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Trocas e Devoluções</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
            Trocas e Devoluções
          </h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-foreground-muted text-lg leading-relaxed mb-12">
              Na Mafira, queremos que você esteja completamente satisfeita com sua
              compra. Por isso, oferecemos uma política de trocas e devoluções
              simples e transparente.
            </p>

            <section className="mb-12">
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Prazo para Troca ou Devolução
              </h2>
              <p className="text-foreground-muted leading-relaxed">
                Você tem até <strong className="text-foreground">7 dias corridos</strong> após
                o recebimento do produto para solicitar troca ou devolução, conforme
                previsto no Código de Defesa do Consumidor.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Condições para Troca ou Devolução
              </h2>
              <ul className="space-y-4 text-foreground-muted">
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  O produto deve estar em perfeito estado, sem sinais de uso
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  A embalagem original deve estar intacta
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  Acompanhar todos os acessórios e tags originais
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  Apresentar a nota fiscal
                </li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Como Solicitar
              </h2>
              <ol className="space-y-6 text-foreground-muted">
                <li className="flex gap-4">
                  <span className="text-gold font-display text-xl">1.</span>
                  <div>
                    <strong className="text-foreground block mb-1">Entre em contato</strong>
                    Envie um e-mail para{' '}
                    <a
                      href="mailto:contato@mafira.com.br"
                      className="text-gold hover:text-gold-light"
                    >
                      contato@mafira.com.br
                    </a>{' '}
                    informando o número do pedido e o motivo da solicitação.
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-gold font-display text-xl">2.</span>
                  <div>
                    <strong className="text-foreground block mb-1">
                      Aguarde a aprovação
                    </strong>
                    Nossa equipe analisará sua solicitação e responderá em até 48
                    horas úteis com as instruções de envio.
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-gold font-display text-xl">3.</span>
                  <div>
                    <strong className="text-foreground block mb-1">
                      Envie o produto
                    </strong>
                    Após aprovação, envie o produto seguindo as instruções
                    recebidas. O frete de devolução é por nossa conta.
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-gold font-display text-xl">4.</span>
                  <div>
                    <strong className="text-foreground block mb-1">
                      Receba seu reembolso ou troca
                    </strong>
                    Após recebermos e analisarmos o produto, processaremos o
                    reembolso ou enviaremos a nova peça em até 7 dias úteis.
                  </div>
                </li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Reembolso
              </h2>
              <p className="text-foreground-muted leading-relaxed mb-4">
                O reembolso será realizado na mesma forma de pagamento utilizada na
                compra:
              </p>
              <ul className="space-y-3 text-foreground-muted">
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  <strong className="text-foreground">PIX:</strong> em até 3 dias úteis
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  <strong className="text-foreground">Cartão de crédito:</strong> em até 2 faturas
                </li>
              </ul>
            </section>

            <section className="p-6 bg-background-secondary border border-border">
              <h3 className="font-display text-xl tracking-wide mb-4 text-foreground">
                Dúvidas?
              </h3>
              <p className="text-foreground-muted">
                Entre em contato conosco pelo e-mail{' '}
                <a
                  href="mailto:contato@mafira.com.br"
                  className="text-gold hover:text-gold-light"
                >
                  contato@mafira.com.br
                </a>{' '}
                ou pelo WhatsApp{' '}
                <a
                  href="https://wa.me/5511999999999"
                  className="text-gold hover:text-gold-light"
                >
                  (11) 99999-9999
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
