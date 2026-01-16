import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { AuditLogService } from './audit-log.service';
import { CreateAuditLogDto } from './dto/create-audit-log.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('audit-logs')
export class AuditLogController {
  constructor(private readonly auditLogService: AuditLogService) {}

  @Post()
  create(@Body() createAuditLogDto: CreateAuditLogDto) {
    return this.auditLogService.create(createAuditLogDto);
  }

  @Get()
  findAll(
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ) {
    return this.auditLogService.findAll(limit, offset);
  }

  @Get('by-email')
  findByEmail(
    @Query('email') email: string,
    @Query('limit') limit?: number,
  ) {
    return this.auditLogService.findByEmail(email, limit);
  }

  @Get('by-level')
  findByLevel(
    @Query('level') level: string,
    @Query('limit') limit?: number,
  ) {
    return this.auditLogService.findByLevel(level, limit);
  }

  @Get('by-proc-type')
  findByProcType(
    @Query('procType') procType: string,
    @Query('limit') limit?: number,
  ) {
    return this.auditLogService.findByProcType(procType, limit);
  }
}
