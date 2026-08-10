import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { CartsModule } from './carts/carts.module';
import { OrdersModule } from './orders/orders.module';
import { PrismaModule } from './prisma/prisma.module'; // Import yang benar
import { MailModule } from './mail/mail.module';
import { StoresModule } from './stores/stores.module';

@Module({
  imports: [
    AuthModule,
    ProductsModule,
    DashboardModule,
    CartsModule,
    OrdersModule,
    PrismaModule,
    MailModule, // <-- Ganti PrismaService
    StoresModule,
  ],
  controllers: [],
  providers: [], // Kosongkan, karena PrismaService sekarang diurus PrismaModule
})
export class AppModule {}