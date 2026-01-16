import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateAuditLogDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  level: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  location: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  procType: string;

  @IsString()
  @IsNotEmpty()
  log: string;
}
