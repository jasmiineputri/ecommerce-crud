import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // WAJIB: Agar modul lain bisa menggunakannya
})
export class PrismaModule {}