import Link from 'next/link';
import { Icon } from '@/components/ui';

const footerLinks = {
  institucional: [
    { name: 'Sobre a Mafira', href: '/sobre' },
    { name: 'Nossas Coleções', href: '/colecoes' },
    { name: 'Contato', href: '/contato' },
  ],
  ajuda: [
    { name: 'Trocas e Devoluções', href: '/politicas/trocas' },
    { name: 'Envio e Entrega', href: '/politicas/envio' },
    { name: 'Perguntas Frequentes', href: '/faq' },
  ],
  legal: [
    { name: 'Termos de Uso', href: '/politicas/termos' },
    { name: 'Privacidade', href: '/politicas/privacidade' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-background-secondary border-t border-border">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="container-luxury py-16">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-display text-2xl md:text-3xl tracking-wide mb-4">
              Receba novidades em primeira mão
            </h3>
            <p className="text-foreground-muted mb-8">
              Seja a primeira a conhecer novas coleções e edições limitadas.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 bg-background border border-border text-foreground placeholder:text-foreground-subtle focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gold text-background text-sm tracking-widest uppercase hover:bg-gold-light transition-colors"
              >
                Inscrever
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-2xl tracking-[0.3em] uppercase text-gold-gradient">
                Mafira
              </span>
            </Link>
            <p className="text-foreground-muted text-sm leading-relaxed mb-6">
              Joias que protegem.<br />
              Beleza que atravessa o tempo.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/mafira"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-foreground-muted hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <Icon name="instagram" size="lg" />
              </a>
            </div>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6 text-foreground">
              Institucional
            </h4>
            <ul className="space-y-4">
              {footerLinks.institucional.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ajuda */}
          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6 text-foreground">
              Ajuda
            </h4>
            <ul className="space-y-4">
              {footerLinks.ajuda.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6 text-foreground">
              Legal
            </h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground-muted hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container-luxury py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-foreground-subtle">
            <p>© 2026 Mafira. Todos os direitos reservados.</p>
            <div className="flex items-center gap-6">
              <span>Pagamento seguro</span>
              <span>•</span>
              <span>Envio para todo Brasil</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
