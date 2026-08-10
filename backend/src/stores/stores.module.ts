import { Module, forwardRef } from '@nestjs/common';
import { StoresService } from './stores.service';
import { StoresController } from './stores.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { StoreMigrationService } from './store.migration.service';
import { ProductsModule } from '../products/products.module';

// Module untuk fitur toko (create, list, find by seller)
@Module({
  // forwardRef: mengatasi circular dependency dengan ProductsModule
  imports: [PrismaModule, forwardRef(() => ProductsModule)],
  controllers: [StoresController], // Controller untuk handle HTTP requests
  providers: [StoresService, StoreMigrationService], // Service untuk logika bisnis dan migrasi
  exports: [StoresService, StoreMigrationService] // Export agar bisa dipakai module lain
})
export class StoresModule {}