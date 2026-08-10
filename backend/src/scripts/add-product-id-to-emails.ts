import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function updateEmailsWithProductId() {
  console.log('Starting to add productId to existing emails...');

  // Update ORDER_CONFIRMATION emails
  const orderConfirmationEmails = await prisma.emailNotification.findMany({
    where: {
      type: 'ORDER_CONFIRMATION',
      productId: null,
    },
  });

  console.log(`Found ${orderConfirmationEmails.length} order confirmation emails without productId`);

  for (const email of orderConfirmationEmails) {
    if (!email.orderId) continue;

    const order = await prisma.order.findUnique({
      where: { id: email.orderId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order || order.items.length === 0) continue;

    // Extract product name from subject (try both old and new format)
    let subjectMatch = email.subject.match(/Pesanan Dikonfirmasi: (.+) dari/);
    if (!subjectMatch) {
      // Old format: "Konfirmasi Pesanan #18"
      // Just take the first product in the order
      if (order.items.length > 0) {
        await prisma.emailNotification.update({
          where: { id: email.id },
          data: { productId: order.items[0].product.id },
        });
        console.log(`Updated ORDER_CONFIRMATION email ${email.id} with productId ${order.items[0].product.id} (old format)`);
      }
      continue;
    }
    
    const productNameInEmail = subjectMatch[1];

    // Find matching product
    const matchingItem = order.items.find(item => item.product.name === productNameInEmail);

    if (matchingItem) {
      await prisma.emailNotification.update({
        where: { id: email.id },
        data: { productId: matchingItem.product.id },
      });
      console.log(`Updated ORDER_CONFIRMATION email ${email.id} with productId ${matchingItem.product.id}`);
    }
  }

  // Update STATUS_UPDATE emails
  const statusUpdateEmails = await prisma.emailNotification.findMany({
    where: {
      type: 'STATUS_UPDATE',
      productId: null,
    },
  });

  console.log(`Found ${statusUpdateEmails.length} status update emails without productId`);

  for (const email of statusUpdateEmails) {
    if (!email.orderId) continue;

    const order = await prisma.order.findUnique({
      where: { id: email.orderId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!order || order.items.length === 0) continue;

    // Extract product name from subject (try both old and new format)
    let subjectMatch = email.subject.match(/(.+) dari .+ - Status:/);
    if (!subjectMatch) {
      // Old format: "Update Status Pesanan #18 : PROCESSING"
      // Just take the first product in the order
      if (order.items.length > 0) {
        await prisma.emailNotification.update({
          where: { id: email.id },
          data: { productId: order.items[0].product.id },
        });
        console.log(`Updated STATUS_UPDATE email ${email.id} with productId ${order.items[0].product.id} (old format)`);
      }
      continue;
    }
    
    const productNameInEmail = subjectMatch[1];

    // Find matching product
    const matchingItem = order.items.find(item => item.product.name === productNameInEmail);

    if (matchingItem) {
      await prisma.emailNotification.update({
        where: { id: email.id },
        data: { productId: matchingItem.product.id },
      });
      console.log(`Updated STATUS_UPDATE email ${email.id} with productId ${matchingItem.product.id}`);
    }
  }

  console.log('Finished updating emails with productId!');
}

updateEmailsWithProductId()
  .catch((error) => {
    console.error('Error updating emails:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
