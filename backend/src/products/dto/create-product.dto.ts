import { IsNotEmpty, IsNumber, IsString, IsOptional, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

// DTO (Data Transfer Object) untuk validasi data saat membuat produk baru
// Menggunakan class-validator untuk memastikan data valid
export class CreateProductDto {
  @IsString() // Harus berupa string
  @IsNotEmpty() // Wajib diisi
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @Type(() => Number) // Transform string to number otomatis
  @IsNumber() // Harus berupa angka
  @IsNotEmpty()
  price: number;

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  stock: number;

  @IsString()
  @IsNotEmpty()
  category: string;

  @IsString()
  @IsOptional() // Field opsional (boleh kosong)
  sizeChart?: string;
}