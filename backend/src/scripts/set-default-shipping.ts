import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function setDefaultShipping() {
  console.log('⚠️  Script ini sudah tidak digunakan lagi.');
  console.log('💡 Sistem sekarang menggunakan location-based pricing:');
  console.log('   - Pulau Jawa: Rp 8.000');
  console.log('   - Luar Jawa: Rp 10.000');
  console.log('   - Tidak perlu set shipping per produk lagi.\n');
  
  await prisma.$disconnect();
}

setDefaultShipping();
