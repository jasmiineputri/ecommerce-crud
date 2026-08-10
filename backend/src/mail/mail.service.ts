import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { PrismaService } from '../prisma/prisma.service';

// Service untuk mengirim email dan menyimpan notifikasi ke database
@Injectable()
export class MailService {
  constructor(
    private mailerService: MailerService, // Service untuk kirim email
    private prisma: PrismaService, // Service untuk simpan ke database
  ) {}

  // Fungsi 1: Kirim email konfirmasi pesanan ke customer
  // Email berisi detail produk, jumlah, harga, ongkir, dan total
  async sendOrderConfirmation(
    userEmail: string, 
    orderId: number, 
    productId: number,
    productName: string,
    quantity: number,
    storeName: string,
    itemPrice: number,
    courier?: string,
    shippingCost?: number
  ) {
    const subject = `Pesanan Dikonfirmasi: ${productName} dari ${storeName}`;
    const shippingInfo = courier && shippingCost ? `
      <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;">
        <span style="color: #666; font-size: 0.9em;">🚚 Kurir: ${courier}</span><br/>
        <span style="color: #666; font-size: 0.9em;">💰 Ongkir: Rp ${shippingCost.toLocaleString('id-ID')}</span>
      </div>
    ` : '';
    
    const totalPrice = itemPrice * quantity + (shippingCost || 0);
    
    const content = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h3 style="color: #28a745;">Terima kasih telah berbelanja!</h3>
        <p>Pesanan Anda dengan Order ID <b>#${orderId}</b> berhasil dibuat.</p>
        
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #28a745;">
          <h4 style="margin: 0 0 10px 0; color: #333;">Detail Produk:</h4>
          <div style="background: white; padding: 12px; border-radius: 4px;">
            <strong style="font-size: 1.1em;">${productName}</strong><br/>
            <span style="color: #666; font-size: 0.9em;">Toko: ${storeName}</span><br/>
            <span style="color: #666; font-size: 0.9em;">Jumlah: ${quantity}x @ Rp ${itemPrice.toLocaleString('id-ID')}</span><br/>
            ${shippingInfo}
            <strong style="margin-top: 8px; display: inline-block; color: #28a745; font-size: 1.1em;">Total: Rp ${totalPrice.toLocaleString('id-ID')}</strong>
          </div>
        </div>
        
        <p style="color: #666;">Kami akan segera memproses pesanan Anda.</p>
      </div>
    `;
    
    try {
      console.log(`Sending order confirmation to ${userEmail} for order #${orderId} - ${productName}`);
      
      // Send email
      await this.mailerService.sendMail({
        to: userEmail,
        subject,
        html: content,
      });
      
      // Save to database
      const user = await this.prisma.user.findUnique({ where: { email: userEmail } });
      if (user) {
        await this.prisma.emailNotification.create({
          data: {
            userId: user.id,
            type: 'ORDER_CONFIRMATION',
            subject,
            content,
            orderId,
            productId,
          }
        });
      }
      
      console.log(`Order confirmation email sent to ${userEmail}`);
    } catch (error) {
      console.error(`Failed to send order confirmation to ${userEmail}:`, error);
    }
  }

  // 2. Update Status (Ke Customer)
  async sendStatusUpdate(
    userEmail: string, 
    orderId: number, 
    status: string,
    productId: number,
    productName: string,
    quantity: number,
    storeName: string
  ) {
    const subject = `${productName} dari ${storeName} - Status: ${status}`;
    const content = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h3>Halo, ada update untuk pesanan Anda!</h3>
        <p>Pesanan <b>#${orderId}</b> sekarang berstatus: 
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
    
    try {
      console.log(`Sending status update to ${userEmail} for order #${orderId} - ${productName} - ${status}`);
      
      // Send email
      await this.mailerService.sendMail({
        to: userEmail,
        subject,
        html: content,
      });
      
      // Save to database
      const user = await this.prisma.user.findUnique({ where: { email: userEmail } });
      if (user) {
        await this.prisma.emailNotification.create({
          data: {
            userId: user.id,
            type: 'STATUS_UPDATE',
            subject,
            content,
            orderId,
            productId,
          }
        });
      }
      
      console.log(`Status update email sent to ${userEmail}`);
    } catch (error) {
      console.error(`Failed to send status update to ${userEmail}:`, error);
    }
  }

  // 3. Alert Pesanan Baru (Ke Seller)
  async sendNewOrderAlert(
    sellerEmail: string, 
    orderId: number, 
    products: Array<{ name: string, quantity: number, storeName: string }>
  ) {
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
    
    const subject = `Pesanan Baru: ${productNames} (Order #${orderId})`;
    const content = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h3 style="color: #28a745;">Selamat! Produk Anda terjual.</h3>
        <p>Order ID: <b>#${orderId}</b></p>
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
    
    try {
      console.log(`Sending new order alert to seller ${sellerEmail} for order #${orderId}`);
      
      // Send email
      await this.mailerService.sendMail({
        to: sellerEmail,
        subject,
        html: content,
      });
      
      // Save to database
      const user = await this.prisma.user.findUnique({ where: { email: sellerEmail } });
      if (user) {
        await this.prisma.emailNotification.create({
          data: {
            userId: user.id,
            type: 'NEW_ORDER',
            subject,
            content,
            orderId,
          }
        });
      }
      
      console.log(`New order alert sent to seller ${sellerEmail}`);
    } catch (error) {
      console.error(`Failed to send new order alert to ${sellerEmail}:`, error);
    }
  }

  // 4. Alert Stok Menipis (Ke Seller) - FITUR BARU
  async sendLowStockAlert(sellerEmail: string, productName: string, remainingStock: number) {
    const subject = `PERINGATAN: Stok ${productName} Menipis!`;
    const content = `
      <div style="border: 2px solid red; padding: 15px;">
        <h2 style="color: red; margin: 0;">Stok Kritis</h2>
        <p>Produk <b>${productName}</b> tersisa <b>${remainingStock} unit</b>.</p>
        <p>Harap segera lakukan restock melalui Dashboard.</p>
      </div>
    `;
    
    try {
      console.log(`Sending low stock alert to ${sellerEmail} for ${productName} (${remainingStock} left)`);
      
      // Send email
      await this.mailerService.sendMail({
        to: sellerEmail,
        subject,
        html: content,
      });
      
      // Save to database
      const user = await this.prisma.user.findUnique({ where: { email: sellerEmail } });
      if (user) {
        await this.prisma.emailNotification.create({
          data: {
            userId: user.id,
            type: 'LOW_STOCK',
            subject,
            content,
          }
        });
      }
      
      console.log(`Low stock alert sent to ${sellerEmail}`);
    } catch (error) {
      console.error(`Failed to send low stock alert to ${sellerEmail}:`, error);
    }
  }

  // 5. Weekly Sales Summary (Ke Seller)
  async sendWeeklySalesSummary(
    sellerEmail: string, 
    storeName: string,
    weeklyStats: {
      totalRevenue: number;
      totalOrders: number;
      totalItems: number;
      topProducts: Array<{ name: string; quantity: number }>;
    }
  ) {
    const topProductsList = weeklyStats.topProducts
      .map((p, index) => `<li>${index + 1}. ${p.name} - ${p.quantity} unit</li>`)
      .join('');

    const subject = `Laporan Penjualan Mingguan - ${storeName}`;
    const content = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff;">Laporan Penjualan Mingguan</h2>
        <p>Halo, berikut adalah ringkasan penjualan toko <b>${storeName}</b> minggu ini:</p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Statistik Utama</h3>
          <ul style="list-style: none; padding: 0;">
            <li><b>Total Pendapatan:</b> Rp ${weeklyStats.totalRevenue.toLocaleString('id-ID')}</li>
            <li><b>Total Pesanan:</b> ${weeklyStats.totalOrders}</li>
            <li><b>Total Produk Terjual:</b> ${weeklyStats.totalItems} unit</li>
          </ul>
        </div>

        <div style="background: #fff3cd; padding: 20px; border-radius: 10px; border-left: 4px solid #ffc107;">
          <h3 style="margin-top: 0;">Top 5 Produk Terlaris</h3>
          <ol style="padding-left: 20px;">
            ${topProductsList || '<li>Belum ada data</li>'}
          </ol>
        </div>

        <p style="color: #666; margin-top: 20px;">
          Terus tingkatkan performa toko Anda! Login ke dashboard untuk detail lebih lanjut.
        </p>
      </div>
    `;

    try {
      console.log(`Sending weekly sales summary to ${sellerEmail}`);
      
      // Send email
      await this.mailerService.sendMail({
        to: sellerEmail,
        subject,
        html: content,
      });
      
      // Save to database
      const user = await this.prisma.user.findUnique({ where: { email: sellerEmail } });
      if (user) {
        await this.prisma.emailNotification.create({
          data: {
            userId: user.id,
            type: 'WEEKLY_REPORT',
            subject,
            content,
          }
        });
      }
      
      console.log(`Weekly sales summary sent to ${sellerEmail}`);
    } catch (error) {
      console.error(`Failed to send weekly sales summary to ${sellerEmail}:`, error);
    }
  }
}