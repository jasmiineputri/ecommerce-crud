import { IsEmail, IsNotEmpty, MinLength, IsEnum, IsOptional, IsString, ValidateIf } from 'class-validator';
import { Role } from '@prisma/client'; // Pastikan import Role dari Prisma

export class RegisterDto {
  //memastikan input berformat email yang valid
  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty() //wajib diisi
  email: string;

  @IsNotEmpty() //wajib diisi
  //password minimal 6 karakter
  @MinLength(6, { message: 'Password minimal 6 karakter' })
  password: string;

  //memastikan dasftar yang diinput sesuai dengan role
  @IsEnum(Role, { message: 'Role harus CUSTOMER atau SELLER' })
  role: Role;

  //validasi Kondisional: hanya akan divalidasi jika role adalah 'SELLER'
  @ValidateIf((o) => o.role === 'SELLER')
  //jika seller terpenuhi, maka field ini wajib diisi
  @IsNotEmpty({ message: 'Nama toko wajib diisi untuk seller' })
  //memastikan input bertipe string
  @IsString()
  storeName?: string;
}