import { PartialType } from '@nestjs/mapped-types';
import { CreateProductDto } from './create-product.dto';

// DTO untuk update produk
// PartialType: semua field dari CreateProductDto menjadi opsional
// Artinya bisa update sebagian field saja (partial update)
export class UpdateProductDto extends PartialType(CreateProductDto) {}