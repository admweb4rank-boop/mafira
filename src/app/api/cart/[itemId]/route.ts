import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { getServerSession } from 'next-auth';
import authOptions from '@/lib/auth';

// PATCH /api/cart/[itemId] - Atualizar quantidade do item
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  try {
    const session = await getServerSession(authOptions as any);
    const userId = session?.user?.id || request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Usuário não autenticado' },
        { status: 401 }
      );
    }

    const { itemId } = await params;
    const body = await request.json();
    const { quantity } = body;

    if (!quantity || quantity < 1) {
      return NextResponse.json(
        { error: 'Quantidade inválida' },
        { status: 400 }
      );
    }

    // Buscar item do carrinho
    const cartItem = await prisma.cartItem.findUnique({
      where: { id: itemId },
      include: {
        cart: true,
        product: { include: { variants: true } },
        variant: true,
      },
    });

    if (!cartItem) {
      return NextResponse.json(
        { error: 'Item não encontrado' },
        { status: 404 }
      );
    }

    // Verificar se o carrinho pertence ao usuário
    if (cartItem.cart.userId !== userId) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 403 }
      );
    }

    // Verificar estoque
    if (cartItem.variantId) {
      const variant = cartItem.product.variants.find(
        (v) => v.id === cartItem.variantId
      );
      if (!variant || variant.stock < quantity) {
        return NextResponse.json(
          { error: 'Estoque insuficiente' },
          { status: 400 }
        );
      }
    } else if (cartItem.product.stock < quantity) {
      return NextResponse.json(
        { error: 'Estoque insuficiente' },
        { status: 400 }
      );
    }

    // Atualizar quantidade
    await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
    });

    // Retornar carrinho atualizado
    const updatedCart = await prisma.cart.findUnique({
      where: { id: cartItem.cartId },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
                categories: { take: 1 },
              },
            },
            variant: true,
          },
        },
      },
    });

    const subtotal = updatedCart!.items.reduce((acc, item) => {
      const price = item.variant?.price || item.product.price;
      return acc + Number(price) * item.quantity;
    }, 0);

    return NextResponse.json({
      cart: {
        ...updatedCart,
        subtotal,
        itemsCount: updatedCart!.items.reduce(
          (acc, item) => acc + item.quantity,
          0
        ),
      },
      message: 'Quantidade atualizada',
    });
  } catch (error) {
    console.error('Error updating cart item:', error);
    return NextResponse.json(
      { error: 'Erro ao atualizar item' },
      { status: 500 }
    );
  }
}

// DELETE /api/cart/[itemId] - Remover item do carrinho
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  try {
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Usuário não autenticado' },
        { status: 401 }
      );
    }

    const { itemId } = await params;

    // Buscar item do carrinho
    const cartItem = await prisma.cartItem.findUnique({
      where: { id: itemId },
      include: { cart: true },
    });

    if (!cartItem) {
      return NextResponse.json(
        { error: 'Item não encontrado' },
        { status: 404 }
      );
    }

    // Verificar se o carrinho pertence ao usuário
    if (cartItem.cart.userId !== userId) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 403 }
      );
    }

    // Deletar item
    await prisma.cartItem.delete({
      where: { id: itemId },
    });

    // Retornar carrinho atualizado
    const updatedCart = await prisma.cart.findUnique({
      where: { id: cartItem.cartId },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { take: 1 },
                categories: { take: 1 },
              },
            },
            variant: true,
          },
        },
      },
    });

    const subtotal = updatedCart!.items.reduce((acc, item) => {
      const price = item.variant?.price || item.product.price;
      return acc + Number(price) * item.quantity;
    }, 0);

    return NextResponse.json({
      cart: {
        ...updatedCart,
        subtotal,
        itemsCount: updatedCart!.items.reduce(
          (acc, item) => acc + item.quantity,
          0
        ),
      },
      message: 'Item removido do carrinho',
    });
  } catch (error) {
    console.error('Error deleting cart item:', error);
    return NextResponse.json(
      { error: 'Erro ao remover item' },
      { status: 500 }
    );
  }
}
