import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    select: { id: true, name: true, images: true, stock: true },
    take: 5
  });
  console.log(JSON.stringify(products, null, 2));
}

main().then(() => process.exit(0)).catch(console.error);
