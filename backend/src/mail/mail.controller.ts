import { Controller, Get, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

// Controller untuk mengelola notifikasi email
// Semua endpoint memerlukan login (JwtAuthGuard)
@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class MailController {
  constructor(private prisma: PrismaService) {}

  // GET /notifications - Mengambil semua notifikasi email user
  // Diurutkan dari yang terbaru (descending createdAt)
  @Get()
  async getNotifications(@Request() req) {
    return this.prisma.emailNotification.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  // PATCH /notifications/:id/read - Tandai notifikasi sebagai sudah dibaca
  // Security: hanya bisa update notifikasi milik sendiri
  @Patch(':id/read')
  async markAsRead(@Param('id') id: string, @Request() req) {
    return this.prisma.emailNotification.update({
      where: { 
        id: parseInt(id),
        userId: req.user.id
      },
      data: { read: true },
    });
  }

  // GET /notifications/unread/count - Hitung jumlah notifikasi yang belum dibaca
  // Digunakan untuk badge notification di UI
  @Get('unread/count')
  async getUnreadCount(@Request() req) {
    const count = await this.prisma.emailNotification.count({
      where: { 
        userId: req.user.id,
        read: false 
      },
    });
    return { count };
  }

  // PATCH /notifications/read-all - Tandai semua notifikasi sebagai sudah dibaca
  // Menggunakan updateMany untuk update banyak record sekaligus
  @Patch('read-all')
  async markAllAsRead(@Request() req) {
    const result = await this.prisma.emailNotification.updateMany({
      where: { 
        userId: req.user.id,
        read: false
      },
      data: { read: true },
    });
    return { updated: result.count };
  }
}
