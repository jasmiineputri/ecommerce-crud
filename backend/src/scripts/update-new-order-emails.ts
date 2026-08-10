import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function updateNewOrderEmailSubjects() {
  console.log('Starting to update NEW_ORDER email subjects...');

  // Get all NEW_ORDER emails
  const newOrderEmails = await prisma.emailNotification.findMany({
    where: {
      type: 'NEW_ORDER',
    },
  });

  console.log(`Found ${newOrderEmails.length} NEW_ORDER emails to update`);

  for (const email of newOrderEmails) {
    if (!email.orderId) {
      console.log(`Skipping email ${email.id} - no orderId`);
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
        user: true,
      },
    });

    if (!order) {
      console.log(`Skipping email ${email.id} - order not found`);
      continue;
    }

    // Get the seller's products from this order
    const sellerEmail = await prisma.user.findUnique({
      where: { id: email.userId },
      include: {
        store: {
          select: { id: true }
        }
      }
    });

    if (!sellerEmail || !sellerEmail.store) {
      console.log(`Skipping email ${email.id} - seller not found`);
      continue;
    }

    // Filter items that belong to this seller's store
    const sellerItems = order.items.filter(item => item.product.storeId === sellerEmail.store?.id);

    if (sellerItems.length === 0) {
      console.log(`Skipping email ${email.id} - no items for this seller`);
      continue;
    }

    // Build product list
    const products = sellerItems.map(item => ({
      name: item.product.name,
      quantity: item.quantity,
      storeName: item.product.store?.name || 'Toko'
    }));

    const productsList = products
      .map(p => `
        <li style="margin: 8px 0; padding: 10px; background: #f8f9fa; border-radius: 4px;">
          <strong>${p.name}</strong><br/>
          <span style="color: #666; font-size: 0.9em;">Jumlah: ${p.quantity}x</span>
        </li>
      `)
      .join('');

    const storeName = products[0]?.storeName || 'Toko Anda';

    // Create subject with product names
    let productNames = products.map(p => p.name).join(', ');
    if (productNames.length > 50) {
      productNames = products[0].name + (products.length > 1 ? ` dan ${products.length - 1} lainnya` : '');
    }

    const newSubject = `Pesanan Baru: ${productNames} (Order #${email.orderId})`;
    const newContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h3 style="color: #28a745;">Selamat! Produk Anda terjual.</h3>
        <p>Order ID: <b>#${email.orderId}</b></p>
        <p>Toko: <b>${storeName}</b></p>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #ffc107;">
          <h4 style="margin: 0 0 10px 0;">Produk yang Dipesan:</h4>
          <ul style="list-style: none; margin: 0; padding: 0;">
            ${productsList}
          </ul>
        </div>
        
        <p style="color: #666;">Segera proses pesanan ini di Dashboard Seller.</p>
      </div>
    `;

    await prisma.emailNotification.update({
      where: { id: email.id },
      data: {
        subject: newSubject,
        content: newContent,
      },
    });

    console.log(`Updated NEW_ORDER email ${email.id}: ${newSubject}`);
  }

  console.log('Finished updating NEW_ORDER email subjects!');
}

updateNewOrderEmailSubjects()
  .catch((error) => {
    console.error('Error updating NEW_ORDER emails:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
