import { IsString, IsBoolean, IsOptional, MaxLength } from 'class-validator';

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  @MaxLength(20, { message: 'Rol adı 20 karakterden uzun olamaz.' })
  roleName?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
