import { Controller, Get, UseGuards, Delete, Request, HttpStatus, HttpException, Post } from '@nestjs/common'; // Import Delete, Request, HttpException, HttpStatus
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { MailSchedulerService } from '../mail/mail-scheduler.service';

@Controller('dashboard')
export class DashboardController {
  constructor(
    private readonly dashboardService: DashboardService,
    private readonly mailScheduler: MailSchedulerService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getStats() {
    return this.dashboardService.getAdminDashboardStats(); 
  }

  @Get('seller')
  @Roles('SELLER')
  @UseGuards(JwtAuthGuard, RolesGuard)
  getSellerStats(@Request() req) {
    return this.dashboardService.getSellerDashboardStats(req.user.id);
  }

  // --- START: KODE BARU UNTUK HAPUS AKUN ---

  @Delete('account') // Rute yang dihasilkan: DELETE /dashboard/account
  @UseGuards(JwtAuthGuard)
  async deleteSellerAccount(@Request() req) {
    // 1. Dapatkan ID pengguna dari payload JWT (yang disisipkan oleh JwtAuthGuard)
    const sellerId = req.user.id; 
    
    if (!sellerId) {
        throw new HttpException('ID Pengguna tidak ditemukan', HttpStatus.UNAUTHORIZED);
    }
    
    try {
        // 2. Panggil service untuk menjalankan logika penghapusan data
        await this.dashboardService.deleteSellerAccount(sellerId);
        
        // 3. Beri respons sukses (HTTP 200 OK)
        return { message: 'Akun penjual berhasil dihapus' };
    } catch (error) {
        // Tangani jika ada error di service (misalnya, akun tidak ditemukan)
        throw new HttpException('Gagal menghapus akun', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  // --- END: KODE BARU UNTUK HAPUS AKUN ---

  // --- START: WEEKLY SALES REPORT TRIGGER ---
  
  @Post('send-weekly-reports')
  @UseGuards(JwtAuthGuard)
  async sendWeeklyReports(@Request() req) {
    // Only allow admin or for testing purposes
    await this.mailScheduler.sendWeeklySalesSummaryToAllSellers();
    return { message: 'Weekly sales reports sent to all sellers' };
  }

  // --- END: WEEKLY SALES REPORT TRIGGER ---
}