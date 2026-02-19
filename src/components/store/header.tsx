'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useCart } from '@/contexts/cart-context';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/ui';

const navigation = [
  { name: 'Joias', href: '/joias' },
  { name: 'Coleções', href: '/colecoes' },
  { name: 'Sobre', href: '/sobre' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // When user session becomes active, auto-merge local cart into server cart once
  const { data: session, status } = useSession();
  const localCart = useCart();
  const mergedRef = useRef<string | null>(null);

  useEffect(() => {
    const tryMerge = async () => {
      if (status !== 'authenticated') return;
      const userId = session?.user?.id as string | undefined;
      if (!userId) return;
      // prevent duplicate merges for same user session
      if (mergedRef.current === userId) return;
      if (!localCart.items || localCart.items.length === 0) {
        mergedRef.current = userId; // nothing to merge but mark as done
        return;
      }

      try {
        const items = localCart.items.map((i) => ({ productId: i.product.id, variantId: i.variant?.id, quantity: i.quantity }));
        const res = await fetch('/api/cart/merge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ items }),
        });
        if (res.ok) {
          localCart.clearCart();
          mergedRef.current = userId;
        }
      } catch (err) {
        console.error('auto cart merge failed', err);
      }
    };

    tryMerge();
  }, [status, session?.user?.id, localCart.items]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50',
        'transition-all duration-300',
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      )}
    >
      <div className="container-luxury">
        <nav className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2 text-foreground hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            <Icon name={isMobileMenuOpen ? 'close' : 'menu'} size="lg" />
          </button>

          {/* Navigation Left - Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm tracking-widest uppercase text-foreground-muted hover:text-gold transition-colors line-hover"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-auto lg:translate-x-0"
          >
            <span className="font-display text-2xl md:text-3xl tracking-[0.3em] uppercase text-gold-gradient">
              Mafira
            </span>
          </Link>

          {/* Actions Right */}
          <div className="flex items-center gap-4">
            <button
              className="p-2 text-foreground-muted hover:text-gold transition-colors"
              aria-label="Buscar"
            >
              <Icon name="search" size="md" />
            </button>

            <Link
              href="/conta"
              className="hidden md:flex p-2 text-foreground-muted hover:text-gold transition-colors"
              aria-label="Minha conta"
            >
              <Icon name="user" size="md" />
            </Link>

            <Link
              href="/favoritos"
              className="hidden md:flex p-2 text-foreground-muted hover:text-gold transition-colors"
              aria-label="Favoritos"
            >
              <Icon name="heart" size="md" />
            </Link>

            <Link
              href="/carrinho"
              className="relative p-2 text-foreground-muted hover:text-gold transition-colors"
              aria-label="Carrinho"
            >
              <Icon name="cart" size="md" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-background text-xs flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 top-20 bg-background z-40',
          'transform transition-transform duration-300',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="container-luxury py-8">
          <nav className="flex flex-col gap-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-2xl font-display tracking-widest uppercase text-foreground hover:text-gold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <hr className="border-border my-4" />
            <Link
              href="/conta"
              className="text-lg tracking-wide text-foreground-muted hover:text-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Minha Conta
            </Link>
            <Link
              href="/favoritos"
              className="text-lg tracking-wide text-foreground-muted hover:text-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Favoritos
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
