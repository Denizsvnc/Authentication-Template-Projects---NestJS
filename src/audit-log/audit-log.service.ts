import { Injectable } from '@nestjs/common';
import { PrismaService } from '../Database/prisma/prisma.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';

@Injectable()
export class AuditLogService {
  constructor(private prisma: PrismaService) {}

  async create(createAuditLogDto: CreateAuditLogDto) {
    return this.prisma.auditLog.create({
      data: createAuditLogDto,
    });
  }

  async findAll(limit = 100, offset = 0) {
    return this.prisma.auditLog.findMany({
      take: limit,
      skip: offset,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByEmail(email: string, limit = 50) {
    return this.prisma.auditLog.findMany({
      where: { email },
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByLevel(level: string, limit = 50) {
    return this.prisma.auditLog.findMany({
      where: { level },
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findByProcType(procType: string, limit = 50) {
    return this.prisma.auditLog.findMany({
      where: { procType },
      take: limit,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Audit log kayıtlarını genellikle silmeyiz ama gerekirse:
  async deleteOldLogs(daysOld: number) {
    const date = new Date();
    date.setDate(date.getDate() - daysOld);

    return this.prisma.auditLog.deleteMany({
      where: {
        createdAt: {
          lt: date,
        },
      },
    });
  }
}
