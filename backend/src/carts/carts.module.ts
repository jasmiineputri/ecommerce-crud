import { Module } from '@nestjs/common';
import { CartsService } from './carts.service';
import { CartsController } from './carts.controller';
import { PrismaModule } from '../prisma/prisma.module';

// Module untuk fitur keranjang belanja
// Mendaftarkan controller, service, dan import module dependencies
@Module({
  imports: [PrismaModule], // Import PrismaModule untuk akses database
  controllers: [CartsController], // Controller untuk handle HTTP requests
  providers: [CartsService], // Service untuk logika bisnis keranjang
})
export class CartsModule {}