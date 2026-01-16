import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from "../Database/prisma/prisma.service";
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // 1. KAYIT OLMA (Register)
  async register(dto: RegisterDto) {
    // Şifreyi hashle
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Kullanıcıyı oluştur
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName,
        phoneNumber: dto.phoneNumber,
      },
    });

    // Rol ataması (varsayılan: USER)
    // GÜVENLİK: Sadece USER ve MODERATOR rolü verilebilir, ADMIN verilemez!
    let roleName = dto.roleName || 'USER';
    
    // ADMIN rolü atamasını engelle (sadece mevcut admin'ler atayabilir)
    if (roleName === 'ADMIN') {
      roleName = 'USER'; // Otomatik olarak USER'a düşür
    }
    
    const role = await this.prisma.role.findUnique({
      where: { roleName },
    });

    if (role) {
      await this.prisma.userRole.create({
        data: {
          userId: user.id,
          roleId: role.id,
        },
      });
    }

    return { 
      message: 'Kayıt başarılı', 
      userId: user.id,
      role: roleName,
    };
  }

  // 2. GİRİŞ YAPMA (Login)
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    
    if (!user) throw new UnauthorizedException('Kullanıcı bulunamadı');

    // Şifre kontrolü
    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Hatalı şifre');

    // Token üretimi (Payload içine user id ve email koyuyoruz)
    const payload = { sub: user.id, email: user.email };
    
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}