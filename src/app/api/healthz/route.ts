import prisma from '@/lib/db/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // quick DB check
    const current = await prisma.$queryRaw`SELECT current_timestamp as now, current_user as user`;

    // try a lightweight Prisma model query to exercise schema access
    const sample = await prisma.product.findFirst({ select: { id: true } });

    return NextResponse.json({ ok: true, db: { now: current?.[0]?.now ?? null, user: current?.[0]?.user ?? null }, sample });
  } catch (err: any) {
    console.error('/api/healthz — Prisma error:', err);
    const message = process.env.NODE_ENV === 'production' ? 'database error' : String(err?.message ?? err);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
