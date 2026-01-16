import { Module } from '@nestjs/common';
import { PrivilegeService } from './privilege.service';
import { PrivilegeController } from './privilege.controller';
import { PrismaModule } from '../Database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PrivilegeController],
  providers: [PrivilegeService],
  exports: [PrivilegeService],
})
export class PrivilegeModule {}
