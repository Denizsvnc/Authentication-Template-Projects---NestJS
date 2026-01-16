import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from './Database/_config/database.config';
import { PrismaModule } from './Database/prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { UserRoleModule } from './user-role/user-role.module';
import { RoleModule } from './role/role.module';
import { PrivilegeModule } from './privilege/privilege.module';
import { AuditLogModule } from './audit-log/audit-log.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
    }),
    PrismaModule,
    AuthModule,
    UserModule,
    UserRoleModule,
    RoleModule,
    PrivilegeModule,
    AuditLogModule,
  ],
})
export class AppModule {}
