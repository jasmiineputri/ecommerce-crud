import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Starting to fix missing images...\n');
  
  const uploadsDir = '/Users/jasmine/fp-pbkk/backend/uploads';
  const filesInUploads = new Set(fs.readdirSync(uploadsDir));
  
  const products = await prisma.product.findMany({
    select: { id: true, name: true, images: true }
  });
  
  let deletedCount = 0;
  let updatedCount = 0;
  
  for (const product of products) {
    if (product.images && product.images.length > 0) {
      const validImages = (product.images as string[]).filter(img => filesInUploads.has(img));
      
      if (validImages.length === 0) {
        // No valid images - delete product
        await prisma.product.delete({
          where: { id: product.id }
        });
        console.log(`🗑️  Deleted product: ${product.name} (no valid images)`);
        deletedCount++;
      } else if (validImages.length !== product.images.length) {
        // Some images missing - update with valid ones only
        await prisma.product.update({
          where: { id: product.id },
          data: { images: validImages }
        });
        console.log(`✏️  Updated product: ${product.name} (removed ${product.images.length - validImages.length} missing images)`);
        updatedCount++;
      }
    }
  }
  
  console.log(`\n✅ Done!`);
  console.log(`   Deleted products with no images: ${deletedCount}`);
  console.log(`   Updated products with partial images: ${updatedCount}`);
}

main().then(() => process.exit(0)).catch(console.error);
