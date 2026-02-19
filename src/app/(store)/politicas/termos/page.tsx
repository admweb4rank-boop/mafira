import Link from 'next/link';

export default function TermosPage() {
  return (
    <div className="pt-20">
      <div className="container-luxury py-16 md:py-24">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-foreground-muted">
          <Link href="/" className="hover:text-gold transition-colors">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Termos de Uso</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
            Termos de Uso
          </h1>

          <p className="text-foreground-muted text-lg leading-relaxed mb-12">
            Ao acessar e utilizar o site da Mafira, você concorda com os termos e
            condições descritos abaixo. Leia atentamente antes de continuar.
          </p>

          <div className="space-y-12 text-foreground-muted leading-relaxed">
            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                1. Aceitação dos Termos
              </h2>
              <p>
                Ao acessar nosso site e realizar compras, você declara ter lido,
                compreendido e aceito estes Termos de Uso, bem como nossa Política
                de Privacidade. Caso não concorde com algum termo, solicitamos que
                não utilize nossos serviços.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                2. Produtos e Preços
              </h2>
              <ul className="list-disc list-inside space-y-3 ml-4">
                <li>
                  Os produtos exibidos estão sujeitos à disponibilidade de estoque.
                </li>
                <li>
                  As cores podem variar ligeiramente devido às configurações de
                  cada monitor.
                </li>
                <li>
                  Os preços podem ser alterados sem aviso prévio, mas pedidos já
                  confirmados mantêm o valor original.
                </li>
                <li>
                  Promoções e cupons têm validade limitada e podem ter condições
                  específicas.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                3. Pedidos e Pagamento
              </h2>
              <ul className="list-disc list-inside space-y-3 ml-4">
                <li>
                  A confirmação do pedido está sujeita à aprovação do pagamento.
                </li>
                <li>
                  Reservamo-nos o direito de cancelar pedidos em caso de suspeita
                  de fraude.
                </li>
                <li>
                  O prazo de entrega começa a contar após a confirmação do
                  pagamento.
                </li>
                <li>
                  Aceitamos PIX e cartão de crédito em até 3x sem juros.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                4. Entrega
              </h2>
              <ul className="list-disc list-inside space-y-3 ml-4">
                <li>
                  Realizamos entregas para todo o Brasil através dos Correios e
                  transportadoras parceiras.
                </li>
                <li>
                  O prazo de entrega varia de acordo com a região e é informado no
                  checkout.
                </li>
                <li>Frete grátis para compras acima de R$ 500.</li>
                <li>
                  O cliente é responsável por fornecer endereço correto e completo.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                5. Propriedade Intelectual
              </h2>
              <p>
                Todo o conteúdo do site, incluindo textos, imagens, logotipos,
                designs e fotografias, é de propriedade exclusiva da Mafira e está
                protegido por leis de direitos autorais. É proibida a reprodução,
                distribuição ou uso comercial sem autorização prévia por escrito.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                6. Garantia e Qualidade
              </h2>
              <p>
                Todas as nossas joias são confeccionadas em Prata 925 certificada e
                passam por rigoroso controle de qualidade. Oferecemos garantia de 1
                ano contra defeitos de fabricação, excluindo danos causados por mau
                uso, quedas ou contato com produtos químicos.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                7. Limitação de Responsabilidade
              </h2>
              <p>
                A Mafira não se responsabiliza por danos indiretos, incidentais ou
                consequenciais decorrentes do uso de nossos produtos ou serviços,
                exceto nos casos previstos em lei.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                8. Alterações nos Termos
              </h2>
              <p>
                Reservamo-nos o direito de modificar estes Termos de Uso a qualquer
                momento. As alterações entram em vigor imediatamente após a
                publicação no site. Recomendamos que você revise periodicamente
                esta página.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                9. Legislação Aplicável
              </h2>
              <p>
                Estes Termos de Uso são regidos pelas leis da República Federativa
                do Brasil. Qualquer disputa será resolvida no foro da comarca de
                São Paulo - SP.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                10. Contato
              </h2>
              <p>
                Para dúvidas sobre estes Termos de Uso, entre em contato:
              </p>
              <div className="mt-4 p-6 bg-background-secondary border border-border">
                <p className="mb-2">
                  <strong className="text-foreground">E-mail:</strong>{' '}
                  <a
                    href="mailto:contato@mafira.com.br"
                    className="text-gold hover:text-gold-light"
                  >
                    contato@mafira.com.br
                  </a>
                </p>
                <p>
                  <strong className="text-foreground">WhatsApp:</strong>{' '}
                  <a
                    href="https://wa.me/5511999999999"
                    className="text-gold hover:text-gold-light"
                  >
                    (11) 99999-9999
                  </a>
                </p>
              </div>
            </section>

            <p className="text-sm text-foreground-subtle pt-8 border-t border-border">
              Última atualização: Janeiro de 2026
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
