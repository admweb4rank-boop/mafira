import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';

interface CartItem {
  id: string;
  quantity: number;
  price: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: { url: string }[];
    categories: { name: string }[];
  };
  variant?: {
    id: string;
    sku: string;
    price: number;
  };
}

interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  itemsCount: number;
  createdAt: string;
  updatedAt: string;
}

interface AddToCartData {
  productId: string;
  variantId?: string;
  quantity?: number;
}

interface UpdateCartItemData {
  itemId: string;
  quantity: number;
}

// NOTE:
// Cart-related hooks use `fetch` instead of the global `apiClient` so they
// can fail gracefully (no automatic redirect to /login) and allow the UI to
// fallback to local cart when the user is unauthenticated.

async function safeJson(response: Response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

// Hook para buscar carrinho (tenta o servidor; se 401 -> throw para fallback)
export function useCart() {
  return useQuery<{ cart: Cart } | null>({
    queryKey: ['cart'],
    queryFn: async () => {
      const res = await fetch('/api/cart', { credentials: 'same-origin' });
      if (res.status === 401) {
        // Não autenticado — informar ao caller para usar fallback local
        throw new Error('unauthenticated');
      }
      if (!res.ok) throw new Error('Erro ao buscar carrinho');
      return await res.json();
    },
    staleTime: 1000 * 30, // 30 segundos
    retry: (failureCount, error) => {
      // Não retryar se não autenticado
      if ((error as Error).message === 'unauthenticated') return false;
      return failureCount < 1;
    },
  });
}

// Hook para adicionar item ao carrinho (usa fetch para evitar redirect automático)
export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: AddToCartData) => {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'same-origin',
      });

      if (res.status === 401) throw new Error('unauthenticated');
      if (!res.ok) throw new Error((await safeJson(res)).error || 'Erro');
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Hook para atualizar quantidade do item
export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ itemId, quantity }: UpdateCartItemData) => {
      const res = await fetch(`/api/cart/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
        credentials: 'same-origin',
      });

      if (res.status === 401) throw new Error('unauthenticated');
      if (!res.ok) throw new Error((await safeJson(res)).error || 'Erro');
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Hook para remover item do carrinho
export function useRemoveFromCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (itemId: string) => {
      const res = await fetch(`/api/cart/${itemId}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });

      if (res.status === 401) throw new Error('unauthenticated');
      if (!res.ok) throw new Error((await safeJson(res)).error || 'Erro');
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

// Hook para limpar carrinho
export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/cart', { method: 'DELETE', credentials: 'same-origin' });
      if (res.status === 401) throw new Error('unauthenticated');
      if (!res.ok) throw new Error((await safeJson(res)).error || 'Erro');
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}
