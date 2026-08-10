import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

// Service untuk logika bisnis keranjang belanja
@Injectable()
export class CartsService {
  // Dependency injection: akses database melalui Prisma
  constructor(private prisma: PrismaService) {}

  // Fungsi 1: Mengambil keranjang user atau membuat baru jika belum ada
  // Include: items (isi keranjang), product (detail produk), store (info toko)
  async getOrCreateCart(userId: number) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: { include: { product: { include: { store: true } } } } },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
        include: { items: { include: { product: { include: { store: true } } } } },
      });
    }
    return cart;
  }

  // Fungsi 2: Menambahkan produk ke keranjang
  // Validasi: cek stok produk tersedia
  // Jika produk sudah ada di keranjang, tambahkan quantity-nya
  // Jika belum ada, buat cart item baru
  async addToCart(userId: number, productId: number, quantity: number, note?: string, courier?: string) {
    const cart = await this.getOrCreateCart(userId);
    const product = await this.prisma.product.findUnique({ where: { id: productId } });

    if (!product || product.stock < quantity) {
      throw new NotFoundException('Produk tidak valid atau stok tidak cukup.');
    }

    const existingItem = await this.prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });

    if (existingItem) {
      return this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { 
          quantity: existingItem.quantity + quantity,
          note: note || existingItem.note, // Update note jika ada
          courier: courier || existingItem.courier, // Update courier jika ada
        },
      });
    } else {
      return this.prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
          note: note || null,
          courier: courier || null,
        },
      });
    }
  }

  // Fungsi 3: Menghapus item dari keranjang
  // Validasi: pastikan item memang milik user ini
  async removeItem(userId: number, itemId: number) {
    const cart = await this.getOrCreateCart(userId);
    const item = await this.prisma.cartItem.findFirst({
        where: { id: itemId, cartId: cart.id }
    });

    if (!item) {
        throw new NotFoundException('Item keranjang tidak ditemukan.');
    }

    return this.prisma.cartItem.delete({ where: { id: itemId } });
  }

  // Fungsi 4: Update quantity, note, atau courier dari item keranjang
  // Jika quantity dikurangi sampai 0 atau kurang, item akan dihapus otomatis
  // Update hanya field yang dikirimkan (partial update)
  async updateItem(userId: number, itemId: number, quantity?: number, note?: string, courier?: string) {
    const cart = await this.getOrCreateCart(userId);
    const item = await this.prisma.cartItem.findFirst({
        where: { id: itemId, cartId: cart.id }
    });

    if (!item) throw new NotFoundException('Item tidak ditemukan');

    // Jika qty dikurangi sampai 0, hapus itemnya
    if (quantity !== undefined && quantity <= 0) {
        return this.prisma.cartItem.delete({ where: { id: itemId } });
    }

    // Update quantity dan/atau note dan/atau courier
    const updateData: any = {};
    if (quantity !== undefined) updateData.quantity = quantity;
    if (note !== undefined) updateData.note = note;
    if (courier !== undefined) updateData.courier = courier;

    return this.prisma.cartItem.update({
        where: { id: itemId },
        data: updateData
    });
  }
}