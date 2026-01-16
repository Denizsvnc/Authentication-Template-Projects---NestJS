import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdatePrivilegeDto {
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'İzin adı 100 karakterden uzun olamaz.' })
  permission?: string;
}
