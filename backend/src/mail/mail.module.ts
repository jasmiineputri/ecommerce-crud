import { Module, Global } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailService } from './mail.service';
import { MailSchedulerService } from './mail-scheduler.service';
import { MailController } from './mail.controller';
import { PrismaModule } from '../prisma/prisma.module';

// Module untuk fitur email dan notifikasi
// @Global decorator: module ini bisa digunakan di semua module lain tanpa import ulang
@Global()
@Module({
  imports: [
    PrismaModule,
    // Konfigurasi SMTP menggunakan Ethereal Email (untuk testing)
    MailerModule.forRoot({
      transport: {
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
          user: 'ellsworth.shields73@ethereal.email', 
          pass: 'rUJMYKfm5NZJqd7BAf', 
        },
      },
      defaults: {
        from: '"E-Commerce Admin" <admin@ecommerce.com>',
      },
    }),
  ],
  controllers: [MailController], // Controller untuk endpoint notifikasi
  providers: [MailService, MailSchedulerService], // Service untuk kirim email dan scheduler
  exports: [MailService, MailSchedulerService], // Export agar bisa dipakai module lain
})
export class MailModule {}