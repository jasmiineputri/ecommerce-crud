import { Controller, Post, Get, Param, Body, UseGuards, Request, Logger, Query } from '@nestjs/common';
import { StoresService } from './stores.service';
import { StoreMigrationService } from './store.migration.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { ProductsService } from '../products/products.service';

// Controller untuk mengelola toko (create, list, find)
@Controller('stores')
export class StoresController {
  private readonly logger = new Logger(StoresController.name);

  constructor(
    private readonly storesService: StoresService,
    private readonly storeMigrationService: StoreMigrationService, // Service untuk migrasi data lama
    private readonly productsService: ProductsService,
  ) {}

  // POST /stores/migrate-data - Migrasi produk lama ke toko default
  // ENDPOINT SEMENTARA: Hapus setelah migrasi selesai
  @Post('migrate-data')
  async triggerMigration() {
    this.logger.log('Memicu migrasi produk lama ke toko default...');
    const result = await this.storeMigrationService.migrateOldProductsToDefaultStore();
    return result;
  }
  
  // 2. 🛍️ ENDPOINT UNTUK SELLER (Membuat Toko Baru)
  // Endpoint: POST /api/stores
  @Post()
  @Roles('SELLER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async createStore(@Body() dto: CreateStoreDto, @Request() req) {
    const sellerId = req.user.id; // Asumsi req.user diisi dari token JWT
    return this.storesService.create(sellerId, dto);
  }

  // 3. 🛍️ ENDPOINT SELLER (Melihat Toko Sendiri)
  // Endpoint: GET /api/stores/my - HARUS DI ATAS :id/products dan :slug
  @Get('my')
  @Roles('SELLER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async getMyStore(@Request() req) {
    const sellerId = req.user.id;
    return this.storesService.findBySeller(sellerId);
  }

  // 4. 🌐 ENDPOINT PUBLIK (Melihat Semua Toko) - Untuk Customer
  // Endpoint: GET /api/stores
  @Get()
  async getAllStores() {
    return this.storesService.findAll();
  }

  // 5. 🌐 ENDPOINT PUBLIK (Melihat Produk dari Toko dengan Pagination & Filter)
  // Endpoint: GET /api/stores/:id/products
  @Get(':id/products')
  async getStoreProducts(
    @Param('id') id: string,
    @Query() query: {
      page?: string;
      limit?: string;
      search?: string;
      category?: string;
      minPrice?: string;
      maxPrice?: string;
      inStock?: string;
      sortBy?: string;
    }
  ) {
    const storeId = parseInt(id);
    
    // Get store info
    const store = await this.storesService.findOne(storeId);
    
    // Get paginated products
    const productsResult = await this.productsService.findAll({
      storeId,
      page: query.page ? parseInt(query.page) : undefined,
      limit: query.limit ? parseInt(query.limit) : undefined,
      search: query.search,
      category: query.category,
      minPrice: query.minPrice ? parseFloat(query.minPrice) : undefined,
      maxPrice: query.maxPrice ? parseFloat(query.maxPrice) : undefined,
      inStock: query.inStock === 'true',
      sortBy: query.sortBy as 'newest' | 'price_asc' | 'price_desc' | 'popularity' | undefined,
    });
    
    return {
      ...productsResult,
      store,
    };
  }

  // 6. 🌐 ENDPOINT PUBLIK (Melihat Halaman Toko)
  // Endpoint: GET /api/stores/:slug
  @Get(':slug')
  async getStoreDetail(@Param('slug') slug: string) {
    // Tidak perlu guard karena ini adalah halaman publik
    return this.storesService.findStoreBySlug(slug);
  }
}