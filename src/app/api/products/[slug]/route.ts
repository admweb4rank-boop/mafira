import prisma from '@/lib/db/prisma';
import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    // findFirst used because we need to filter `isActive` as well
    const product = await prisma.product.findFirst({
      where: {
        slug: (await params).slug,
        isActive: true,
      },
      include: {
        images: {
          orderBy: { position: 'asc' },
        },
        categories: {
          include: {
            category: true,
          },
        },
        variants: {
          where: { isActive: true },
          orderBy: { price: 'asc' },
        },
        reviews: {
          where: { isApproved: true },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: 'Produto não encontrado' },
        { status: 404 }
      );
    }

    // Buscar produtos relacionados da mesma categoria
    const relatedProducts = await prisma.product.findMany({
      where: {
        isActive: true,
        id: { not: product.id },
        categories: {
          some: {
            categoryId: {
              in: product.categories.map((c) => c.categoryId),
            },
          },
        },
      },
      include: {
        images: {
          orderBy: { sortOrder: 'asc' },
          take: 1,
        },
      },
      take: 4,
    });

    return NextResponse.json({
      product,
      relatedProducts,
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar produto' },
      { status: 500 }
    );
  }
}
