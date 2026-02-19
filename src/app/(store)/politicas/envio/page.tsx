import Link from 'next/link';
import { Icon } from '@/components/ui';

export default function EnvioPage() {
  return (
    <div className="pt-20">
      <div className="container-luxury py-16 md:py-24">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-foreground-muted">
          <Link href="/" className="hover:text-gold transition-colors">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Envio e Entrega</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
            Envio e Entrega
          </h1>

          <p className="text-foreground-muted text-lg leading-relaxed mb-12">
            Cada joia Mafira é cuidadosamente embalada e enviada com todo o carinho
            para que você receba uma experiência completa.
          </p>

          {/* Highlight Box */}
          <div className="p-8 bg-gold/10 border border-gold/30 mb-12">
            <div className="flex items-center gap-4">
              <Icon name="truck" size="xl" className="text-gold" />
              <div>
                <p className="text-gold font-display text-xl">
                  Frete Grátis
                </p>
                <p className="text-foreground-muted">
                  Para compras acima de R$ 500 em todo o Brasil
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-12 text-foreground-muted leading-relaxed">
            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Prazos de Entrega
              </h2>
              <p className="mb-6">
                O prazo de entrega é calculado a partir da confirmação do pagamento
                e varia de acordo com sua região:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-4 text-foreground">Região</th>
                      <th className="text-left py-4 text-foreground">Prazo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="py-4">São Paulo (capital)</td>
                      <td className="py-4">2 a 4 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="py-4">Sudeste</td>
                      <td className="py-4">3 a 6 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="py-4">Sul</td>
                      <td className="py-4">4 a 7 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="py-4">Centro-Oeste</td>
                      <td className="py-4">5 a 8 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="py-4">Nordeste</td>
                      <td className="py-4">6 a 10 dias úteis</td>
                    </tr>
                    <tr>
                      <td className="py-4">Norte</td>
                      <td className="py-4">8 a 12 dias úteis</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-foreground-subtle mt-4">
                * Prazos podem variar em períodos de alta demanda ou feriados.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Valores de Frete
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  <span>
                    <strong className="text-foreground">Grátis</strong> para
                    compras acima de R$ 500
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  <span>
                    <strong className="text-foreground">A partir de R$ 19,90</strong>{' '}
                    para demais compras
                  </span>
                </li>
              </ul>
              <p className="mt-4">
                O valor exato do frete é calculado automaticamente no checkout,
                baseado no CEP de entrega.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Rastreamento
              </h2>
              <p>
                Após o envio, você receberá um e-mail com o código de rastreamento
                para acompanhar seu pedido em tempo real. Também é possível
                acompanhar pelo painel "Meus Pedidos" em sua conta.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Embalagem
              </h2>
              <p className="mb-4">
                Cada joia é embalada com cuidado especial:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Icon name="gift" size="sm" className="text-gold mt-1" />
                  Estojo premium exclusivo Mafira
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="gift" size="sm" className="text-gold mt-1" />
                  Flanela para polimento
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="gift" size="sm" className="text-gold mt-1" />
                  Cartão com instruções de cuidados
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="gift" size="sm" className="text-gold mt-1" />
                  Embalagem externa discreta e segura
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                Importante
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  Confira atentamente o endereço de entrega antes de finalizar o
                  pedido
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  Em caso de ausência, o entregador fará novas tentativas
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="check" size="sm" className="text-gold mt-1" />
                  Pedidos não retirados retornarão à Mafira após 3 tentativas
                </li>
              </ul>
            </section>

            <section className="p-6 bg-background-secondary border border-border">
              <h3 className="font-display text-xl tracking-wide mb-4 text-foreground">
                Dúvidas sobre sua entrega?
              </h3>
              <p>
                Entre em contato pelo e-mail{' '}
                <a
                  href="mailto:contato@mafira.com.br"
                  className="text-gold hover:text-gold-light"
                >
                  contato@mafira.com.br
                </a>{' '}
                ou WhatsApp{' '}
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
