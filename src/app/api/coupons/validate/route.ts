import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, subtotal } = body;

    if (!code) {
      return NextResponse.json(
        { error: 'Código do cupom é obrigatório' },
        { status: 400 }
      );
    }

    // Buscar cupom
    const coupon = await prisma.coupon.findFirst({
      where: {
        code: code.toUpperCase(),
        isActive: true,
        validFrom: { lte: new Date() },
        validUntil: { gte: new Date() },
      },
    });

    if (!coupon) {
      return NextResponse.json(
        { error: 'Cupom inválido ou expirado' },
        { status: 404 }
      );
    }

    // Verificar valor mínimo
    if (subtotal && subtotal < Number(coupon.minPurchase)) {
      return NextResponse.json(
        {
          error: `Valor mínimo de compra: R$ ${Number(coupon.minPurchase).toFixed(2)}`,
        },
        { status: 400 }
      );
    }

    // Verificar limite de usos
    if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json(
        { error: 'Cupom esgotado' },
        { status: 400 }
      );
    }

    // Calcular desconto
    let discount = 0;
    if (subtotal) {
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

    return NextResponse.json({
      coupon: {
        id: coupon.id,
        code: coupon.code,
        type: coupon.type,
        value: Number(coupon.value),
        minPurchase: Number(coupon.minPurchase),
        maxDiscount: coupon.maxDiscount ? Number(coupon.maxDiscount) : null,
        discount,
      },
      message: 'Cupom válido',
    });
  } catch (error) {
    console.error('Error validating coupon:', error);
    return NextResponse.json(
      { error: 'Erro ao validar cupom' },
      { status: 500 }
    );
  }
}
