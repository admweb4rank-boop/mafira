'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Icon, Button, Input } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';
import { useCart as useServerCartHook, useUpdateCartItem, useRemoveFromCart } from '@/lib/hooks/use-cart';
import { useCart as useLocalCart } from '@/contexts/cart-context';
import apiClient from '@/lib/api/client';

export default function CarrinhoPage() {
  // Server cart (may throw 'unauthenticated' — handled below)
  const serverCartQuery = useServerCartHook();
  const updateItemMutation = useUpdateCartItem();
  const removeItemMutation = useRemoveFromCart();

  // Local cart (fallback for guests)
  const localCart = useLocalCart();

  // Coupon UI state
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  // Decide source: server cart (if available) else local cart
  const serverCart = serverCartQuery.data?.cart || null;
  const isUsingServer = !!serverCart && !serverCartQuery.isError;

  const items = useMemo(() => {
    if (isUsingServer) return serverCart!.items;
    return localCart.items.map((i) => ({
      // Normalize to same shape used in server responses
      id: i.id,
      quantity: i.quantity,
      price: i.price,
      product: i.product,
      variant: i.variant,
    }));
  }, [isUsingServer, serverCart, localCart.items]);

  const subtotal = useMemo(() => {
    if (isUsingServer) return Number(serverCart!.subtotal || 0);
    return localCart.subtotal;
  }, [isUsingServer, serverCart, localCart.subtotal]);

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      // remove
      if (isUsingServer) {
        removeItemMutation.mutate(id);
      } else {
        localCart.removeItem(id);
      }
      return;
    }

    if (isUsingServer) {
      updateItemMutation.mutate({ itemId: id, quantity });
    } else {
      localCart.updateQuantity(id, quantity);
    }
  };

  const removeItem = (id: string) => {
    if (isUsingServer) {
      removeItemMutation.mutate(id);
    } else {
      localCart.removeItem(id);
    }
  };

  const applyCoupon = async () => {
    setCouponError('');
    try {
      const resp = await apiClient.post('/api/coupons/validate', {
        code: couponCode,
        subtotal,
      });
      if (resp.data && resp.data.coupon) {
        setCouponApplied(true);
      }
    } catch (err: any) {
      setCouponError(err?.response?.data?.error || err?.message || 'Cupom inválido');
    }
  };

  if (!items || items.length === 0) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="container-luxury py-24 text-center">
          <div className="max-w-md mx-auto">
            <Icon
              name="cart"
              size="xl"
              className="mx-auto text-foreground-subtle mb-6"
            />
            <h1 className="font-display text-3xl tracking-wide mb-4">
              Seu carrinho está vazio
            </h1>
            <p className="text-foreground-muted mb-8">
              Descubra nossas joias e encontre a peça perfeita para você.
            </p>
            <Button variant="primary" size="lg" asChild>
              <Link href="/joias">Explorar joias</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const discount = couponApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal >= 500 ? 0 : 29.9;
  const total = subtotal - discount + shipping;

  return (
    <div className="pt-20">
      <div className="container-luxury py-8 md:py-16">
        <h1 className="font-display text-4xl md:text-5xl tracking-wide mb-12">
          Carrinho
        </h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="border-b border-border pb-4 mb-8 hidden md:grid grid-cols-12 gap-4 text-sm text-foreground-muted tracking-wide uppercase">
              <span className="col-span-6">Produto</span>
              <span className="col-span-2 text-center">Quantidade</span>
              <span className="col-span-2 text-right">Preço</span>
              <span className="col-span-2 text-right">Total</span>
            </div>

            <div className="space-y-8">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-12 gap-4 items-center pb-8 border-b border-border"
                >
                  {/* Product */}
                  <div className="col-span-12 md:col-span-6 flex gap-4">
                    <div className="w-24 h-24 bg-background-secondary flex-shrink-0">
                      {item.product.images?.[0]?.url ? (
                        <img
                          src={item.product.images[0].url}
                          alt={item.product.name}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-background-secondary to-background-tertiary flex items-center justify-center">
                          <span className="text-foreground-subtle text-xs">Img</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <Link
                        href={`/joias/${item.product.slug}`}
                        className="font-display text-lg hover:text-gold transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      {item.variant && (
                        <p className="text-sm text-foreground-muted mt-1">
                          {item.variant.name || item.variant.sku}
                        </p>
                      )}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-sm text-foreground-subtle hover:text-error transition-colors mt-2 flex items-center gap-1"
                      >
                        <Icon name="trash" size="sm" />
                        Remover
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="col-span-4 md:col-span-2 flex items-center justify-center">
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-foreground-muted hover:text-foreground transition-colors"
                      >
                        <Icon name="minus" size="sm" />
                      </button>
                      <span className="px-3 min-w-[40px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-foreground-muted hover:text-foreground transition-colors"
                      >
                        <Icon name="plus" size="sm" />
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-4 md:col-span-2 text-right text-foreground-muted">
                    {formatPrice(item.product.price)}
                  </div>

                  {/* Total */}
                  <div className="col-span-4 md:col-span-2 text-right">
                    {formatPrice((item.variant?.price || item.product.price) * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-8">
              <Link
                href="/joias"
                className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-gold transition-colors"
              >
                <Icon name="chevronLeft" size="sm" />
                Continuar comprando
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-background-secondary border border-border p-6 md:p-8 sticky top-24">
              <h2 className="font-display text-2xl tracking-wide mb-8">Resumo</h2>

              {/* Coupon */}
              <div className="mb-8">
                <label className="text-sm text-foreground-muted block mb-2">Cupom de desconto</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Digite o código"
                    className="flex-1 px-4 py-2 bg-background border border-border text-foreground placeholder:text-foreground-subtle text-sm focus:outline-none focus:border-gold transition-colors"
                    disabled={couponApplied}
                  />
                  <button
                    onClick={applyCoupon}
                    disabled={couponApplied || !couponCode}
                    className={cn(
                      'px-4 py-2 text-sm tracking-wide transition-colors',
                      couponApplied ? 'bg-success/10 text-success' : 'bg-background border border-gold text-gold hover:bg-gold hover:text-background'
                    )}
                  >
                    {couponApplied ? 'Aplicado' : 'Aplicar'}
                  </button>
                </div>
                {couponError && <p className="text-sm text-error mt-2">{couponError}</p>}
                {couponApplied && <p className="text-sm text-success mt-2">Cupom aplicado</p>}
              </div>

              {/* Totals */}
              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground-muted">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Desconto</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-foreground-muted">Frete</span>
                  <span>{shipping === 0 ? <span className="text-success">Grátis</span> : formatPrice(shipping)}</span>
                </div>

                {shipping > 0 && <p className="text-xs text-foreground-subtle">Frete grátis acima de R$ 500</p>}

                <div className="pt-4 border-t border-border flex justify-between text-lg">
                  <span>Total</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>

                <p className="text-xs text-foreground-subtle">ou 3x de {formatPrice(total / 3)} sem juros</p>
              </div>

              <Button variant="primary" size="lg" fullWidth className="mt-8" asChild>
                <Link href="/checkout">Finalizar compra</Link>
              </Button>

              {/* Security Badge */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-foreground-subtle justify-center">
                  <Icon name="shield" size="sm" />
                  Compra 100% segura
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Show small hint if server cart is available */}
        {isUsingServer ? (
          <p className="mt-4 text-sm text-foreground-muted">Carrinho sincronizado com sua conta.</p>
        ) : (
          <p className="mt-4 text-sm text-foreground-muted">Você está usando o carrinho local. Faça login para sincronizar.</p>
        )}
      </div>
    </div>
  );
}
