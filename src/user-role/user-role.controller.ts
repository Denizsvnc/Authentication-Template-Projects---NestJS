import { Controller, Post, Body, Delete, UseGuards } from '@nestjs/common';
import { UserRolesService } from './user-role.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AssignRoleDto } from './assign-role.dto';


@UseGuards(JwtAuthGuard)
@Controller('user-roles')
export class UserRolesController {
  constructor(private readonly userRolesService: UserRolesService) {}

  @Post('assign')
  assignRole(@Body() dto: AssignRoleDto) {
    return this.userRolesService.assignRoleToUser(dto.userId, dto.roleName);
  }

  @Post('remove')
  removeRole(@Body() dto: AssignRoleDto) {
    return this.userRolesService.removeRoleFromUser(dto.userId, dto.roleName);
  }
}