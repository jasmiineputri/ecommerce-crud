import { Controller, Post, Body, UsePipes, ValidationPipe, Delete, UseGuards, Request, HttpCode, HttpStatus, Get, Patch } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard'; 

//menentukan base route
@Controller('auth')
export class AuthController {
  //dependency injection: menghubungkan AuthController dengan AuthService agar logika bisnis bisa dipanggil
  constructor(private authService: AuthService) {}

  //register
  @Post('register')
  //whitelist: true berfungsi membuang data 'sampah' yang tidak didefinisikan di DTO
  @UsePipes(new ValidationPipe({ whitelist: true })) 
  async register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  //login
  @Post('login')
  @HttpCode(HttpStatus.OK)
  //mengubah status code respon sukses menjadi 200 (Default POST adalah 201 Created)
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  //logout
  //guard: memastikan hanya user yang login (punya token valid) yang bisa akses
  @UseGuards(JwtAuthGuard)
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Request() req) {
    //// req.user.id didapat dari hasil validasi token di JwtAuthGuard
    return this.authService.logout(req.user.id);
  }

  // refresh token
  @UseGuards(JwtAuthGuard) 
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refreshTokens(@Request() req) {
    // mengambil raw token dari header Authorization untuk validasi ulang refresh token di service
    const authHeader = req.headers.authorization;
    const refreshToken = authHeader.replace('Bearer ', '');
    return this.authService.refreshTokens(req.user.id, refreshToken);
  }

  //delete account
  @UseGuards(JwtAuthGuard)
  @Delete('me')
  async deleteAccount(@Request() req) {
    return this.authService.deleteUser(req.user.id);
  }

  //get profile
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getProfile(@Request() req) {
    // Mengambil data user sendiri berdasarkan ID di token
    return this.authService.getProfile(req.user.id);
  }

  //update profile
  @UseGuards(JwtAuthGuard)
  @Patch('me')
  @HttpCode(HttpStatus.OK)
  async updateProfile(@Request() req, @Body() body: { name?: string; phone?: string }) {
    return this.authService.updateProfile(req.user.id, body);
  }
}