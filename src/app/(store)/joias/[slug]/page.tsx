'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Icon, Button, Badge } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';
import { useParams } from 'next/navigation';
import { useProduct } from '@/lib/hooks/use-products';
import { useAddToCart } from '@/lib/hooks/use-cart';
import { useCart as useLocalCart } from '@/contexts/cart-context';

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'care'>('description');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const addToCartMutation = useAddToCart();
  const localCart = useLocalCart();

  // Fetch product data
  const { data: productData, isLoading, error } = useProduct(slug);

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="container-luxury py-8 md:py-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 animate-pulse">
            <div>
              <div className="aspect-square bg-background-secondary mb-4" />
              <div className="grid grid-cols-3 gap-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="aspect-square bg-background-secondary" />
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-12 bg-background-secondary rounded w-3/4" />
              <div className="h-8 bg-background-secondary rounded w-1/4" />
              <div className="h-24 bg-background-secondary rounded" />
              <div className="h-12 bg-background-secondary rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !productData) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground-muted mb-4">Produto não encontrado</p>
          <Link href="/joias" className="text-gold hover:text-gold-light transition-colors">
            Voltar para joias
          </Link>
        </div>
      </div>
    );
  }

  const { product, relatedProducts } = productData;

  const handleAddToCart = () => {
    if (product.variants && product.variants.length > 0 && !selectedSize) {
      alert('Por favor, selecione um tamanho');
      return;
    }

    const variant = product.variants?.find(v => v.sku === selectedSize) || undefined;

    // Try server mutation first (if user authenticated). If it fails (unauthenticated)
    // fallback to local cart context so guests can keep adding items.
    addToCartMutation.mutate(
      { productId: product.id, variantId: variant?.id, quantity },
      {
        onError: () => {
          // fallback to local cart (context)
          localCart.addItem({
            product: {
              id: product.id,
              name: product.name,
              slug: product.slug,
              price: Number(product.price),
              image: product.images?.[0]?.url || '',
            },
            variant: variant
              ? { id: variant.id, name: variant.sku, attributes: {} }
              : undefined,
            quantity,
          });
        },
        onSuccess: () => {
          // optionally show toast — for now do nothing
        },
      }
    );
  };

  return (
    <div className="pt-20">
      <div className="container-luxury py-8 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-foreground-muted">
          <Link href="/" className="hover:text-gold transition-colors">
            Início
          </Link>
          <span className="mx-2">/</span>
          <Link href="/joias" className="hover:text-gold transition-colors">
            Joias
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-background-secondary overflow-hidden">
              {product.images && product.images[selectedImage] ? (
                <img
                  src={product.images[selectedImage].url}
                  alt={product.name}
                  className="object-cover w-full h-full"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                  <span className="text-foreground-subtle">
                    {product.name}
                  </span>
                </div>
              )}
              {product.isFeatured && (
                <Badge variant="gold" className="absolute top-4 left-4">
                  Destaque
                </Badge>
              )}
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      'relative w-20 h-20 bg-background-secondary overflow-hidden border-2 transition-colors',
                      selectedImage === index
                        ? 'border-gold'
                        : 'border-transparent hover:border-border'
                    )}
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} - ${index + 1}`}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-4">
              {product.name}
            </h1>
            <p className="text-3xl text-gold mb-8">
              {formatPrice(Number(product.price))}
            </p>

            {/* Short Description */}
            <p className="text-foreground-muted leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selection */}
            {product.variants && product.variants.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm tracking-wide uppercase">Tamanho</p>
                  <button className="text-xs text-gold hover:text-gold-light transition-colors">
                    Guia de tamanhos
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedSize(variant.sku)}
                      disabled={variant.stock <= 0}
                      className={cn(
                        'w-12 h-12 border text-sm transition-colors',
                        variant.stock <= 0
                          ? 'border-border/50 text-foreground-subtle line-through cursor-not-allowed'
                          : selectedSize === variant.sku
                          ? 'border-gold text-gold'
                          : 'border-border text-foreground-muted hover:border-foreground-muted'
                      )}
                    >
                      {variant.sku}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-sm tracking-wide uppercase mb-4">Quantidade</p>
              <div className="flex items-center border border-border w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 text-foreground-muted hover:text-foreground transition-colors"
                  disabled={quantity <= 1}
                >
                  <Icon name="minus" size="sm" />
                </button>
                <span className="px-6 text-center min-w-[60px]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 text-foreground-muted hover:text-foreground transition-colors"
                >
                  <Icon name="plus" size="sm" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
              >
                Adicionar ao carrinho
              </Button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={cn(
                  'p-4 border transition-colors',
                  isWishlisted
                    ? 'border-gold text-gold'
                    : 'border-border text-foreground-muted hover:border-gold hover:text-gold'
                )}
                aria-label="Adicionar aos favoritos"
              >
                <Icon
                  name={isWishlisted ? 'heartFilled' : 'heart'}
                  size="md"
                />
              </button>
            </div>

            {/* Delivery Info */}
            <div className="p-6 bg-background-secondary border border-border mb-8">
              <div className="flex items-center gap-4 mb-4">
                <Icon name="truck" className="text-gold" />
                <div>
                  <p className="font-medium">Entrega para todo Brasil</p>
                  <p className="text-sm text-foreground-muted">
                    Frete grátis acima de R$ 500
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Icon name="refresh" className="text-gold" />
                <div>
                  <p className="font-medium">Troca garantida</p>
                  <p className="text-sm text-foreground-muted">
                    7 dias para troca ou devolução
                  </p>
                </div>
              </div>
            </div>

            {/* Product Details Tabs */}
            <div className="border-t border-border pt-8">
              <div className="flex gap-8 mb-6">
                {[
                  { id: 'description', label: 'Descrição' },
                  { id: 'details', label: 'Detalhes' },
                  { id: 'care', label: 'Cuidados' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={cn(
                      'text-sm tracking-wide uppercase transition-colors relative pb-2',
                      activeTab === tab.id
                        ? 'text-gold'
                        : 'text-foreground-muted hover:text-foreground'
                    )}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <span className="absolute bottom-0 left-0 w-full h-px bg-gold" />
                    )}
                  </button>
                ))}
              </div>

              <div className="text-foreground-muted leading-relaxed">
                {activeTab === 'description' && <p>{product.description}</p>}

                {activeTab === 'details' && (
                  <ul className="space-y-2">
                    <li>
                      <span className="text-foreground">Material:</span>{' '}
                      Prata 925
                    </li>
                    <li>
                      <span className="text-foreground">Categoria:</span>{' '}
                      {product.categories?.[0]?.name || 'Joias'}
                    </li>
                    {product.stock !== undefined && (
                      <li>
                        <span className="text-foreground">Estoque:</span>{' '}
                        {product.stock > 0 ? `${product.stock} unidades` : 'Esgotado'}
                      </li>
                    )}
                  </ul>
                )}

                {activeTab === 'care' && (
                  <ul className="space-y-2">
                    {[
                      'Evite contato com perfumes e produtos químicos',
                      'Guarde em local seco e arejado',
                      'Limpe com flanela macia',
                      'Remova ao tomar banho ou dormir',
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Icon name="check" size="sm" className="text-gold mt-0.5"   name="check"
                          size="sm"
                          className="text-gold mt-0.5"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {relatedProducts && relatedProducts.length > 0 && (
          <section className="mt-24 pt-16 border-t border-border">
            <h2 className="font-display text-3xl tracking-wide text-center mb-12">
              Você também pode gostar
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {relatedProducts.map((item) => (
                <Link key={item.id} href={`/joias/${item.slug}`} className="group">
                  <div className="relative aspect-square bg-background-secondary overflow-hidden mb-4">
                    {item.images && item.images[0] ? (
                      <img
                        src={item.images[0].url}
                        alt={item.name}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                        <span className="text-foreground-subtle text-sm">
                          {item.name}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-display text-lg tracking-wide group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-foreground-muted mt-1">
                    {formatPrice(Number(item.price))}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
