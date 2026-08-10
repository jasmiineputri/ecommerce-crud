import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fixOldEmailSubjects() {
  console.log('Starting to fix old email subjects...');

  // Fix ORDER_CONFIRMATION emails with old format
  const oldConfirmations = await prisma.emailNotification.findMany({
    where: {
      type: 'ORDER_CONFIRMATION',
      subject: {
        contains: 'Konfirmasi Pesanan #'
      }
    }
  });

  console.log(`Found ${oldConfirmations.length} old ORDER_CONFIRMATION emails`);

  for (const email of oldConfirmations) {
    if (!email.orderId || !email.productId) {
      console.log(`Skipping email ${email.id} - missing orderId or productId`);
      continue;
    }

    // Get order item to find product details
    const orderItem = await prisma.orderItem.findFirst({
      where: {
        orderId: email.orderId,
        productId: email.productId
      },
      include: {
        product: {
          include: {
            store: true
          }
        }
      }
    });

    if (!orderItem) {
      console.log(`Skipping email ${email.id} - order item not found`);
      continue;
    }

    const productName = orderItem.product.name;
    const storeName = orderItem.product.store?.name || 'Toko';
    const quantity = orderItem.quantity;
    const itemPrice = Number(orderItem.product.price);

    const newSubject = `Pesanan Dikonfirmasi: ${productName} dari ${storeName}`;
    const newContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h3 style="color: #28a745;">Terima kasih telah berbelanja!</h3>
        <p>Pesanan Anda dengan Order ID <b>#${email.orderId}</b> berhasil dibuat.</p>
        
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #28a745;">
          <h4 style="margin: 0 0 10px 0; color: #333;">Detail Produk:</h4>
          <div style="background: white; padding: 12px; border-radius: 4px;">
            <strong style="font-size: 1.1em;">${productName}</strong><br/>
            <span style="color: #666; font-size: 0.9em;">Toko: ${storeName}</span><br/>
            <span style="color: #666; font-size: 0.9em;">Jumlah: ${quantity}x</span><br/>
            <span style="color: #666; font-size: 0.9em;">Harga: Rp ${itemPrice.toLocaleString('id-ID')}</span><br/>
            <strong style="margin-top: 8px; display: inline-block; color: #28a745;">Subtotal: Rp ${(itemPrice * quantity).toLocaleString('id-ID')}</strong>
          </div>
        </div>
        
        <p style="color: #666;">Kami akan segera memproses pesanan Anda.</p>
      </div>
    `;

    await prisma.emailNotification.update({
      where: { id: email.id },
      data: {
        subject: newSubject,
        content: newContent
      }
    });

    console.log(`Updated ORDER_CONFIRMATION email ${email.id}: ${newSubject}`);
  }

  // Fix STATUS_UPDATE emails with old format
  const oldStatusUpdates = await prisma.emailNotification.findMany({
    where: {
      type: 'STATUS_UPDATE',
      subject: {
        contains: 'Update Status Pesanan #'
      }
    }
  });

  console.log(`Found ${oldStatusUpdates.length} old STATUS_UPDATE emails`);

  for (const email of oldStatusUpdates) {
    if (!email.orderId || !email.productId) {
      console.log(`Skipping email ${email.id} - missing orderId or productId`);
      continue;
    }

    // Extract status from old subject
    const statusMatch = email.subject.match(/: (\w+)$/);
    const status = statusMatch ? statusMatch[1] : 'PROCESSING';

    // Get order item to find product details
    const orderItem = await prisma.orderItem.findFirst({
      where: {
        orderId: email.orderId,
        productId: email.productId
      },
      include: {
        product: {
          include: {
            store: true
          }
        }
      }
    });

    if (!orderItem) {
      console.log(`Skipping email ${email.id} - order item not found`);
      continue;
    }

    const productName = orderItem.product.name;
    const storeName = orderItem.product.store?.name || 'Toko';
    const quantity = orderItem.quantity;

    const newSubject = `${productName} dari ${storeName} - Status: ${status}`;
    const newContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h3>Halo, ada update untuk pesanan Anda!</h3>
        <p>Pesanan <b>#${email.orderId}</b> sekarang berstatus: 
           <strong style="color: blue;">${status}</strong>
        </p>
        
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #007bff;">
          <h4 style="margin: 0 0 10px 0; color: #333;">Detail Produk:</h4>
          <div style="background: white; padding: 12px; border-radius: 4px; margin: 8px 0;">
            <strong style="font-size: 1.1em;">${productName}</strong><br/>
            <span style="color: #666; font-size: 0.9em;">Toko: ${storeName}</span><br/>
            <span style="color: #666; font-size: 0.9em;">Jumlah: ${quantity}x</span><br/>
            <span style="display: inline-block; margin-top: 8px; padding: 6px 12px; background: #007bff; color: white; border-radius: 4px; font-size: 0.9em; font-weight: bold;">
              Status: ${status}
            </span>
          </div>
        </div>
        
        <p style="color: #666; margin-top: 20px;">
          Silakan cek dashboard untuk informasi lebih lanjut.
        </p>
      </div>
    `;

    await prisma.emailNotification.update({
      where: { id: email.id },
      data: {
        subject: newSubject,
        content: newContent
      }
    });

    console.log(`Updated STATUS_UPDATE email ${email.id}: ${newSubject}`);
  }

  console.log('Finished fixing old email subjects!');
}

fixOldEmailSubjects()
  .catch((error) => {
    console.error('Error fixing email subjects:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
