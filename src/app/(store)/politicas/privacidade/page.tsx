import Link from 'next/link';

export default function PrivacidadePage() {
  return (
    <div className="pt-20">
      <div className="container-luxury py-16 md:py-24">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-foreground-muted">
          <Link href="/" className="hover:text-gold transition-colors">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Política de Privacidade</span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
            Política de Privacidade
          </h1>

          <p className="text-foreground-muted text-lg leading-relaxed mb-12">
            A Mafira está comprometida com a proteção da sua privacidade. Esta
            política descreve como coletamos, usamos e protegemos suas informações
            pessoais.
          </p>

          <div className="space-y-12 text-foreground-muted leading-relaxed">
            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                1. Informações que Coletamos
              </h2>
              <p className="mb-4">Coletamos as seguintes informações:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Número de telefone</li>
                <li>Endereço de entrega e cobrança</li>
                <li>CPF (para emissão de nota fiscal)</li>
                <li>Informações de pagamento (processadas de forma segura)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                2. Como Usamos suas Informações
              </h2>
              <p className="mb-4">Utilizamos suas informações para:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Processar e entregar seus pedidos</li>
                <li>Enviar atualizações sobre seu pedido</li>
                <li>Fornecer suporte ao cliente</li>
                <li>
                  Enviar comunicações de marketing (apenas com seu consentimento)
                </li>
                <li>Melhorar nossos produtos e serviços</li>
                <li>Cumprir obrigações legais</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                3. Proteção de Dados
              </h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais para
                proteger suas informações pessoais contra acesso não autorizado,
                alteração, divulgação ou destruição. Utilizamos criptografia SSL
                para proteger dados transmitidos e armazenamos informações em
                servidores seguros.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                4. Compartilhamento de Dados
              </h2>
              <p className="mb-4">
                Não vendemos suas informações pessoais. Podemos compartilhar dados
                com:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Processadores de pagamento (Stripe, PagSeguro)</li>
                <li>Transportadoras para entrega</li>
                <li>Serviços de e-mail marketing (com seu consentimento)</li>
                <li>Autoridades legais, quando exigido por lei</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                5. Cookies
              </h2>
              <p>
                Utilizamos cookies para melhorar sua experiência de navegação,
                lembrar suas preferências e analisar o uso do site. Você pode
                configurar seu navegador para recusar cookies, mas isso pode afetar
                algumas funcionalidades do site.
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                6. Seus Direitos (LGPD)
              </h2>
              <p className="mb-4">
                De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem
                direito a:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Acessar seus dados pessoais</li>
                <li>Corrigir dados incompletos ou incorretos</li>
                <li>Solicitar a exclusão de seus dados</li>
                <li>Revogar seu consentimento</li>
                <li>Solicitar a portabilidade de seus dados</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                7. Contato
              </h2>
              <p>
                Para exercer seus direitos ou esclarecer dúvidas sobre esta
                política, entre em contato conosco:
              </p>
              <div className="mt-4 p-6 bg-background-secondary border border-border">
                <p>
                  <strong className="text-foreground">E-mail:</strong>{' '}
                  <a
                    href="mailto:privacidade@mafira.com.br"
                    className="text-gold hover:text-gold-light"
                  >
                    privacidade@mafira.com.br
                  </a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl tracking-wide mb-6 text-foreground">
                8. Atualizações
              </h2>
              <p>
                Esta política pode ser atualizada periodicamente. A versão mais
                recente estará sempre disponível em nosso site. Data da última
                atualização: Janeiro de 2026.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
