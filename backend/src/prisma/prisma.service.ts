import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

// Service untuk koneksi ke database menggunakan Prisma ORM
// OnModuleInit: lifecycle hook yang dijalankan saat module diinisialisasi
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit { 
  // Membuka koneksi database saat aplikasi dimulai
  async onModuleInit() {
    await this.$connect();
  }
}