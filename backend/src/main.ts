// File entry point aplikasi backend NestJS
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ValidationPipe } from '@nestjs/common';

// Fungsi bootstrap: menjalankan aplikasi
async function bootstrap() {
  // Membuat instance aplikasi NestJS dengan support Express
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // Mengaktifkan CORS agar frontend (domain lain) bisa akses API
  app.enableCors(); 
  
  // Mengaktifkan validasi otomatis untuk semua endpoint
  // whitelist: buang data yang tidak terdefinisi di DTO
  // transform: konversi tipe data otomatis (string to number, dll)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  // Menyajikan file statis dari folder uploads (untuk gambar produk)
  // Akses via: http://localhost:3000/uploads/namafile.jpg
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // Menjalankan server di port 3000
  await app.listen(3000);
}
bootstrap();