import { Injectable, UnauthorizedException, ConflictException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  //prisma untuk akses database, JWTService untuk membuat token
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // register
  async register(data: any) {
    //mengecek apakah email sudah dipakai orang lain tau belum
    const existingUser = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existingUser) throw new ConflictException('Email sudah terdaftar');

    //validasi seller harus punya nama toko
    if (data.role === 'SELLER' && !data.storeName) {
      throw new ConflictException('Nama toko wajib diisi untuk seller');
    }

    //mengecek apakah nama toko sudah ad atau belum
    if (data.role === 'SELLER') {
      const existingStore = await this.prisma.store.findUnique({ where: { name: data.storeName } });
      if (existingStore) throw new ConflictException('Nama toko sudah digunakan, pilih nama lain');
    }

    //mengacak password dengan kode unik] (hashing) agar tidak bisa dibaca hacker
    const hashedPassword = await bcrypt.hash(data.password, 10);

    //transaksi database
    // pembuatan user dan toko dalam 1 paket
    const newUser = await this.prisma.$transaction(async (prisma) => {
      //buat user baru
      const user = await prisma.user.create({
        data: {
          email: data.email,
          password: hashedPassword,
          role: data.role || 'CUSTOMER',
        },
      });

      // jika seller, buat toko sekalian
      if (user.role === 'SELLER') {
        const storeSlug = data.storeName.toLowerCase().replace(/\s+/g, '-') + '-' + user.id;
        
        await prisma.store.create({
          data: {
            name: data.storeName,
            slug: storeSlug,
            sellerId: user.id, //sambungkan toko ke user tadi
          },
        });
      }

      return user;
    });

    //langsung buatkan token agar user otomatis login setelah daftar
    const tokens = await this.getTokens(newUser.id, newUser.email, newUser.role);
    await this.updateRefreshToken(newUser.id, tokens.refresh_token);
    
    return tokens;
  }

  //login (masuk aplikasi)
  async login(data: any) {
    console.log('🔍 Login attempt for:', data.email);
    //cari user berdasarkan email
    const user = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (!user) {
      console.log('❌ User not found:', data.email);
      throw new UnauthorizedException('Email atau password salah');
    }

    console.log('✅ User found:', user.email, 'Role:', user.role);
    //membandingkan password inputan user dengan password acak di database
    const isMatch = await bcrypt.compare(data.password, user.password);
    
    if (!isMatch) {
      console.log('❌ Password mismatch for:', data.email);
      throw new UnauthorizedException('Email atau password salah');
    }

    console.log('✅ Password correct, generating tokens...');
    //jika cocok, buatkan token
    const tokens = await this.getTokens(user.id, user.email, user.role);
    //simpan refresh token ke database untuk keamanan
    await this.updateRefreshToken(user.id, tokens.refresh_token);

    console.log('✅ Login successful for:', data.email);
    return tokens;
  }

  // 3. LOGOUT
  async logout(userId: number) {
    //hapus refresh token dari database agar token tidak bisa dipakai lagi
    return this.prisma.user.update({
      where: { id: userId },
      data: { hashedRefreshToken: null },
    });
  }

  // 4. REFRESH TOKEN
  async refreshTokens(userId: number, rt: string) {
    //cari user, cek refresh token
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user || !user.hashedRefreshToken) throw new ForbiddenException('Akses ditolak');

    //mencocokkkan token yang dikirim user dengan yang di database
    const rtMatches = await bcrypt.compare(rt, user.hashedRefreshToken);
    if (!rtMatches) throw new ForbiddenException('Akses ditolak');

    //jika valid, buat token baru
    const tokens = await this.getTokens(user.id, user.email, user.role);
    await this.updateRefreshToken(user.id, tokens.refresh_token);

    return tokens;
  }
  
  //delete user (hapus permanen)
  async deleteUser(userId: number) {
    //memberishkan data terkait user sebelum menghapus usernya 
    await this.prisma.cartItem.deleteMany({ where: { cart: { userId } } }); //hapus isi keranjang
    await this.prisma.cart.deleteMany({ where: { userId } }); // hapus keranjang
    //hapus order dan item ordernya
    const userOrders = await this.prisma.order.findMany({ where: { userId } });
    for (const order of userOrders) {
        await this.prisma.orderItem.deleteMany({ where: { orderId: order.id } });
    }
    await this.prisma.order.deleteMany({ where: { userId } });
    //hapus toko jika dia seller
    await this.prisma.store.deleteMany({ where: { sellerId: userId } });
    //hapus usernya
    return this.prisma.user.delete({ where: { id: userId } });
  }

  //get user profile (lihat data diri)
  async getProfile(userId: number) {
    //ambil data user, pilih data yang aman
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, phone: true, role: true },
    });
    if (!user) throw new UnauthorizedException('User tidak ditemukan');
    return user;
  }

  //update user profile (ubah data diri)
  async updateProfile(userId: number, data: { name?: string; phone?: string }) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        //update nama, jika user mengirim nama baru
        ...(data.name !== undefined && { name: data.name }),
        //update no hp
        ...(data.phone !== undefined && { phone: data.phone }),
      },
      select: { id: true, email: true, name: true, phone: true, role: true },
    });
    return user;
  }

  //mengupdate refresh token di database
  async updateRefreshToken(userId: number, rt: string) {
    const hash = await bcrypt.hash(rt, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { hashedRefreshToken: hash },
    });
  }

  //membuat access token dan refresh token
  async getTokens(userId: number, email: string, role: string) {
    const payload = { sub: userId, email, role };

    //akses token, berlaku selama 1 jam
    const at = await this.jwtService.signAsync(payload, {
      expiresIn: '1h', // <--- DIGANTI KE 1 JAM
      secret: process.env.JWT_SECRET || 'rahasia_super_aman_jangan_disebar',
    });

    //refresh token, berlaku selama 7 hari
    const rt = await this.jwtService.signAsync(payload, {
      expiresIn: '7d',
      secret: process.env.JWT_SECRET || 'rahasia_super_aman_jangan_disebar',
    });

    return {
      access_token: at,
      refresh_token: rt,
      user: { id: userId, email, role }
    };
  }
}