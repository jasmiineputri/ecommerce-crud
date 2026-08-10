import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto'; 
import { UpdateProductDto } from './dto/update-product.dto'; 
import { StoresService } from '../stores/stores.service'; 

// Service untuk logika bisnis pengelolaan produk
@Injectable()
export class ProductsService {
    constructor(
        private prisma: PrismaService,
        private storesService: StoresService 
    ) {}

    // Fungsi 1: Membuat produk baru
    // - Generate SKU otomatis
    // - Upload gambar (opsional, maksimal 5 file)
    // - Simpan path gambar ke database
    async create(sellerId: number, dto: CreateProductDto, files?: Array<Express.Multer.File>) {
        // store sekarang adalah object { id: number }, jadi store.id VALID
        const store = await this.storesService.findStoreIdBySeller(sellerId);
        
        // Generate SKU
        const sku = `SKU-${Date.now()}`;
        
        // Get image filenames from uploaded files
        const imagePaths = files && files.length > 0 ? files.map(file => file.filename) : [];
        
        // Konversi empty string ke null untuk sizeChart
        const sizeChartValue = dto.sizeChart && dto.sizeChart.trim() !== '' ? dto.sizeChart : null;
        
        return this.prisma.product.create({
            data: {
                name: dto.name,
                description: dto.description,
                price: dto.price,
                stock: dto.stock,
                category: dto.category,
                sku: sku,
                images: imagePaths,
                sizeChart: sizeChartValue,
                storeId: store.id,
            },
        });
    }

    // Fungsi 2: Mengambil semua produk dengan fitur lengkap:
    // - Search (nama atau deskripsi)
    // - Filter (kategori, range harga, stok tersedia)
    // - Sort (terbaru, harga naik/turun, popularitas)
    // - Pagination (page & limit)
    async findAll(params?: {
        storeId?: number;
        page?: number;
        limit?: number;
        search?: string;
        category?: string;
        minPrice?: number;
        maxPrice?: number;
        inStock?: boolean;
        sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'popularity';
    }) {
        const page = params?.page || 1;
        const limit = params?.limit || 20;
        const skip = (page - 1) * limit;

        // Build where clause
        const where: any = {};

        // Filter by store ID if provided
        if (params?.storeId) {
            where.storeId = params.storeId;
        }

        // Search by name or description
        if (params?.search) {
            where.OR = [
                { name: { contains: params.search, mode: 'insensitive' } },
                { description: { contains: params.search, mode: 'insensitive' } },
            ];
        }

        // Filter by category
        if (params?.category) {
            where.category = params.category;
        }

        // Filter by price range
        if (params?.minPrice !== undefined || params?.maxPrice !== undefined) {
            where.price = {};
            if (params.minPrice !== undefined) {
                where.price.gte = params.minPrice;
            }
            if (params.maxPrice !== undefined) {
                where.price.lte = params.maxPrice;
            }
        }

        // Filter by availability (in stock)
        if (params?.inStock) {
            where.stock = { gt: 0 };
        }

        // Build orderBy clause
        let orderBy: any = { createdAt: 'desc' }; // default: newest

        if (params?.sortBy === 'price_asc') {
            orderBy = { price: 'asc' };
        } else if (params?.sortBy === 'price_desc') {
            orderBy = { price: 'desc' };
        } else if (params?.sortBy === 'popularity') {
            // Sort by total quantity sold (aggregate from orderItems)
            orderBy = { orderItems: { _count: 'desc' } };
        }

        // Get total count for pagination
        const total = await this.prisma.product.count({ where });

        // Get products with pagination
        const products = await this.prisma.product.findMany({
            where,
            include: { 
                store: { 
                    select: { 
                        id: true,
                        name: true,
                        seller: { select: { email: true, id: true } } 
                    } 
                },
                _count: {
                    select: { orderItems: true }
                }
            },
            orderBy,
            skip,
            take: limit,
        });

        return {
            data: products,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    // Fungsi 3: Mengambil detail produk berdasarkan ID
    // Include informasi toko dan seller
    async findOne(id: number) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            // ✅ FIX: include store -> seller
            include: { 
                store: { 
                    select: { seller: { select: { email: true, id: true } } } 
                } 
            },
        });

        if (!product) throw new NotFoundException(`Product not found.`);
        return product;
    }

    // Fungsi 4: Update produk
    // Validasi: hanya seller pemilik toko yang bisa update
    async update(productId: number, sellerId: number, dto: UpdateProductDto) {
        const store = await this.storesService.findStoreIdBySeller(sellerId);
        
        const product = await this.prisma.product.findUnique({ where: { id: productId } });
        // ✅ Validasi storeId
        if (!product || product.storeId !== store.id) {
            throw new NotFoundException(`Product not found or access denied.`);
        }

        return this.prisma.product.update({
            where: { id: productId },
            data: dto,
        });
    }

    // Fungsi 5: Hapus produk
    // Validasi: hanya seller pemilik toko yang bisa hapus
    async remove(productId: number, sellerId: number) {
        const store = await this.storesService.findStoreIdBySeller(sellerId);
        
        const product = await this.prisma.product.findUnique({ where: { id: productId } });
        if (!product || product.storeId !== store.id) {
            throw new NotFoundException(`Product not found or access denied.`);
        }

        return this.prisma.product.delete({ where: { id: productId } });
    }
}