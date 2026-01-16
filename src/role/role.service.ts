import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../Database/prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RoleService {
  constructor(private prisma: PrismaService) {}

  async create(createRoleDto: CreateRoleDto) {
    // Aynı isimde rol var mı kontrol et
    const existingRole = await this.prisma.role.findUnique({
      where: { roleName: createRoleDto.roleName },
    });

    if (existingRole) {
      throw new ConflictException('Bu isimde bir rol zaten mevcut.');
    }

    return this.prisma.role.create({
      data: createRoleDto,
    });
  }

  async findAll() {
    return this.prisma.role.findMany({
      include: {
        userRoles: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        rolePrivileges: true,
      },
    });
  }

  async findOne(id: string) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        userRoles: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        rolePrivileges: true,
      },
    });

    if (!role) {
      throw new NotFoundException(`ID: ${id} ile eşleşen rol bulunamadı.`);
    }

    return role;
  }

  async update(id: string, updateRoleDto: UpdateRoleDto) {
    await this.findOne(id); // Rol var mı kontrol et

    // Rol adı değiştiriliyorsa, aynı isimde başka rol var mı kontrol et
    if (updateRoleDto.roleName) {
      const existingRole = await this.prisma.role.findUnique({
        where: { roleName: updateRoleDto.roleName },
      });

      if (existingRole && existingRole.id !== id) {
        throw new ConflictException('Bu isimde bir rol zaten mevcut.');
      }
    }

    return this.prisma.role.update({
      where: { id },
      data: updateRoleDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Rol var mı kontrol et

    return this.prisma.role.delete({
      where: { id },
    });
  }
}
