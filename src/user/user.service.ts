import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from "../Database/prisma/prisma.service";
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // 1. Tüm Kullanıcıları Listele (Rolleriyle beraber)
  async findAll() {
    return this.prisma.user.findMany({
      include: {
        userRoles: {
          include: {
            role: true,
          },
        },
      },
    });
  }

  // 2. ID'ye göre tek kullanıcı getir
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { userRoles: { include: { role: true } } },
    });

    if (!user) throw new NotFoundException(`Kullanıcı ID: ${id} bulunamadı.`);
    
    // Güvenlik: Şifreyi objeden çıkar (Opsiyonel ama önerilir)
    const { password, ...result } = user;
    return result;
  }

  // 3. Kullanıcı Güncelle
  async update(id: string, data: Prisma.UserUpdateInput) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // 4. Kullanıcı Sil (Soft Delete mantığı varsa isActive = false yapılır)
  async remove(id: string) {
    return this.prisma.user.delete({
      where: { id },
    });
  }
}