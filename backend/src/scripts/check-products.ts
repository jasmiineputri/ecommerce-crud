import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function checkProducts() {
  const products = await prisma.product.findMany({
    select: { id: true, name: true, category: true, price: true, stock: true }
  });
  
  console.log('=== PRODUK YANG ADA ===');
  products.forEach(p => {
    console.log(`ID: ${p.id} - ${p.name} (${p.category})`);
    console.log(`  Price: Rp ${Number(p.price).toLocaleString()}, Stock: ${p.stock}`);
  });
  
  console.log(`\nTotal: ${products.length} produk`);
  
  await prisma.$disconnect();
}

checkProducts();
