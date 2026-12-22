const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const categories = require('./data/categories');
const users = require('./data/users');
const products = require('./data/products');

const prisma = new PrismaClient();

function placeholderImage(title) {
  return `https://placehold.co/600x800/e8efe9/2f5d50?text=${encodeURIComponent(title)}`;
}

async function main() {
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  await prisma.category.createMany({ data: categories });
  const categoryIds = {};
  for (const category of await prisma.category.findMany()) {
    categoryIds[category.slug] = category.id;
  }

  const userIds = {};
  for (const { password, ...user } of users) {
    const created = await prisma.user.create({
      data: { ...user, passwordHash: await bcrypt.hash(password, 10) },
    });
    userIds[created.username] = created.id;
  }

  for (const { category, seller, ...product } of products) {
    await prisma.product.create({
      data: {
        ...product,
        categoryId: categoryIds[category],
        sellerId: userIds[seller],
        images: { create: [{ url: placeholderImage(product.title), position: 0 }] },
      },
    });
  }

  const [userCount, categoryCount, productCount, imageCount] = await Promise.all([
    prisma.user.count(),
    prisma.category.count(),
    prisma.product.count(),
    prisma.productImage.count(),
  ]);

  console.log('Seed zakończony:');
  console.log(`  użytkownicy: ${userCount}`);
  console.log(`  kategorie:   ${categoryCount}`);
  console.log(`  produkty:    ${productCount}`);
  console.log(`  zdjęcia:     ${imageCount}`);
}

main()
  .catch((error) => {
    console.error('Błąd seeda:', error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
