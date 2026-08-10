// src/dashboard/dashboard.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
// ⚠️ Tambahkan import StoresService
import { StoresService } from '../stores/stores.service'; 


@Injectable()
export class DashboardService {
  // 1. Perbarui constructor untuk meng-inject StoresService
  constructor(
    private prisma: PrismaService,
    // Asumsi StoresService dibutuhkan untuk fungsi dashboard seller lain
    private storesService: StoresService 
  ) {}
  
  // =================================================================
  // === FUNGSI BARU: HAPUS AKUN PENJUAL (SELLER) ===
  // =================================================================
  async deleteSellerAccount(sellerId: number): Promise<void> {
    
    // 1. Verifikasi role dan keberadaan User
    const user = await this.prisma.user.findUnique({
        where: { id: sellerId },
        select: { id: true, role: true } 
    });

    if (!user || user.role !== 'SELLER') {
        throw new NotFoundException('Akun pengguna tidak ditemukan atau bukan penjual.');
    }

    try {
        // ⚠️ PERBAIKAN: Kolom 'sellerId' sudah dihapus dari tabel 'Product'.
        // Kita tidak bisa lagi menghapus product dengan Product.sellerId.
        // Sekarang, kita hapus Toko ('Store') milik Seller tersebut.
        // (Asumsi: 'onDelete: Cascade' di model Store sudah diatur untuk menghapus Product)
        
        await this.prisma.store.deleteMany({
            where: { sellerId: sellerId },
        });
        
        // Baris ini yang sebelumnya error sudah diganti logikanya.
        // Hapus entitas User itu sendiri (yang memiliki role 'SELLER')
        await this.prisma.user.delete({
            where: { id: sellerId },
        });
        
    } catch (error) {
        console.error("DEBUG HAPUS AKUN - ERROR PRISMA:", error);
        throw new Error("Penghapusan gagal karena keterkaitan data lainnya.");
    }
  }


