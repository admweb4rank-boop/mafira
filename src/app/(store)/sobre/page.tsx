import Link from 'next/link';
import { Icon } from '@/components/ui';

export default function SobrePage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-background-secondary">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto animate-fade-in-up">
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-6">
            Nossa Essência
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-wide">
            Conheça a <span className="text-gold-gradient">Mafira</span>
          </h1>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
                Manifesto
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide">
                O que nos move
              </h2>
            </div>

            <div className="space-y-8 text-foreground-muted text-lg leading-relaxed">
              <p>
                <span className="text-gold font-display text-2xl">M</span>afira
                nasceu da crença profunda de que as joias são muito mais do que
                simples adornos. São talismãs. Portadores de histórias, intenções
                e da energia de quem as usa.
              </p>

              <p>
                Em um mundo que corre cada vez mais rápido, escolhemos o caminho
                da lentidão consciente. Cada peça é desenhada com intenção,
                inspirada em símbolos ancestrais de proteção e força feminina,
                carregando significados que atravessam gerações.
              </p>

              <p>
                Trabalhamos exclusivamente com prata 925 de alta qualidade,
                aliando técnicas artesanais a um acabamento impecável. Nossas
                joias não seguem tendências passageiras — elas nascem para durar,
                para serem passadas adiante, para contar histórias.
              </p>

              <p>
                Mafira é para a mulher que reconhece sua própria magia. Que busca
                na delicadeza uma força silenciosa. Que entende que se adornar é
                um ato de poder.
              </p>
            </div>

            <div className="text-center mt-16">
              <p className="font-display text-3xl md:text-4xl tracking-wide">
                Joias que <span className="text-gold">protegem</span>.<br />
                Beleza que atravessa o <span className="text-gold">tempo</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 bg-background-secondary">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Nossos Valores
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              O que acreditamos
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-gold rounded-full flex items-center justify-center">
                <Icon name="star" size="lg" className="text-gold" />
              </div>
              <h3 className="font-display text-2xl tracking-wide mb-4">
                Autenticidade
              </h3>
              <p className="text-foreground-muted">
                Cada peça é única, criada com intenção e propósito. Não seguimos
                tendências — criamos o que ressoa com a alma.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-gold rounded-full flex items-center justify-center">
                <Icon name="shield" size="lg" className="text-gold" />
              </div>
              <h3 className="font-display text-2xl tracking-wide mb-4">
                Qualidade
              </h3>
              <p className="text-foreground-muted">
                Prata 925 certificada, acabamento impecável e atenção aos
                mínimos detalhes. Joias feitas para durar gerações.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 border border-gold rounded-full flex items-center justify-center">
                <Icon name="heart" size="lg" className="text-gold" />
              </div>
              <h3 className="font-display text-2xl tracking-wide mb-4">
                Significado
              </h3>
              <p className="text-foreground-muted">
                Inspiradas em símbolos ancestrais de proteção e força feminina,
                nossas joias carregam histórias e intenções.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-gold text-sm tracking-[0.3em] uppercase mb-6">
                Nossa História
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
                Do sonho à <span className="text-gold-gradient">realidade</span>
              </h2>
              <div className="space-y-6 text-foreground-muted leading-relaxed">
                <p>
                  Mafira nasceu do desejo de criar algo que fosse além do
                  superficial. Joias que não fossem apenas bonitas, mas que
                  carregassem propósito e significado.
                </p>
                <p>
                  Cada coleção é desenvolvida com cuidado, pesquisando símbolos
                  ancestrais de diversas culturas — desde deusas gregas até
                  arquétipos universais de feminilidade e proteção.
                </p>
                <p>
                  Nosso ateliê combina técnicas artesanais com tecnologia de
                  precisão, garantindo que cada peça seja perfeita em seus
                  detalhes e durável em sua essência.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative aspect-[4/5] bg-background-secondary">
                <div className="absolute inset-0 bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                  <span className="text-foreground-subtle">Imagem do ateliê</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 md:py-32 bg-background-secondary border-y border-border">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Nosso Processo
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              Como criamos
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                number: '01',
                title: 'Inspiração',
                description:
                  'Pesquisamos símbolos e histórias ancestrais para criar peças com significado.',
              },
              {
                number: '02',
                title: 'Design',
                description:
                  'Cada peça é desenhada à mão antes de ser modelada em 3D.',
              },
              {
                number: '03',
                title: 'Produção',
                description:
                  'Artesãos experientes criam cada joia com atenção aos detalhes.',
              },
              {
                number: '04',
                title: 'Entrega',
                description:
                  'Embalamos com carinho para que a experiência seja completa.',
              },
            ].map((step) => (
              <div key={step.number}>
                <span className="text-4xl font-display text-gold mb-4 block">
                  {step.number}
                </span>
                <h3 className="font-display text-xl tracking-wide mb-2">
                  {step.title}
                </h3>
                <p className="text-foreground-muted text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-luxury text-center">
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
            Descubra sua <span className="text-gold-gradient">joia</span>
          </h2>
          <p className="text-foreground-muted text-lg max-w-xl mx-auto mb-12">
            Explore nossa coleção e encontre a peça que ressoa com sua essência.
          </p>
          <Link
            href="/joias"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-background text-sm tracking-widest uppercase hover:bg-gold-light transition-colors"
          >
            Explorar joias
            <Icon name="arrowRight" size="sm" />
          </Link>
        </div>
      </section>
    </div>
  );
}
