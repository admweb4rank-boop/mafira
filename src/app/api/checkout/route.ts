import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';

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
    const {
      addressId,
      paymentMethod,
      couponCode,
      shippingCost = 0,
    } = body;

    // Validar dados obrigatórios
    if (!addressId || !paymentMethod) {
      return NextResponse.json(
        { error: 'Endereço e método de pagamento são obrigatórios' },
        { status: 400 }
      );
    }

    // Buscar carrinho
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Carrinho vazio' },
        { status: 400 }
      );
    }

    // Verificar estoque de todos os itens
    for (const item of cart.items) {
      const currentStock = item.variant?.stock ?? item.product.stock;
      if (currentStock < item.quantity) {
        return NextResponse.json(
          {
            error: `Produto "${item.product.name}" sem estoque suficiente`,
          },
          { status: 400 }
        );
      }
    }

    // Calcular subtotal
    let subtotal = cart.items.reduce((acc, item) => {
      const price = item.variant?.price || item.product.price;
      return acc + Number(price) * item.quantity;
    }, 0);

    // Aplicar cupom se fornecido
    let discount = 0;
    let couponId: string | null = null;

    if (couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: {
          code: couponCode,
          isActive: true,
          validFrom: { lte: new Date() },
          validUntil: { gte: new Date() },
        },
      });

      if (coupon) {
        // Verificar valor mínimo
        if (subtotal >= Number(coupon.minPurchase)) {
          couponId = coupon.id;

          if (coupon.type === 'PERCENTAGE') {
            discount = (subtotal * Number(coupon.value)) / 100;
          } else {
            discount = Number(coupon.value);
          }

          // Aplicar desconto máximo se definido
          if (coupon.maxDiscount && discount > Number(coupon.maxDiscount)) {
            discount = Number(coupon.maxDiscount);
          }
        }
      }
    }

    const total = subtotal - discount + shippingCost;

    // Criar pedido
    const order = await prisma.order.create({
      data: {
        userId,
        addressId,
        subtotal,
        discount,
        shippingCost,
        total,
        status: 'PENDING',
        paymentStatus: 'PENDING',
        paymentMethod,
        couponId,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            variantId: item.variantId,
            quantity: item.quantity,
            price: item.variant?.price || item.product.price,
            name: item.product.name,
            image: item.product.images?.[0]?.url || '',
          })),
        },
      },
      include: {
        items: true,
        address: true,
      },
    });

    // Atualizar estoque
    for (const item of cart.items) {
      if (item.variantId) {
        await prisma.productVariant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        });
      } else {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
    }

    // Limpar carrinho
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    // Atualizar contador de usos do cupom
    if (couponId) {
      await prisma.coupon.update({
        where: { id: couponId },
        data: { usedCount: { increment: 1 } },
      });
    }

    return NextResponse.json({
      order: {
        id: order.id,
        orderNumber: order.id.slice(0, 8).toUpperCase(),
        status: order.status,
        paymentStatus: order.paymentStatus,
        total: Number(order.total),
        items: order.items,
        address: order.address,
        createdAt: order.createdAt,
      },
      message: 'Pedido criado com sucesso',
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'Erro ao criar pedido' },
      { status: 500 }
    );
  }
}
