import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { PrismaModule } from '../prisma/prisma.module';

// Module untuk fitur pesanan (checkout, history, update status)
@Module({
  imports: [PrismaModule], // Import PrismaModule untuk akses database
  controllers: [OrdersController], // Controller untuk handle HTTP requests
  providers: [OrdersService], // Service untuk logika bisnis pesanan
})
export class OrdersModule {}