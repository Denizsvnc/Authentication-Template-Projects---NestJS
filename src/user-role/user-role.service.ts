import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../Database/prisma/prisma.service';

@Injectable()
export class UserRolesService {
  constructor(private prisma: PrismaService) {}

  // 1. Kullanıcıya Rol Ata
  async assignRoleToUser(userId: string, roleName: string) {
    // Önce Rol isminden Rol ID'sini bulalım
    const role = await this.prisma.role.findUnique({
      where: { roleName: roleName },
    });

    if (!role) throw new BadRequestException('Belirtilen rol bulunamadı.');

    // Daha önce atanmış mı kontrol et
    const existingAssignment = await this.prisma.userRole.findFirst({
      where: { userId, roleId: role.id },
    });

    if (existingAssignment) {
      throw new BadRequestException('Kullanıcı zaten bu role sahip.');
    }

    // Atamayı yap
    return this.prisma.userRole.create({
      data: {
        userId,
        roleId: role.id,
      },
    });
  }

  // 2. Kullanıcıdan Rolü Geri Al
  async removeRoleFromUser(userId: string, roleName: string) {
    const role = await this.prisma.role.findUnique({ where: { roleName } });
    if (!role) throw new BadRequestException('Rol bulunamadı.');

    // Kaydı bul ve sil (deleteMany kullanıyoruz çünkü composite key yerine id kullandık)
    return this.prisma.userRole.deleteMany({
      where: {
        userId: userId,
        roleId: role.id,
      },
    });
  }
}