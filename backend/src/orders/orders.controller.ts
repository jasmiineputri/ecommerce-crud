import { Controller, Post, Get, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { OrderStatus } from '@prisma/client';

// Controller untuk mengelola pesanan (orders)
// Menggunakan JwtAuthGuard dan RolesGuard untuk authorization berdasarkan role
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // POST /orders/checkout - Checkout keranjang menjadi pesanan
  // Semua user (customer) bisa checkout
  // Body: shippingAddress (alamat pengiriman), selectedItemIds (opsional, item yang dipilih)
  @Post('checkout')
  async checkout(@Request() req, @Body() body: { 
    shippingAddress: {
      recipientName: string;
      recipientPhone: string;
      address: string;
      city: string;
      province: string;
      postalCode: string;
    };
    selectedItemIds?: number[];
  }) {
    return this.ordersService.checkout(req.user.id, body.shippingAddress, body.selectedItemIds);
  }

  // GET /orders/history - Lihat history pesanan user sendiri
  // Customer: lihat pesanan yang dibeli
  // Seller: otomatis akan diarahkan ke getAllOrders di endpoint lain
  @Get('history')
  async getHistory(@Request() req) {
    return this.ordersService.getOrderHistory(req.user.id);
  }
  
  // GET /orders - Lihat semua pesanan yang masuk ke toko seller
  // Hanya SELLER yang bisa akses endpoint ini
  @Get()
  @Roles('SELLER')
  async getAllOrders(@Request() req) {
      return this.ordersService.getAllOrders(req.user.id);
  }

  // PATCH /orders/:id/status - Update status pesanan
  // Seller bisa update: PROCESSING, SHIPPED, DELIVERED
  // Customer bisa update: CANCELLED (sebelum diproses seller)
  @Patch(':id/status')
  async updateStatus(@Param('id') id: string, @Body('status') status: OrderStatus) {
    return this.ordersService.updateStatus(+id, status);
  }
}