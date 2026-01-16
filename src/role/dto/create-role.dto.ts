import { IsString, IsNotEmpty, MaxLength, IsBoolean, IsOptional } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty({ message: 'Rol adı boş bırakılamaz.' })
  @MaxLength(20, { message: 'Rol adı 20 karakterden uzun olamaz.' })
  roleName: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsString()
  @IsNotEmpty({ message: 'Oluşturan kişi bilgisi gereklidir.' })
  createdBy: string;
}
