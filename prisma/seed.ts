import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Limpar dados existentes
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.review.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.user.deleteMany();

  // Criar usuário admin
  const adminPassword = await hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@mafira.com.br',
      password: adminPassword,
      name: 'Administrador Mafira',
      phone: '(11) 99999-9999',
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  });

  // Criar usuário teste
  const userPassword = await hash('user123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'cliente@teste.com',
      password: userPassword,
      name: 'Cliente Teste',
      phone: '(11) 98888-8888',
      role: 'CUSTOMER',
      emailVerified: new Date(),
    },
  });

  console.log('✅ Usuários criados');

  // Criar categorias
  const categoriaAneis = await prisma.category.create({
    data: {
      name: 'Anéis',
      slug: 'aneis',
      description: 'Anéis místicos em prata 925',
      isActive: true,
      position: 1,
    },
  });

  const categoriaColares = await prisma.category.create({
    data: {
      name: 'Colares',
      slug: 'colares',
      description: 'Colares que protegem e adornam',
      isActive: true,
      position: 2,
    },
  });

  const categoriaBrincos = await prisma.category.create({
    data: {
      name: 'Brincos',
      slug: 'brincos',
      description: 'Brincos elegantes e atemporais',
      isActive: true,
      position: 3,
    },
  });

  const categoriaPulseiras = await prisma.category.create({
    data: {
      name: 'Pulseiras',
      slug: 'pulseiras',
      description: 'Pulseiras que carregam energia',
      isActive: true,
      position: 4,
    },
  });

  console.log('✅ Categorias criadas');

  // Criar produtos
  const anelSelene = await prisma.product.create({
    data: {
      name: 'Anel Selene',
      slug: 'anel-selene',
      description:
        'Uma joia criada para proteger o que não se vê. Inspirado na deusa da lua, o Anel Selene carrega a energia do feminino sagrado e a força dos ciclos naturais. Confeccionado em prata 925 com cristal de rocha natural, cada peça é única e feita à mão com atenção aos mínimos detalhes.',
      shortDescription: 'Anel em prata 925 inspirado na deusa da lua',
      sku: 'MAFIRA-ANL-001',
      price: 489.0,
      compareAtPrice: 589.0,
      costPrice: 250.0,
      stock: 15,
      isActive: true,
      isFeatured: true,
      weight: 4.2,
      seoTitle: 'Anel Selene - Prata 925 | Mafira Joias',
      seoDescription: 'Anel místico em prata 925 com cristal de rocha. Proteção e elegância em uma joia atemporal.',
      category: { connect: { id: categoriaAneis.id } },
      images: {
        create: [
          { url: '/products/anel-selene-1.jpg', alt: 'Anel Selene - Vista frontal', position: 1 },
          { url: '/products/anel-selene-2.jpg', alt: 'Anel Selene - Detalhe do cristal', position: 2 },
          { url: '/products/anel-selene-3.jpg', alt: 'Anel Selene - Vista lateral', position: 3 },
        ],
      },
      variants: {
        create: [
          { name: 'Tamanho 14', sku: 'MAFIRA-ANL-001-14', price: 489.0, stock: 3, options: { size: '14' } },
          { name: 'Tamanho 15', sku: 'MAFIRA-ANL-001-15', price: 489.0, stock: 4, options: { size: '15' } },
          { name: 'Tamanho 16', sku: 'MAFIRA-ANL-001-16', price: 489.0, stock: 5, options: { size: '16' } },
          { name: 'Tamanho 17', sku: 'MAFIRA-ANL-001-17', price: 489.0, stock: 3, options: { size: '17' } },
        ],
      },
    },
  });

  const colarArtemis = await prisma.product.create({
    data: {
      name: 'Colar Ártemis',
      slug: 'colar-artemis',
      description:
        'Inspirado na deusa da caça e da lua, o Colar Ártemis representa independência e força feminina. Feito em prata 925 com pingente em forma de lua crescente, é uma peça que celebra a conexão com a natureza e o poder interior.',
      shortDescription: 'Colar em prata 925 com pingente de lua crescente',
      sku: 'MAFIRA-CLR-001',
      price: 789.0,
      compareAtPrice: 889.0,
      costPrice: 400.0,
      stock: 12,
      isActive: true,
      isFeatured: true,
      weight: 8.5,
      seoTitle: 'Colar Ártemis - Prata 925 | Mafira Joias',
      seoDescription: 'Colar místico com pingente de lua em prata 925. Independência e força em uma joia única.',
      category: { connect: { id: categoriaColares.id } },
      images: {
        create: [
          { url: '/products/colar-artemis-1.jpg', alt: 'Colar Ártemis', position: 1 },
          { url: '/products/colar-artemis-2.jpg', alt: 'Colar Ártemis - Detalhe', position: 2 },
        ],
      },
    },
  });

  const brincoHecate = await prisma.product.create({
    data: {
      name: 'Brinco Hécate',
      slug: 'brinco-hecate',
      description:
        'Hécate, deusa da magia e das encruzilhadas, inspira este par de brincos delicados. Em prata 925 com design minimalista, representa sabedoria e transformação.',
      shortDescription: 'Brincos minimalistas em prata 925',
      sku: 'MAFIRA-BRC-001',
      price: 379.0,
      stock: 20,
      isActive: true,
      isFeatured: true,
      weight: 3.2,
      seoTitle: 'Brinco Hécate - Prata 925 | Mafira Joias',
      seoDescription: 'Brincos delicados em prata 925. Sabedoria e transformação em uma joia atemporal.',
      category: { connect: { id: categoriaBrincos.id } },
      images: {
        create: [
          { url: '/products/brinco-hecate-1.jpg', alt: 'Brinco Hécate', position: 1 },
        ],
      },
    },
  });

  const pulseiraNyx = await prisma.product.create({
    data: {
      name: 'Pulseira Nyx',
      slug: 'pulseira-nyx',
      description:
        'Nyx, a primordial deusa da noite, empresta seu nome a esta pulseira elegante. Feita em prata 925 com acabamento oxidado, traz mistério e sofisticação.',
      shortDescription: 'Pulseira em prata 925 com acabamento oxidado',
      sku: 'MAFIRA-PLS-001',
      price: 549.0,
      stock: 10,
      isActive: true,
      isFeatured: true,
      weight: 12.0,
      seoTitle: 'Pulseira Nyx - Prata 925 | Mafira Joias',
      seoDescription: 'Pulseira elegante em prata 925 com acabamento oxidado. Mistério e sofisticação.',
      category: { connect: { id: categoriaPulseiras.id } },
      images: {
        create: [
          { url: '/products/pulseira-nyx-1.jpg', alt: 'Pulseira Nyx', position: 1 },
        ],
      },
    },
  });

  const anelIsis = await prisma.product.create({
    data: {
      name: 'Anel Ísis',
      slug: 'anel-isis',
      description:
        'Ísis, deusa egípcia da magia e da cura, inspira este anel poderoso. Em prata 925 com hieróglifos delicados, carrega a energia da proteção divina.',
      shortDescription: 'Anel em prata 925 com hieróglifos',
      sku: 'MAFIRA-ANL-002',
      price: 419.0,
      stock: 8,
      isActive: true,
      weight: 5.0,
      category: { connect: { id: categoriaAneis.id } },
      images: {
        create: [
          { url: '/products/anel-isis-1.jpg', alt: 'Anel Ísis', position: 1 },
        ],
      },
    },
  });

  console.log('✅ Produtos criados');

  // Criar cupons
  await prisma.coupon.create({
    data: {
      code: 'BEMVINDA10',
      description: 'Desconto de boas-vindas',
      type: 'PERCENTAGE',
      value: 10,
      minOrderValue: 200,
      usageLimit: 100,
      isActive: true,
      endDate: new Date('2026-12-31'),
    },
  });

  await prisma.coupon.create({
    data: {
      code: 'PRIMEIRACOMPRA',
      description: 'Desconto primeira compra',
      type: 'FIXED',
      value: 50,
      minOrderValue: 300,
      usageLimit: 50,
      isActive: true,
      endDate: new Date('2026-12-31'),
    },
  });

  console.log('✅ Cupons criados');

  // Criar endereço para o usuário teste
  await prisma.address.create({
    data: {
      userId: user.id,
      name: 'Residência',
      street: 'Rua das Flores',
      number: '123',
      complement: 'Apto 45',
      neighborhood: 'Jardim Botânico',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01234-567',
      country: 'BR',
      isDefault: true,
    },
  });

  console.log('✅ Endereço criado');

  console.log('\n🎉 Seed concluído com sucesso!\n');
  console.log('👤 Admin:');
  console.log('   Email: admin@mafira.com.br');
  console.log('   Senha: admin123\n');
  console.log('👤 Cliente:');
  console.log('   Email: cliente@teste.com');
  console.log('   Senha: user123\n');
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
