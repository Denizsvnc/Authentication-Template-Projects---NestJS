import { Module } from '@nestjs/common';
import { UserRolesController } from './user-role.controller';
import { UserRolesService } from './user-role.service';
import { PrismaModule } from '../Database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [UserRolesController],
  providers: [UserRolesService],
})
export class UserRoleModule {}
