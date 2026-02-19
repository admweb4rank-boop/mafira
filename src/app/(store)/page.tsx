'use client';

import Link from 'next/link';
import { Icon, Button } from '@/components/ui';
import { formatPrice } from '@/lib/utils';
import { useFeaturedProducts } from '@/lib/hooks/use-products';

// Benefícios
const benefits = [
  {
    icon: 'shield',
    title: 'Prata 925',
    description: 'Qualidade certificada',
  },
  {
    icon: 'star',
    title: 'Design Autoral',
    description: 'Peças exclusivas',
  },
  {
    icon: 'gift',
    title: 'Edição Limitada',
    description: 'Coleções únicas',
  },
  {
    icon: 'truck',
    title: 'Embalagem Premium',
    description: 'Experiência completa',
  },
];

// Depoimentos
const testimonials = [
  {
    id: '1',
    text: 'Cada peça carrega uma energia única. Meu anel Selene é meu amuleto diário.',
    author: 'Marina S.',
    location: 'São Paulo',
  },
  {
    id: '2',
    text: 'A qualidade é impecável. A embalagem chegou como um presente para mim mesma.',
    author: 'Carla M.',
    location: 'Rio de Janeiro',
  },
  {
    id: '3',
    text: 'Não é apenas uma joia, é uma extensão de quem sou.',
    author: 'Beatriz L.',
    location: 'Belo Horizonte',
  },
];



export default function HomePage() {
  const { data: featuredProductsResponse, isLoading: isLoadingProducts } = useFeaturedProducts();
  const displayedProducts = Array.isArray(featuredProductsResponse?.products)
    ? featuredProductsResponse!.products
    : [];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-background">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{
              backgroundImage: `url('/images/hero-bg.svg')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in-up">
          <p className="text-gold text-sm tracking-[0.4em] uppercase mb-6">
            Joalheria Mística
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl tracking-wide mb-8">
            Mística. Elegante.{' '}
            <span className="text-gold-gradient">Rara.</span>
          </h1>
          <p className="text-foreground-muted text-lg md:text-xl max-w-xl mx-auto mb-12">
            Joias artesanais em prata 925 que celebram a força e a beleza
            feminina através de símbolos ancestrais.
          </p>
          <Link
            href="/joias"
            className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-gold hover:text-gold-light transition-colors group"
          >
            Explorar joias
            <Icon
              name="arrowRight"
              size="sm"
              className="group-hover:translate-x-2 transition-transform"
            />
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Icon name="chevronDown" size="lg" className="text-foreground-subtle" />
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-display text-3xl md:text-4xl lg:text-5xl leading-relaxed tracking-wide">
              Joias que <span className="text-gold">protegem</span>.<br />
              Beleza que atravessa o <span className="text-gold">tempo</span>.<br />
              <span className="text-gold-gradient">Mafira</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 md:py-32 bg-background-secondary">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Coleção
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              Destaques
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {isLoadingProducts ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-square bg-background-tertiary mb-4" />
                  <div className="h-6 bg-background-tertiary rounded mb-2 w-3/4" />
                  <div className="h-4 bg-background-tertiary rounded w-1/2" />
                </div>
              ))
            ) : (
              displayedProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/joias/${product.slug}`}
                  className="group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="relative aspect-square bg-background-tertiary overflow-hidden mb-4">
                    {product.images && product.images[0] ? (
                      <img
                        src={product.images[0].url}
                        alt={product.name}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <img
                        src="/file.svg"
                        alt={product.name}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-display text-lg tracking-wide group-hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-foreground-muted mt-1">
                    {formatPrice(Number(product.price))}
                  </p>
                </Link>
              ))
            )}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/joias"
              className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-gold hover:text-gold-light transition-colors group"
            >
              Ver todas as joias
              <Icon
                name="arrowRight"
                size="sm"
                className="group-hover:translate-x-2 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative aspect-[4/5] bg-background-secondary overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                <span className="text-foreground-subtle text-sm">
                  Imagem conceitual
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="lg:pl-8">
              <p className="text-gold text-sm tracking-[0.3em] uppercase mb-6">
                Nossa História
              </p>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-8">
                A Origem de
                <span className="text-gold-gradient block">Mafira</span>
              </h2>
              <div className="space-y-6 text-foreground-muted leading-relaxed">
                <p>
                  Mafira nasceu da crença de que as joias são mais do que
                  adornos — são talismãs que carregam histórias, intenções e
                  a energia de quem as usa.
                </p>
                <p>
                  Cada peça é criada artesanalmente, inspirada em símbolos
                  ancestrais de proteção e força feminina, usando prata 925
                  de alta qualidade e acabamento impecável.
                </p>
              </div>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-gold hover:text-gold-light transition-colors group mt-10"
              >
                Conheça Mafira
                <Icon
                  name="arrowRight"
                  size="sm"
                  className="group-hover:translate-x-2 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 md:py-32 bg-background-secondary border-y border-border">
        <div className="container-luxury">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-6 text-gold">
                  <Icon name={benefit.icon} size="xl" />
                </div>
                <h3 className="font-display text-lg tracking-wide mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-foreground-muted">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-luxury">
          <div className="text-center mb-16">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Depoimentos
            </p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide">
              O que dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-8 bg-background-secondary border border-border hover:border-gold/30 transition-colors"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      name="starFilled"
                      size="sm"
                      className="text-gold"
                    />
                  ))}
                </div>
                <p className="text-foreground-muted leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-foreground-subtle">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-background-tertiary">
        <div className="container-luxury text-center">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-8">
            Encontre sua <span className="text-gold-gradient">joia</span>
          </h2>
          <p className="text-foreground-muted text-lg max-w-xl mx-auto mb-12">
            Descubra a peça perfeita que ressoa com sua essência e protege sua jornada.
          </p>
          <Button variant="primary" size="lg" asChild>
            <Link href="/joias">Explorar coleção</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
