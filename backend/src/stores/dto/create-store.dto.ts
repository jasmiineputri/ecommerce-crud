import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

// DTO untuk validasi data saat membuat toko baru
export class CreateStoreDto {
  @IsString() // Harus berupa string
  @IsNotEmpty() // Wajib diisi
  name: string;

  @IsString()
  @IsOptional() // Field opsional (boleh kosong)
  description?: string;

  @IsString()
  @IsOptional() // Field opsional (boleh kosong)
  logoUrl?: string;
}