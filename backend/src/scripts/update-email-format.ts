import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function updateEmailFormats() {
  console.log('Starting email format update...');

  // Get all STATUS_UPDATE emails
  const statusUpdateEmails = await prisma.emailNotification.findMany({
    where: {
      type: 'STATUS_UPDATE',
    },
  });

  console.log(`Found ${statusUpdateEmails.length} status update emails to process`);

  for (const email of statusUpdateEmails) {
    if (!email.orderId) {
      console.log(`Skipping email ${email.id} - no order ID found`);
      continue;
    }

    // Get order with items
    const order = await prisma.order.findUnique({
      where: { id: email.orderId },
      include: {
        items: {
          include: {
            product: {
              include: {
                store: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      console.log(`Skipping email ${email.id} - order not found`);
      continue;
    }
    
    // Extract status from old subject
    const statusMatch = email.subject.match(/: (\w+)$/);
    const status = statusMatch ? statusMatch[1] : 'PROCESSING';

    // Update each item in the order
    for (const item of order.items) {
      const productName = item.product.name;
      const storeName = item.product.store?.name || 'Toko';
      const quantity = item.quantity;

      const newSubject = `${productName} dari ${storeName} - Status: ${status}`;
      const newContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h3>Halo, ada update untuk pesanan Anda!</h3>
          <p>Pesanan <b>#${order.id}</b> sekarang berstatus: 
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

      // Create new email notification for each product
      await prisma.emailNotification.create({
        data: {
          userId: email.userId,
          type: 'STATUS_UPDATE',
          subject: newSubject,
          content: newContent,
          orderId: order.id,
          createdAt: email.createdAt,
          read: email.read,
        },
      });

      console.log(`Created new email for product: ${productName}`);
    }

    // Delete old email
    await prisma.emailNotification.delete({
      where: { id: email.id },
    });

    console.log(`Deleted old email ${email.id}`);
  }

  console.log('Email format update completed!');
}

updateEmailFormats()
  .catch((error) => {
    console.error('Error updating email formats:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
