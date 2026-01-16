import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreatePrivilegeDto {
  @IsString()
  @IsNotEmpty({ message: 'Rol ID boş bırakılamaz.' })
  roleId: string;

  @IsString()
  @IsNotEmpty({ message: 'İzin (permission) boş bırakılamaz.' })
  @MaxLength(100, { message: 'İzin adı 100 karakterden uzun olamaz.' })
  permission: string;

  @IsString()
  @IsNotEmpty({ message: 'Oluşturan kişi bilgisi gereklidir.' })
  createdBy: string;
}
