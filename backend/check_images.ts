import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    select: { id: true, name: true, images: true }
  });

  // Correct path to uploads folder
  const uploadsDir = path.join('/Users/jasmine/fp-pbkk/backend', 'uploads');
  const filesInUploads = fs.readdirSync(uploadsDir);
  
  console.log(`\n📁 Total files in uploads folder: ${filesInUploads.length}`);
  console.log(`📦 Total products: ${products.length}`);
  
  let missingCount = 0;
  let totalImages = 0;
  
  products.forEach(product => {
    if (product.images && product.images.length > 0) {
      product.images.forEach((img: any) => {
        totalImages++;
        const filePath = path.join(uploadsDir, img);
        if (!fs.existsSync(filePath)) {
          console.log(`❌ Missing: ${img} (Product: ${product.name})`);
          missingCount++;
        }
      });
    }
  });
  
  console.log(`\n📊 Summary:`);
  console.log(`   Total images in DB: ${totalImages}`);
  console.log(`   Missing files: ${missingCount}`);
  console.log(`   Match: ${totalImages - missingCount}/${totalImages}`);
  
  if (missingCount === 0) {
    console.log(`\n✅ All images exist in folder!`);
  }
}

main().then(() => process.exit(0)).catch(console.error);
