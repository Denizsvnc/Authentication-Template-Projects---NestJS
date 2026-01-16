import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../Database/prisma/prisma.service';
import { CreatePrivilegeDto } from './dto/create-privilege.dto';
import { UpdatePrivilegeDto } from './dto/update-privilege.dto';

@Injectable()
export class PrivilegeService {
  constructor(private prisma: PrismaService) {}

  async create(createPrivilegeDto: CreatePrivilegeDto) {
    // Rol var mı kontrol et
    const role = await this.prisma.role.findUnique({
      where: { id: createPrivilegeDto.roleId },
    });

    if (!role) {
      throw new BadRequestException('Belirtilen rol bulunamadı.');
    }

    // Aynı rol için aynı izin var mı kontrol et
    const existingPrivilege = await this.prisma.rolePrivilege.findFirst({
      where: {
        roleId: createPrivilegeDto.roleId,
        permission: createPrivilegeDto.permission,
      },
    });

    if (existingPrivilege) {
      throw new BadRequestException('Bu rol için aynı izin zaten mevcut.');
    }

    return this.prisma.rolePrivilege.create({
      data: createPrivilegeDto,
    });
  }

  async findAll() {
    return this.prisma.rolePrivilege.findMany({
      include: {
        role: {
          select: {
            id: true,
            roleName: true,
          },
        },
      },
    });
  }

  async findByRole(roleId: string) {
    return this.prisma.rolePrivilege.findMany({
      where: { roleId },
      include: {
        role: {
          select: {
            id: true,
            roleName: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const privilege = await this.prisma.rolePrivilege.findUnique({
      where: { id },
      include: {
        role: {
          select: {
            id: true,
            roleName: true,
          },
        },
      },
    });

    if (!privilege) {
      throw new NotFoundException(`ID: ${id} ile eşleşen izin bulunamadı.`);
    }

    return privilege;
  }

  async update(id: string, updatePrivilegeDto: UpdatePrivilegeDto) {
    await this.findOne(id); // İzin var mı kontrol et

    return this.prisma.rolePrivilege.update({
      where: { id },
      data: updatePrivilegeDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // İzin var mı kontrol et

    return this.prisma.rolePrivilege.delete({
      where: { id },
    });
  }
}
