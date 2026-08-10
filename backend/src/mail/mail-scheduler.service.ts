import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from './mail.service';

// Service untuk mengirim email terjadwal (scheduler)
// Contoh: laporan penjualan mingguan untuk seller
@Injectable()
export class MailSchedulerService {
  constructor(
    private prisma: PrismaService,
    private mailService: MailService,
  ) {}

  // Fungsi: Kirim laporan penjualan mingguan ke semua seller
  // Dipanggil secara manual atau otomatis via cron job
  async sendWeeklySalesSummaryToAllSellers() {
    try {
      // Get all sellers with stores
      const sellers = await this.prisma.user.findMany({
        where: { 
          role: 'SELLER',
          store: { isNot: null }
        },
        include: { store: true }
      });

      // Calculate date range for last 7 days
      const last7Days = new Date();
      last7Days.setDate(last7Days.getDate() - 7);

      for (const seller of sellers) {
        if (!seller.store) continue;

        // Get orders containing seller's products in the last week
        const orders = await this.prisma.order.findMany({
          where: {
            createdAt: { gte: last7Days },
            status: { not: 'CANCELLED' },
            items: {
              some: {
                product: { storeId: seller.store.id }
              }
            }
          },
          include: {
            items: {
              where: { product: { storeId: seller.store.id } },
              include: { product: true }
            }
          }
        });

        // Calculate weekly statistics
        let totalRevenue = 0;
        let totalItems = 0;
        const productSales = new Map<string, { name: string; quantity: number }>();

        orders.forEach(order => {
          order.items.forEach(item => {
            totalRevenue += Number(item.price) * item.quantity;
            totalItems += item.quantity;

            const existing = productSales.get(item.product.name);
            if (existing) {
              existing.quantity += item.quantity;
            } else {
              productSales.set(item.product.name, {
                name: item.product.name,
                quantity: item.quantity
              });
            }
          });
        });

        // Get top 5 products
        const topProducts = Array.from(productSales.values())
          .sort((a, b) => b.quantity - a.quantity)
          .slice(0, 5);

        // Send email
        await this.mailService.sendWeeklySalesSummary(
          seller.email,
          seller.store.name,
          {
            totalRevenue,
            totalOrders: orders.length,
            totalItems,
            topProducts
          }
        );

        console.log(`✅ Weekly report sent to ${seller.email} (${seller.store.name})`);
      }

      console.log(`📊 Weekly sales summary sent to ${sellers.length} sellers`);
    } catch (error) {
      console.error('Error sending weekly sales summary:', error);
    }
  }
}
