import { IsEmail, IsNotEmpty, IsString, MinLength, MaxLength, IsOptional } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Lütfen geçerli bir e-posta adresi giriniz.' })
  @MaxLength(50, { message: 'E-posta 50 karakterden uzun olamaz.' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Şifreniz en az 6 karakter olmalıdır.' })
  @MaxLength(64, { message: 'Şifre çok uzun.' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Ad (firstName) alanı boş bırakılamaz.' })
  @MaxLength(50, { message: 'İsim 50 karakterden uzun olamaz.' })
  firstName: string;

  @IsString()
  @IsNotEmpty({ message: 'Soyad (lastName) alanı boş bırakılamaz.' })
  @MaxLength(50, { message: 'Soyisim 50 karakterden uzun olamaz.' })
  lastName: string;

  @IsOptional() // Bu alan zorunlu değil
  @IsString()
  @MaxLength(20, { message: 'Telefon numarası çok uzun.' })
  phoneNumber?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20, { message: 'Rol adı çok uzun.' })
  roleName?: string; // Varsayılan: 'USER'
}