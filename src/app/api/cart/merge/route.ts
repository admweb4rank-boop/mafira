import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { getServerSession } from 'next-auth';
import authOptions from '@/lib/auth';

// POST /api/cart/merge
// Body: { items: [{ productId, variantId?, quantity }] }
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions as any);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Usuário não autenticado' }, { status: 401 });
    }
    const userId = session.user.id as string;

    const body = await request.json();
    const items: any[] = body.items || [];

    // Find or create cart for the user
    let cart = await prisma.cart.findFirst({ where: { userId } });
    if (!cart) {
      cart = await prisma.cart.create({ data: { userId } });
    }

    for (const it of items) {
      const { productId, variantId, quantity = 1 } = it;
      if (!productId) continue;

      // Validate product/variant existence and stock
      const product = await prisma.product.findUnique({ where: { id: productId }, include: { variants: true } });
      if (!product) continue;

      // find existing cart item
      const existing = await prisma.cartItem.findFirst({ where: { cartId: cart.id, productId, variantId: variantId || null } });
      if (existing) {
        await prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: existing.quantity + quantity } });
      } else {
        await prisma.cartItem.create({ data: { cartId: cart.id, productId, variantId: variantId || null, quantity, price: product.price } });
      }
    }

    // Return updated cart
    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: {
        items: { include: { product: { include: { images: { take: 1 } } }, variant: true } },
      },
    });

    const subtotal = updatedCart!.items.reduce((acc, item) => {
      const price = item.variant?.price || item.product.price;
      return acc + Number(price) * item.quantity;
    }, 0);

    return NextResponse.json({ cart: { ...updatedCart, subtotal, itemsCount: updatedCart!.items.reduce((a, b) => a + b.quantity, 0) } });
  } catch (err) {
    console.error('Error merging cart:', err);
    return NextResponse.json({ error: 'Erro ao sincronizar carrinho' }, { status: 500 });
  }
}