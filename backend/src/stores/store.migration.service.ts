import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

// Service untuk migrasi data produk lama yang belum punya storeId
// Digunakan saat transisi dari sistem tanpa toko ke sistem dengan toko
@Injectable()
export class StoreMigrationService {
    constructor(private prisma: PrismaService) {}

    // Fungsi: Memindahkan produk lama (storeId = null) ke toko default
    // Membuat toko default jika belum ada
    async migrateOldProductsToDefaultStore() {
        const SELLER_ID_VALID = 3; // ID Seller Dani atau Rido (Pilih salah satu)

        // 1. Cek atau Buat Toko Default (milik ID 3)
        let defaultStore = await this.prisma.store.findUnique({
            where: { sellerId: SELLER_ID_VALID },
        });

        if (!defaultStore) {
            defaultStore = await this.prisma.store.create({
                data: {
                    name: 'Toko Lama (Migrasi)',
                    slug: 'toko-lama-migrasi',
                    sellerId: SELLER_ID_VALID,
                }
            });
        }

        // 2. Update produk yang storeId-nya masih NULL
        const updatedProducts = await this.prisma.product.updateMany({
            where: {
                storeId: null, 
            },
            data: {
                storeId: defaultStore.id,
            }
        });

        return {
            message: 'Migrasi berhasil',
            updatedCount: updatedProducts.count,
            defaultStoreId: defaultStore.id
        };
    }
}