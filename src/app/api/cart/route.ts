import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';
import { getServerSession } from 'next-auth';
import authOptions from '@/lib/auth';

// GET /api/cart - Buscar carrinho do usuário
export async function GET(request: NextRequest) {
  try {
    // Prefer session userId (NextAuth); fallback para header `x-user-id` para
    // compatibilidade durante a transição.
    const session = await getServerSession(authOptions as any);
    const userId = session?.user?.id || request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Usuário não autenticado' },
        { status: 401 }
      );
    }

    // Buscar ou criar carrinho
    let cart = await prisma.cart.findFirst({
      where: { userId },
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

    // Se não existir, criar carrinho vazio
    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId },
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
    }

    // Calcular totais
    const subtotal = cart.items.reduce((acc, item) => {
      const price = item.variant?.price || item.product.price;
      return acc + Number(price) * item.quantity;
    }, 0);

    return NextResponse.json({
      cart: {
        ...cart,
        subtotal,
        itemsCount: cart.items.reduce((acc, item) => acc + item.quantity, 0),
      },
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar carrinho' },
      { status: 500 }
    );
  }
}

// POST /api/cart - Adicionar item ao carrinho
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions as any);
    const userId = session?.user?.id || request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Usuário não autenticado' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { productId, variantId, quantity = 1 } = body;

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID é obrigatório' },
        { status: 400 }
      );
    }

    // Verificar se produto existe
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });

    if (!product) {
      return NextResponse.json(
        { error: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    // Verificar estoque
    if (variantId) {
      const variant = product.variants.find((v) => v.id === variantId);
      if (!variant || variant.stock < quantity) {
        return NextResponse.json(
          { error: 'Produto sem estoque suficiente' },
          { status: 400 }
        );
      }
    } else if (product.stock < quantity) {
      return NextResponse.json(
        { error: 'Produto sem estoque suficiente' },
        { status: 400 }
      );
    }

    // Buscar ou criar carrinho
    let cart = await prisma.cart.findFirst({
      where: { userId },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId },
      });
    }

    // Verificar se item já existe no carrinho
    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId,
        variantId: variantId || null,
      },
    });

    if (existingItem) {
      // Atualizar quantidade
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
      });
    } else {
      // Criar novo item
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          variantId: variantId || null,
          quantity,
          price: product.price,
        },
      });
    }

    // Retornar carrinho atualizado
    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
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
      message: 'Produto adicionado ao carrinho',
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    return NextResponse.json(
      { error: 'Erro ao adicionar produto ao carrinho' },
      { status: 500 }
    );
  }
}

// DELETE /api/cart - Limpar carrinho
export async function DELETE(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json(
        { error: 'Usuário não autenticado' },
        { status: 401 }
      );
    }

    const cart = await prisma.cart.findFirst({
      where: { userId },
    });

    if (!cart) {
      return NextResponse.json(
        { error: 'Carrinho não encontrado' },
        { status: 404 }
      );
    }

    // Deletar todos os itens
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    return NextResponse.json({
      message: 'Carrinho limpo com sucesso',
    });
  } catch (error) {
    console.error('Error clearing cart:', error);
    return NextResponse.json(
      { error: 'Erro ao limpar carrinho' },
      { status: 500 }
    );
  }
}
