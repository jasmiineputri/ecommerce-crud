import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaService } from '../prisma/prisma.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    //modul dasar untuk menangani mekanisme autentikas
    PassportModule,
    //kofigurasi JWT untuk mengatur token
    JwtModule.register({
      //mengambil kunci rahasia dari environtment variable
      secret: process.env.JWT_SECRET || 'rahasia_super_aman_jangan_disebar', // Ambil dari .env
      //mengatur masa berlaku token (1 hari)
      signOptions: { expiresIn: '1d' }, 
    }),
  ],
  //mendaftarkan endpoint yang ditangani oleh AuthController
  controllers: [AuthController],
  //providers : mendaftarkan semua logic service dan strategi agar biss digunakan
  //JWTStrategy wajib afar 'guard' bisa memvalidasi token mati
  providers: [AuthService, PrismaService, JwtStrategy],
  //exports : mengizinkan modul lain untuk menggunakan AuthService
  //jika tidak di-export, modul lain tidak bisa memanggil this.authService()
  exports: [AuthService],
})
export class AuthModule {}