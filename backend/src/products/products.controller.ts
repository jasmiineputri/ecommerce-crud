import { Controller, Post, Get, Param, Body, UseGuards, Request, Patch, Delete, UseInterceptors, UploadedFiles, ParseFilePipe, MaxFileSizeValidator, BadRequestException, Query } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { diskStorage } from 'multer';
import { extname } from 'path';

// Controller untuk mengelola produk (CRUD)
@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    // GET /products - Mengambil semua produk dengan filter dan pagination
    // Query params: page, limit, search, category, minPrice, maxPrice, inStock, sortBy
    @Get()
    async findAll(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Query('search') search?: string,
        @Query('category') category?: string,
        @Query('minPrice') minPrice?: string,
        @Query('maxPrice') maxPrice?: string,
        @Query('inStock') inStock?: string,
        @Query('sortBy') sortBy?: string,
    ) {
        return this.productsService.findAll({
            page: page ? parseInt(page) : 1,
            limit: limit ? parseInt(limit) : 20,
            search,
            category,
            minPrice: minPrice ? parseFloat(minPrice) : undefined,
            maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
            inStock: inStock === 'true',
            sortBy: sortBy as 'newest' | 'price_asc' | 'price_desc' | 'popularity' | undefined,
        });
    }

    // GET /products/:id - Mengambil detail produk berdasarkan ID
    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.productsService.findOne(+id);
    }

    // POST /products - Membuat produk baru (hanya untuk SELLER)
    // Upload maksimal 5 file gambar (jpeg, png, webp), maksimal 5MB per file
    // Gambar disimpan di folder ./uploads
    @Post()
    @Roles('SELLER')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @UseInterceptors(FilesInterceptor('files', 5, {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, callback) => {
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
                const ext = extname(file.originalname);
                callback(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
            },
        }),
    }))
    async create(
        @Body() dto: CreateProductDto, 
        @Request() req,
        @UploadedFiles(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 5 }),
                ],
                fileIsRequired: false,
            }),
        ) files: Array<Express.Multer.File>
    ) {
        // Validate file types manually
        if (files && files.length > 0) {
            for (const file of files) {
                if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
                    throw new BadRequestException(`File type not supported. Expected image types (jpeg, png, webp), got ${file.mimetype}`);
                }
            }
        }
        return this.productsService.create(req.user.id, dto, files); 
    }

    // PATCH /products/:id - Update produk (hanya seller pemilik produk)
    @Patch(':id')
    @Roles('SELLER') 
    @UseGuards(JwtAuthGuard, RolesGuard)
    async update(
        @Param('id') id: string, 
        @Body() dto: UpdateProductDto, 
        @Request() req
    ) {
        // Validasi: hanya seller pemilik toko yang bisa update
        return this.productsService.update(+id, req.user.id, dto); 
    }
    
    // DELETE /products/:id - Hapus produk (hanya seller pemilik produk)
    @Delete(':id')
    @Roles('SELLER') 
    @UseGuards(JwtAuthGuard, RolesGuard)
    async remove(
        @Param('id') id: string, 
        @Request() req
    ) {
        // Validasi: hanya seller pemilik toko yang bisa hapus
        return this.productsService.remove(+id, req.user.id);
    }
}