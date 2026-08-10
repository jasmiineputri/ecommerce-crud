import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';
import { OrderStatus } from '@prisma/client';

// Service untuk logika bisnis pesanan (checkout, history, update status)
@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService, // Service untuk akses database
    private mailService: MailService, // Service untuk kirim email notifikasi
  ) {}

  // Fungsi 1: Checkout - Mengubah item keranjang menjadi pesanan
  // Validasi: keranjang tidak boleh kosong, alamat harus lengkap
  // Proses: buat order, kurangi stok, kirim email, hapus item dari keranjang
  async checkout(userId: number, shippingAddress: {
    recipientName: string;
    recipientPhone: string;
    address: string;
    city: string;
    province: string;
    postalCode: string;
  }, selectedItemIds?: number[]) {
    const cart = await this.prisma.cart.findUnique({
        where: { userId },
        include: {
            items: {
                include: {
                    product: {
                        include: { 
                            // ✅ INCLUDE STORE DAN SELLER
                            store: { 
                                include: { seller: true } 
                            } 
                        } 
                    }
                }
            }
        }
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Keranjang kosong.');
    }
    if (!shippingAddress.address || !shippingAddress.recipientName) {
      throw new BadRequestException('Alamat pengiriman lengkap wajib diisi.');
    }

    // Filter hanya item yang dipilih
    const itemsToCheckout = selectedItemIds && selectedItemIds.length > 0
      ? cart.items.filter(item => selectedItemIds.includes(item.id))
      : cart.items;

    if (itemsToCheckout.length === 0) {
      throw new BadRequestException('Tidak ada item yang dipilih untuk checkout.');
    }

    const customer = await this.prisma.user.findUnique({ where: { id: userId } });
    
    // Helper function to check if province is in Java
    const isJavaProvince = (provinceName: string): boolean => {
      if (!provinceName) return false;
      
      const province = provinceName.toLowerCase().trim();
      
      // Daftar provinsi di Pulau Jawa
      const javaProvinces = [
        'dki jakarta',
        'jakarta',
        'jawa barat',
        'jabar',
        'west java',
        'jawa tengah',
        'jateng',
        'central java',
        'jawa timur',
        'jatim',
        'east java',
        'banten',
        'daerah istimewa yogyakarta',
        'di yogyakarta',
        'yogyakarta',
        'jogja',
        'diy'
      ];
      
      return javaProvinces.some(p => province.includes(p) || p.includes(province));
    };
    
    // Calculate shipping cost based on province
    const calculateShippingCost = (courier: string | null, province: string | null): number => {
      if (!courier || !province) return 0;
      const isJava = isJavaProvince(province);
      return isJava ? 8000 : 10000; // Rp 8.000 untuk Jawa, Rp 10.000 untuk luar Jawa
    };
    
    // Variabel untuk menampung item yang stoknya menipis
    const lowStockItems: { email: string | null, name: string, stock: number }[] = [];

    // --- TRANSAKSI DB ---
    const orderResult = await this.prisma.$transaction(async (tx) => {
      let totalAmount = 0;
      
      for (const item of itemsToCheckout) {
        if (item.product.stock < item.quantity) {
          throw new BadRequestException(`Stok ${item.product.name} habis.`);
        }
        
        // Hitung ongkir berdasarkan provinsi
        const shippingCost = calculateShippingCost(item.courier, shippingAddress.province);
        
        totalAmount += (Number(item.product.price) * item.quantity) + shippingCost;
      }

      const order = await tx.order.create({
        data: { 
          userId, 
          status: 'PENDING', 
          total: totalAmount, 
          recipientName: shippingAddress.recipientName,
          recipientPhone: shippingAddress.recipientPhone,
          address: shippingAddress.address,
          city: shippingAddress.city,
          province: shippingAddress.province,
          postalCode: shippingAddress.postalCode,
        },
      });

      const orderItemsData = itemsToCheckout.map((item) => {
        // Hitung ongkir berdasarkan provinsi
        const shippingCost = calculateShippingCost(item.courier, shippingAddress.province);
        
        return {
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price,
          note: item.note,
          courier: item.courier || null,
          shippingCost: shippingCost,
        };
      });

      await tx.orderItem.createMany({ data: orderItemsData });

      for (const item of itemsToCheckout) {
        const updatedProduct = await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });

        if (updatedProduct.stock < 5) {
            // ✅ FIX NULL CHECK dengan optional chaining (?.)
            lowStockItems.push({
                email: item.product.store?.seller.email ?? null, 
                name: updatedProduct.name,
                stock: updatedProduct.stock
            });
        }
      }

      // Hapus hanya item yang di-checkout
      await tx.cartItem.deleteMany({ 
        where: { 
          id: { in: itemsToCheckout.map(item => item.id) } 
        } 
      });
      return order;
    });

    // --- KIRIM EMAIL ---
    if (customer) {
        // Kirim email konfirmasi terpisah untuk setiap produk
        itemsToCheckout.forEach(item => {
            // Hitung ongkir berdasarkan provinsi
            const shippingCost = calculateShippingCost(item.courier, shippingAddress.province);
            
            this.mailService.sendOrderConfirmation(
                customer.email,
                orderResult.id,
                item.product.id,
                item.product.name,
                item.quantity,
                item.product.store?.name || 'Toko',
                Number(item.product.price),
                item.courier || undefined,
                shippingCost > 0 ? shippingCost : undefined
            ).catch(console.error);
        });
    }

    // ✅ Kirim email ke setiap seller dengan detail produk mereka
    const sellerProducts = new Map<string, Array<{ name: string, quantity: number, storeName: string }>>();
    
    itemsToCheckout.forEach(item => {
        const sellerEmail = item.product.store?.seller.email;
        const storeName = item.product.store?.name;
        if (sellerEmail && storeName) {
            if (!sellerProducts.has(sellerEmail)) {
                sellerProducts.set(sellerEmail, []);
            }
            sellerProducts.get(sellerEmail)!.push({
                name: item.product.name,
                quantity: item.quantity,
                storeName: storeName
            });
        }
    });
    
    sellerProducts.forEach((products, sellerEmail) => {
        this.mailService.sendNewOrderAlert(sellerEmail, orderResult.id, products).catch(console.error);
    });

    lowStockItems.forEach(alert => {
        if (alert.email) {
            this.mailService.sendLowStockAlert(alert.email, alert.name, alert.stock).catch(console.error);
        }
    });

    return orderResult;
  }

  // 2. GET HISTORY
  async getOrderHistory(userId: number) {
      return this.prisma.order.findMany({
          where: { userId },
          include: { items: { include: { product: { include: { store: true } } } } },
          orderBy: { createdAt: 'desc' }
      });
  }

  // 3. GET ALL (untuk seller: hanya order yang mengandung produk dari toko mereka)
  async getAllOrders(sellerId?: number) {
    if (sellerId) {
      // Seller: cari store milik seller
      const store = await this.prisma.store.findUnique({
        where: { sellerId }
      });

      if (!store) {
        return []; // Seller belum punya toko
      }

      // Ambil order yang mengandung produk dari toko seller
      const orders = await this.prisma.order.findMany({
        where: {
          items: {
            some: {
              product: {
                storeId: store.id
              }
            }
          }
        },
        include: { 
          user: true, 
          items: { 
            where: {
              product: {
                storeId: store.id // Filter items: hanya tampilkan produk dari toko seller
              }
            },
            include: { 
              product: { 
                include: { store: true } 
              } 
            } 
          } 
        },
        orderBy: { createdAt: 'desc' }
      });

      // Hitung total untuk produk dari toko seller saja
      return orders.map(order => {
        const sellerTotal = order.items.reduce((sum, item) => {
          return sum + (Number(item.price) * item.quantity);
        }, 0);

        return {
          ...order,
          sellerTotal // Total khusus untuk produk dari toko seller
        };
      });
    }

    // Admin: tampilkan semua order
    return this.prisma.order.findMany({
      include: { user: true, items: { include: { product: { include: { store: true } } } } },
      orderBy: { createdAt: 'desc' }
    });
  }

  // 4. UPDATE STATUS
  async updateStatus(orderId: number, status: OrderStatus) {
    const updatedOrder = await this.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: { 
        user: true,
        items: {
          include: {
            product: {
              include: {
                store: true
              }
            }
          }
        }
      } 
    });

    if (updatedOrder.user) {
        // Kirim email terpisah untuk setiap produk
        updatedOrder.items.forEach(item => {
          this.mailService.sendStatusUpdate(
            updatedOrder.user.email, 
            orderId, 
            status,
            item.product.id,
            item.product.name,
            item.quantity,
            item.product.store?.name || 'Toko'
          ).catch(console.error);
        });
    }

    return updatedOrder;
  }
}