  // =================================================================
  // === FUNGSI LAMA: GET ADMIN DASHBOARD STATS ===
  // =================================================================
  async getAdminDashboardStats() {
    // FUNGSI INI TETAP AMAN KARENA TIDAK MENGGUNAKAN Product.sellerId

    // 1. Data Utama (Revenue & Count)
    const orderMetrics = await this.prisma.order.aggregate({
      _sum: { total: true },
      _count: { id: true },
      where: { status: { not: 'CANCELLED' } },
    });

    // 2. Breakdown Status
    const statusBreakdown = await this.prisma.order.groupBy({
      by: ['status'],
      _count: { id: true },
    });

    // 3. Produk Terlaris (exclude CANCELLED orders)
    const topSelling = await this.prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true },
      where: {
        order: {
          status: { not: 'CANCELLED' }
        }
      },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5,
    });
    
    // 4. Alert Stok
    const lowStockAlerts = await this.prisma.product.findMany({
        where: { stock: { lt: 10 } },
        // Tidak perlu include seller lagi karena data produk tidak ada sellerId
        select: { id: true, name: true, stock: true }, 
    });

    // 5. FITUR BARU: Data Tren Penjualan (Daily, Weekly, Monthly)
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);

    // Daily trend (7 hari terakhir)
    const dailyOrders = await this.prisma.order.findMany({
        where: { 
            createdAt: { gte: last7Days },
            status: { not: 'CANCELLED' }
        },
        select: { createdAt: true, total: true }
    });

    const dailyTrendMap = new Map<string, { revenue: number, orders: number }>();
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateKey = d.toISOString().split('T')[0];
        dailyTrendMap.set(dateKey, { revenue: 0, orders: 0 });
    }
    dailyOrders.forEach(order => {
        const dateKey = order.createdAt.toISOString().split('T')[0];
        const current = dailyTrendMap.get(dateKey) || { revenue: 0, orders: 0 };
        dailyTrendMap.set(dateKey, { 
            revenue: current.revenue + Number(order.total),
            orders: current.orders + 1
        });
    });
    const dailyTrend = Array.from(dailyTrendMap, ([date, data]) => ({
        date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        revenue: data.revenue,
        orders: data.orders
    }));

    // Weekly trend (4 minggu terakhir)
    const weeklyTrendMap = new Map<string, { revenue: number, orders: number }>();
    for (let i = 3; i >= 0; i--) {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - (i * 7));
        const weekKey = `Minggu ${4 - i}`;
        weeklyTrendMap.set(weekKey, { revenue: 0, orders: 0 });
    }
    const weeklyOrders = await this.prisma.order.findMany({
        where: { 
            createdAt: { gte: last30Days },
            status: { not: 'CANCELLED' }
        },
        select: { createdAt: true, total: true }
    });
    weeklyOrders.forEach(order => {
        const daysAgo = Math.floor((Date.now() - order.createdAt.getTime()) / (1000 * 60 * 60 * 24));
        const weekIndex = Math.min(Math.floor(daysAgo / 7), 3);
        const weekKey = `Minggu ${4 - weekIndex}`;
        const current = weeklyTrendMap.get(weekKey) || { revenue: 0, orders: 0 };
        weeklyTrendMap.set(weekKey, {
            revenue: current.revenue + Number(order.total),
            orders: current.orders + 1
        });
    });
    const weeklyTrend = Array.from(weeklyTrendMap, ([week, data]) => ({
        date: week,
        revenue: data.revenue,
        orders: data.orders
    }));

    // Monthly trend (12 bulan terakhir)
    const monthlyTrendMap = new Map<string, { revenue: number, orders: number }>();
    for (let i = 11; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const monthKey = d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
        monthlyTrendMap.set(monthKey, { revenue: 0, orders: 0 });
    }
    const last12Months = new Date();
    last12Months.setMonth(last12Months.getMonth() - 12);
    const monthlyOrders = await this.prisma.order.findMany({
        where: { 
            createdAt: { gte: last12Months },
            status: { not: 'CANCELLED' }
        },
        select: { createdAt: true, total: true }
    });
    monthlyOrders.forEach(order => {
        const monthKey = order.createdAt.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
        const current = monthlyTrendMap.get(monthKey) || { revenue: 0, orders: 0 };
        monthlyTrendMap.set(monthKey, {
            revenue: current.revenue + Number(order.total),
            orders: current.orders + 1
        });
    });
    const monthlyTrend = Array.from(monthlyTrendMap, ([month, data]) => ({
        date: month,
        revenue: data.revenue,
        orders: data.orders
    }));

    return {
      totalRevenue: orderMetrics._sum.total || 0,
      totalOrders: orderMetrics._count.id,
      statusBreakdown,
      topSellingItems: topSelling,
      lowStockAlerts,
      salesTrend: {
        daily: dailyTrend,
        weekly: weeklyTrend,
        monthly: monthlyTrend
      }
    };
  }

  // =================================================================
  // === FUNGSI BARU: GET SELLER DASHBOARD STATS ===
  // =================================================================
  async getSellerDashboardStats(sellerId: number) {
    // 1. Dapatkan store milik seller
    const store = await this.storesService.findStoreIdBySeller(sellerId);
    
    // 2. Hitung langsung dari OrderItem yang produknya milik toko seller (exclude CANCELLED)
    const orderItemsStats = await this.prisma.orderItem.aggregate({
      where: {
        product: {
          storeId: store.id
        },
        order: {
          status: { not: 'CANCELLED' }
        }
      },
      _sum: {
        quantity: true
      },
      _count: {
        id: true
      }
    });

    // 3. Hitung total revenue dari order items seller
    const orderItems = await this.prisma.orderItem.findMany({
      where: {
        product: {
          storeId: store.id
        },
        order: {
          status: { not: 'CANCELLED' }
        }
      },
      include: {
        order: true
      }
    });

    let totalRevenue = 0;
    orderItems.forEach(item => {
      totalRevenue += Number(item.price) * item.quantity;
    });

    // 4. Hitung jumlah order unik yang mengandung produk seller
    const uniqueOrderIds = new Set(orderItems.map(item => item.orderId));
    const totalOrders = uniqueOrderIds.size;

    // 4. Breakdown status
    const statusBreakdown = await this.prisma.order.groupBy({
      by: ['status'],
      _count: { id: true },
      where: {
        items: {
          some: {
            product: {
              storeId: store.id
            }
          }
        }
      }
    });

    // 5. Produk terlaris dari toko seller (exclude CANCELLED orders)
    const topSelling = await this.prisma.orderItem.groupBy({
      by: ['productId'],
      _sum: { quantity: true },
      where: {
        product: {
          storeId: store.id
        },
        order: {
          status: { not: 'CANCELLED' }
        }
      },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5,
    });

    // 6. Alert stok rendah dari toko seller
    const lowStockAlerts = await this.prisma.product.findMany({
      where: { 
        storeId: store.id,
        stock: { lt: 10 } 
      },
      select: { id: true, name: true, stock: true },
    });

    // 7. Tren penjualan (Daily, Weekly, Monthly) untuk toko seller
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    const last30Days = new Date();
    last30Days.setDate(last30Days.getDate() - 30);
    const last12Months = new Date();
    last12Months.setMonth(last12Months.getMonth() - 12);

    // Daily trend
    const dailyOrders = await this.prisma.order.findMany({
      where: { 
        createdAt: { gte: last7Days },
        status: { not: 'CANCELLED' },
        items: { some: { product: { storeId: store.id } } }
      },
      include: {
        items: { where: { product: { storeId: store.id } } }
      }
    });

    const dailyTrendMap = new Map<string, { revenue: number, orders: number }>();
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateKey = d.toISOString().split('T')[0];
      dailyTrendMap.set(dateKey, { revenue: 0, orders: 0 });
    }
    dailyOrders.forEach(order => {
      const dateKey = order.createdAt.toISOString().split('T')[0];
      const current = dailyTrendMap.get(dateKey) || { revenue: 0, orders: 0 };
      let orderTotal = 0;
      order.items.forEach(item => {
        orderTotal += Number(item.price) * item.quantity;
      });
      dailyTrendMap.set(dateKey, {
        revenue: current.revenue + orderTotal,
        orders: current.orders + 1
      });
    });
    const dailyTrend = Array.from(dailyTrendMap, ([date, data]) => ({
      date: new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
      revenue: data.revenue,
      orders: data.orders
    }));

    // Weekly trend
    const weeklyTrendMap = new Map<string, { revenue: number, orders: number }>();
    for (let i = 3; i >= 0; i--) {
      weeklyTrendMap.set(`Minggu ${4 - i}`, { revenue: 0, orders: 0 });
    }
    const weeklyOrders = await this.prisma.order.findMany({
      where: { 
        createdAt: { gte: last30Days },
        status: { not: 'CANCELLED' },
        items: { some: { product: { storeId: store.id } } }
      },
      include: {
        items: { where: { product: { storeId: store.id } } }
      }
    });
    weeklyOrders.forEach(order => {
      const daysAgo = Math.floor((Date.now() - order.createdAt.getTime()) / (1000 * 60 * 60 * 24));
      const weekIndex = Math.min(Math.floor(daysAgo / 7), 3);
      const weekKey = `Minggu ${4 - weekIndex}`;
      const current = weeklyTrendMap.get(weekKey) || { revenue: 0, orders: 0 };
      let orderTotal = 0;
      order.items.forEach(item => {
        orderTotal += Number(item.price) * item.quantity;
      });
      weeklyTrendMap.set(weekKey, {
        revenue: current.revenue + orderTotal,
        orders: current.orders + 1
      });
    });
    const weeklyTrend = Array.from(weeklyTrendMap, ([week, data]) => ({
      date: week,
      revenue: data.revenue,
      orders: data.orders
    }));

    // Monthly trend
    const monthlyTrendMap = new Map<string, { revenue: number, orders: number }>();
    for (let i = 11; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthKey = d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
      monthlyTrendMap.set(monthKey, { revenue: 0, orders: 0 });
    }
    const monthlyOrders = await this.prisma.order.findMany({
      where: { 
        createdAt: { gte: last12Months },
        status: { not: 'CANCELLED' },
        items: { some: { product: { storeId: store.id } } }
      },
      include: {
        items: { where: { product: { storeId: store.id } } }
      }
    });
    monthlyOrders.forEach(order => {
      const monthKey = order.createdAt.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
      const current = monthlyTrendMap.get(monthKey) || { revenue: 0, orders: 0 };
      let orderTotal = 0;
      order.items.forEach(item => {
        orderTotal += Number(item.price) * item.quantity;
      });
      monthlyTrendMap.set(monthKey, {
        revenue: current.revenue + orderTotal,
        orders: current.orders + 1
      });
    });
    const monthlyTrend = Array.from(monthlyTrendMap, ([month, data]) => ({
      date: month,
      revenue: data.revenue,
      orders: data.orders
    }));

    return {
      totalRevenue,
      totalOrders: totalOrders,
      totalItems: orderItemsStats._sum.quantity || 0,
      statusBreakdown,
      topSellingItems: topSelling,
      lowStockAlerts,
      salesTrend: {
        daily: dailyTrend,
        weekly: weeklyTrend,
        monthly: monthlyTrend
      }
    };
  }
}