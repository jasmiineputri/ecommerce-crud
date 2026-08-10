import { Controller, Get, Post, Body, Param, UseGuards, Request, Delete, Patch } from '@nestjs/common';
import { CartsService } from './carts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

// Controller untuk mengelola keranjang belanja (cart)
// Semua endpoint harus login (JwtAuthGuard)
@UseGuards(JwtAuthGuard)
@Controller('carts')
export class CartsController {
  // Dependency injection: menghubungkan controller dengan service
  constructor(private readonly cartsService: CartsService) {}

  // GET /carts - Mengambil keranjang user yang sedang login
  // Otomatis membuat keranjang baru jika belum ada
  @Get()
  async findOne(@Request() req) {
    return this.cartsService.getOrCreateCart(req.user.id);
  }

  // POST /carts - Menambahkan produk ke keranjang
  // Body: productId (wajib), quantity (wajib), note (opsional), courier (opsional)
  @Post()
  async addToCart(@Request() req, @Body() body: { productId: number; quantity: number; note?: string; courier?: string }) {
    return this.cartsService.addToCart(req.user.id, body.productId, body.quantity, body.note, body.courier);
  }
  
  // DELETE /carts/item/:id - Menghapus item dari keranjang
  // Param: id adalah ID dari cart item (bukan product ID)
  @Delete('item/:id')
  async removeItem(@Request() req, @Param('id') itemId: string) {
      return this.cartsService.removeItem(req.user.id, +itemId);
  }

  // PATCH /carts/item/:id - Update quantity, note, atau courier dari item keranjang
  // Body: quantity (opsional), note (opsional), courier (opsional)
  // Jika quantity <= 0, item akan dihapus otomatis
  @Patch('item/:id')
  async updateItem(
    @Request() req, 
    @Param('id') itemId: string, 
    @Body() body: { quantity?: number; note?: string; courier?: string }
  ) {
      return this.cartsService.updateItem(req.user.id, +itemId, body.quantity, body.note, body.courier);
  }
}