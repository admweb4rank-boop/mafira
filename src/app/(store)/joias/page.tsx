'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';
import { useCategories } from '@/lib/hooks/use-categories';
import { useProducts } from '@/lib/hooks/use-products';

// Faixas de preço
const priceRanges = [
  { id: 'all', name: 'Todos os preços' },
  { id: '0-300', name: 'Até R$ 300' },
  { id: '300-500', name: 'R$ 300 - R$ 500' },
  { id: '500-800', name: 'R$ 500 - R$ 800' },
  { id: '800+', name: 'Acima de R$ 800' },
];

export default function JoiasPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Fetch categories and products
  const { data: categories } = useCategories();
  const { data: productsData, isLoading: isLoadingProducts } = useProducts({
    categoryId: selectedCategory !== 'all' ? selectedCategory : undefined,
  });

  // Categorias para o filtro (inclui 'Todas')
  const filterCategories = useMemo(() => {
    const all = [{ id: 'all', name: 'Todas', slug: 'all' }];
    return categories ? [...all, ...categories] : all;
  }, [categories]);

  // Filtrar produtos por preço
  const filteredProducts = useMemo(() => {
    if (!productsData?.products) return [];

    return productsData.products.filter((product) => {
      if (selectedPrice === 'all') return true;

      const price = Number(product.price);
      const [min, max] = selectedPrice.split('-').map(Number);
      
      if (selectedPrice === '800+') {
        return price >= 800;
      }
      return price >= min && price <= max;
    });
  }, [productsData, selectedPrice]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-background-secondary">
        <div className="container-luxury text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-6">
            Nossas <span className="text-gold-gradient">Joias</span>
          </h1>
          <p className="text-foreground-muted max-w-xl mx-auto">
            Cada peça é criada para ser mais do que um adorno — 
            é um talismã que carrega sua história.
          </p>
        </div>
      </section>

      <div className="container-luxury py-12 md:py-16">
        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8 pb-8 border-b border-border">
          {/* Mobile Filter Toggle */}
          <button
            className="lg:hidden flex items-center gap-2 text-sm tracking-wide"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Icon name="filter" size="sm" />
            Filtros
          </button>

          {/* Desktop Categories */}
          <div className="hidden lg:flex items-center gap-8">
            {filterCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'text-sm tracking-wide transition-colors relative',
                  selectedCategory === category.id
                    ? 'text-gold'
                    : 'text-foreground-muted hover:text-foreground'
                )}
              >
                {category.name}
                {selectedCategory === category.id && (
                  <span className="absolute -bottom-1 left-0 w-full h-px bg-gold" />
                )}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-sm text-foreground-subtle">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'peça' : 'peças'}
          </p>
        </div>

        {/* Mobile Filters */}
        {isFilterOpen && (
          <div className="lg:hidden mb-8 pb-8 border-b border-border animate-fade-in">
            <div className="mb-6">
              <p className="text-xs tracking-widest uppercase text-foreground-muted mb-4">
                Categoria
              </p>
              <div className="flex flex-wrap gap-2">
                {filterCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={cn(
                      'px-4 py-2 text-sm border transition-colors',
                      selectedCategory === category.id
                        ? 'border-gold text-gold'
                        : 'border-border text-foreground-muted hover:border-foreground-muted'
                    )}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs tracking-widest uppercase text-foreground-muted mb-4">
                Preço
              </p>
              <div className="flex flex-wrap gap-2">
                {priceRanges.map((range) => (
                  <button
                    key={range.id}
                    onClick={() => setSelectedPrice(range.id)}
                    className={cn(
                      'px-4 py-2 text-sm border transition-colors',
                      selectedPrice === range.id
                        ? 'border-gold text-gold'
                        : 'border-border text-foreground-muted hover:border-foreground-muted'
                    )}
                  >
                    {range.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {isLoadingProducts ? (
            // Loading skeleton
            Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-square bg-background-secondary mb-4" />
                <div className="h-6 bg-background-secondary rounded mb-2 w-3/4" />
                <div className="h-4 bg-background-secondary rounded w-1/2" />
              </div>
            ))
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/joias/${product.slug}`}
                className="group"
              >
                <div className="relative aspect-square bg-background-secondary overflow-hidden mb-4">
                  {product.images && product.images[0] ? (
                    <img
                      src={product.images[0].url}
                      alt={product.name}
                      className="absolute inset-0 object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                      <span className="text-foreground-subtle text-sm">
                        {product.name}
                      </span>
                    </div>
                  )}

                  {/* New Badge */}
                  {product.isFeatured && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-gold text-background text-xs tracking-wider uppercase">
                      Destaque
                    </span>
                  )}

                  {/* Quick Actions */}
                  <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      className="p-2 bg-background/80 backdrop-blur-sm text-foreground hover:text-gold transition-colors"
                      aria-label="Adicionar aos favoritos"
                      onClick={(e) => {
                        e.preventDefault();
                        // Add to wishlist
                      }}
                    >
                      <Icon name="heart" size="sm" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-lg tracking-wide group-hover:text-gold transition-colors">
                  {product.name}
                </h3>
                <p className="text-foreground-muted mt-1">
                  {formatPrice(Number(product.price))}
                </p>
              </Link>
            ))
          ) : null}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-foreground-muted mb-4">
              Nenhuma joia encontrada com os filtros selecionados.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedPrice('all');
              }}
              className="text-gold hover:text-gold-light transition-colors"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
