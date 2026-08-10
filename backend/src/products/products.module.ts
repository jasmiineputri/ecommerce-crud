import { Module, forwardRef } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { StoresModule } from '../stores/stores.module';

// Module untuk fitur produk (CRUD, filter, search, pagination)
@Module({
  // forwardRef: mengatasi circular dependency antara ProductsModule dan StoresModule
  imports: [PrismaModule, forwardRef(() => StoresModule)], 
  controllers: [ProductsController], // Controller untuk handle HTTP requests
  providers: [ProductsService], // Service untuk logika bisnis produk
  exports: [ProductsService], // Export agar bisa dipakai module lain
})
export class ProductsModule {}