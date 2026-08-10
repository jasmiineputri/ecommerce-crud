import { IsEmail, IsNotEmpty } from 'class-validator';

//Mendefinisikan bentuk data yang diharapkan server
export class LoginDto {
  @IsEmail() //memastikan teks yg dimasukkan berformat email
  @IsNotEmpty() //wajib diisi
  email: string;

  @IsNotEmpty() //wajib diisi
  password: string;
}