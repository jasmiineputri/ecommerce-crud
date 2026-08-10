import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStoreDto } from './dto/create-store.dto';
import slugify from 'slugify';

// Service untuk logika bisnis toko
@Injectable()
export class StoresService {
  constructor(private prisma: PrismaService) {}

  // Fungsi 1: Membuat toko baru untuk seller
  // Validasi: seller hanya boleh punya 1 toko
  // Generate slug otomatis dari nama toko
  async create(sellerId: number, dto: CreateStoreDto) {
    const existingStore = await this.prisma.store.findUnique({ where: { sellerId } });
    if (existingStore) {
      throw new BadRequestException('Seller sudah memiliki toko.');
    }
    const storeSlug = slugify(dto.name, { lower: true, strict: true });
    
    return this.prisma.store.create({
      data: {
        name: dto.name,
        slug: storeSlug,
        description: dto.description,
        logoUrl: dto.logoUrl,
        sellerId: sellerId,
      },
    });
  }

  async findAll() {
    return this.prisma.store.findMany({
      include: {
        seller: { select: { id: true, name: true, email: true } },
        _count: { select: { products: true } }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findBySeller(sellerId: number) {
    const store = await this.prisma.store.findUnique({
      where: { sellerId },
      include: {
        seller: { select: { id: true, name: true, email: true } },
        _count: { select: { products: true } }
      }
    });
    
    if (!store) {
      throw new NotFoundException('Anda belum memiliki toko.');
    }
    
    return store;
  }

  async findOne(storeId: number) {
    const store = await this.prisma.store.findUnique({
      where: { id: storeId },
      include: {
        seller: { select: { id: true, name: true, email: true } }
      }
    });

    if (!store) {
      throw new NotFoundException('Toko tidak ditemukan.');
    }

    return store;
  }

  async findStoreProducts(storeId: number) {
    const store = await this.prisma.store.findUnique({
      where: { id: storeId },
      include: {
        products: {
          orderBy: { createdAt: 'desc' }
        },
        seller: { select: { id: true, name: true, email: true } }
      }
    });

    if (!store) throw new NotFoundException(`Toko tidak ditemukan.`);
    return store;
  }

  async findStoreBySlug(slug: string) {
    const store = await this.prisma.store.findUnique({
      where: { slug },
      include: { products: true, seller: { select: { id: true, name: true, phone: true } } },
    });

    if (!store) throw new NotFoundException(`Toko tidak ditemukan.`);
    return store;
  }
  
  // ⚠️ PERBAIKAN PENTING DI SINI
  async findStoreIdBySeller(sellerId: number) {
      const store = await this.prisma.store.findUnique({
          where: { sellerId },
          select: { id: true } // Mengembalikan object { id: 1 }
      });
      if (!store) {
          throw new BadRequestException('Seller belum memiliki Toko.');
      }
      return store; // Mengembalikan object, BUKAN angka langsung
  }
}