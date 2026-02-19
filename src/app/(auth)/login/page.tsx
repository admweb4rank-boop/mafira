'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button, Input } from '@/components/ui';
import { useCart as useLocalCart } from '@/contexts/cart-context';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const localCart = useLocalCart();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const res: any = await signIn('credentials', { redirect: false, email, password });
    if (res?.error) {
      setError('Credenciais inválidas');
      setLoading(false);
      return;
    }

    // on success: merge local cart into server cart
    try {
      if (localCart.items.length > 0) {
        const items = localCart.items.map((i) => ({ productId: i.product.id, variantId: i.variant?.id, quantity: i.quantity }));
        const mergeResp = await fetch('/api/cart/merge', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ items }),
        });
        if (mergeResp.ok) {
          // clear local cart
          localCart.clearCart();
        }
      }
    } catch (err) {
      console.error('merge error', err);
    }

    setLoading(false);
    router.push('/');
  };

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <h1 className="font-display text-3xl mb-6">Entrar na sua conta</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="E-mail" type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Senha" type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-sm text-error">{error}</p>}
          <Button type="submit" variant="primary" fullWidth loading={loading}>Entrar</Button>
        </form>
      </div>
    </div>
  );
}