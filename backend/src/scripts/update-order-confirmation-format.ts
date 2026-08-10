import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function updateOrderConfirmationFormats() {
  console.log('Starting order confirmation email format update...');

  // Get all ORDER_CONFIRMATION emails
  const orderConfirmationEmails = await prisma.emailNotification.findMany({
    where: {
      type: 'ORDER_CONFIRMATION',
    },
  });

  console.log(`Found ${orderConfirmationEmails.length} order confirmation emails to process`);

  for (const email of orderConfirmationEmails) {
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

    // Create new email for each product
    for (const item of order.items) {
      const productName = item.product.name;
      const storeName = item.product.store?.name || 'Toko';
      const quantity = item.quantity;
      const itemPrice = Number(item.product.price);

      const newSubject = `Pesanan Dikonfirmasi: ${productName} dari ${storeName}`;
      const newContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h3 style="color: #28a745;">Terima kasih telah berbelanja!</h3>
          <p>Pesanan Anda dengan Order ID <b>#${order.id}</b> berhasil dibuat.</p>
          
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

      // Create new email notification for each product
      await prisma.emailNotification.create({
        data: {
          userId: email.userId,
          type: 'ORDER_CONFIRMATION',
          subject: newSubject,
          content: newContent,
          orderId: order.id,
          createdAt: email.createdAt,
          read: email.read,
        },
      });

      console.log(`Created new confirmation email for product: ${productName}`);
    }

    // Delete old email
    await prisma.emailNotification.delete({
      where: { id: email.id },
    });

    console.log(`Deleted old confirmation email ${email.id}`);
  }

  console.log('Order confirmation email format update completed!');
}

updateOrderConfirmationFormats()
  .catch((error) => {
    console.error('Error updating order confirmation email formats:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
