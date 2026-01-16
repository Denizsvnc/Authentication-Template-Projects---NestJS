# 🚀 Admin Panel Template

NestJS, Prisma ve PostgreSQL ile geliştirilmiş production-ready admin panel template projesi.

## 📋 Özellikler

- ✅ **JWT Authentication** - Güvenli kullanıcı kimlik doğrulama
- ✅ **Role-Based Access Control (RBAC)** - Rol tabanlı yetkilendirme
- ✅ **User Management** - Kullanıcı CRUD işlemleri
- ✅ **Role Management** - Rol yönetimi
- ✅ **Privilege Management** - İzin/yetki yönetimi
- ✅ **Audit Logging** - Sistem aktivite kayıtları
- ✅ **Swagger Documentation** - Otomatik API dokümantasyonu
- ✅ **Database Seeding** - Hazır test verileri
- ✅ **CORS Support** - Cross-Origin istekleri desteği
- ✅ **Validation** - DTO tabanlı doğrulama

## 🛠️ Teknolojiler

- **NestJS** - Progressive Node.js framework
- **Prisma** - Modern ORM
- **PostgreSQL** - İlişkisel veritabanı
- **JWT** - Token tabanlı authentication
- **Passport** - Authentication middleware
- **Swagger** - API dokümantasyonu
- **TypeScript** - Type-safe development
- **Class Validator** - DTO validation

## 📦 Kurulum

### 1. Repoyu Klonlayın

```bash
git clone <repo-url>
cd authentication_template
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Environment Variables

`.env.example` dosyasını kopyalayıp `.env` oluşturun ve değerleri düzenleyin:

```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key
CORS_ORIGIN=http://localhost:3000
```

### 4. Veritabanını Hazırlayın

```bash
# Prisma migrations çalıştır
npm run prisma:migrate

# Seed data ekle (admin ve test kullanıcıları)
npm run prisma:seed
```

### 5. Uygulamayı Başlatın

```bash
# Development mode
npm run start:dev

# Production build
npm run build
npm run start:prod
```

## 🔑 Default Kullanıcılar

Seed işlemi sonrası aşağıdaki kullanıcılar oluşturulur:

**Admin Kullanıcı:**
- Email: `admin@admin.com`
- Password: `admin123`
- Role: `ADMIN`

**Test Kullanıcı:**
- Email: `test@test.com`
- Password: `test123`
- Role: `USER`

## 📚 API Dokümantasyonu

Uygulama çalıştığında Swagger dokümantasyonuna erişebilirsiniz:

```
http://localhost:3000/api/docs
```

**Detaylı API Kullanım Kılavuzu için:** [API_KULLANIM_KILAVUZU.md](API_KULLANIM_KILAVUZU.md)

## 🌐 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Yeni kullanıcı kaydı
- `POST /api/v1/auth/login` - Kullanıcı girişi (JWT token döner)

### Users (🔒 JWT gerekli)
- `GET /api/v1/users` - Tüm kullanıcıları listele
- `GET /api/v1/users/:id` - Tek kullanıcı detayı
- `PATCH /api/v1/users/:id` - Kullanıcı güncelle
- `DELETE /api/v1/users/:id` - Kullanıcı sil

### Roles (🔒 JWT gerekli)
- `GET /api/v1/roles` - Tüm rolleri listele
- `GET /api/v1/roles/:id` - Tek rol detayı
- `POST /api/v1/roles` - Yeni rol oluştur
- `PATCH /api/v1/roles/:id` - Rol güncelle
- `DELETE /api/v1/roles/:id` - Rol sil

### User Roles (🔒 JWT gerekli)
- `POST /api/v1/user-roles/assign` - Kullanıcıya rol ata
- `POST /api/v1/user-roles/remove` - Kullanıcıdan rol kaldır

### Privileges (🔒 JWT gerekli)
- `GET /api/v1/privileges` - Tüm yetkileri listele
- `GET /api/v1/privileges/role/:roleId` - Belirli bir role ait yetkiler
- `GET /api/v1/privileges/:id` - Tek yetki detayı
- `POST /api/v1/privileges` - Yeni yetki oluştur
- `PATCH /api/v1/privileges/:id` - Yetki güncelle
- `DELETE /api/v1/privileges/:id` - Yetki sil

### Audit Logs (🔒 JWT gerekli)
- `GET /api/v1/audit-logs` - Tüm logları listele
- `GET /api/v1/audit-logs/by-email?email=xxx` - Email'e göre loglar
- `GET /api/v1/audit-logs/by-level?level=xxx` - Seviyeye göre loglar
- `POST /api/v1/audit-logs` - Yeni log oluştur

## 🔐 Authentication Kullanımı

### 1. Login
```bash
POST /api/v1/auth/login
{
  "email": "admin@admin.com",
  "password": "admin123"
}

# Response:
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 2. Token ile İstek
```bash
GET /api/v1/users
Headers:
  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 📊 Database Schema

### User
- `id` - UUID
- `email` - Unique
- `password` - Hashed
- `firstName`
- `lastName`
- `phoneNumber` (optional)
- `isActive`
- `createdAt`, `updatedAt`

### Role
- `id` - UUID
- `roleName` - Unique (ADMIN, USER, MODERATOR, vb.)
- `isActive`
- `createdBy`
- `createdAt`, `updatedAt`

### UserRole (Many-to-Many)
- `id` - UUID
- `userId` - User FK
- `roleId` - Role FK
- `createdAt`, `updatedAt`

### RolePrivilege
- `id` - UUID
- `roleId` - Role FK
- `permission` - String (users.read, users.write, vb.)
- `createdBy`
- `createdAt`, `updatedAt`

### AuditLog
- `id` - UUID
- `level` - INFO, WARNING, ERROR
- `email` - İşlemi yapan kullanıcı
- `location` - İşlem konumu
- `procType` - İşlem tipi
- `log` - Detaylı log mesajı
- `createdAt`, `updatedAt`

## 🗄️ Prisma Komutları

```bash
# Prisma Client oluştur
npm run prisma:generate

# Migration oluştur ve çalıştır
npm run prisma:migrate

# Production migration
npm run prisma:migrate:prod

# Seed data ekle
npm run prisma:seed

# Prisma Studio (Database GUI)
npm run prisma:studio

# Tümünü birlikte (migrate + seed)
npm run db:setup
```

## 🔧 Development

```bash
# Development mode (watch)
npm run start:dev

# Debug mode
npm run start:debug

# Production build
npm run build

# Run production
npm run start:prod

# Linting
npm run lint

# Format code
npm run format
```

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

## 📁 Proje Yapısı

```
authentication_template/
├── prisma/
│   ├── migrations/       # Database migration dosyaları
│   ├── schema.prisma     # Database schema
│   └── seed.ts          # Seed script
├── src/
│   ├── auth/            # Authentication modülü
│   ├── user/            # User management modülü
│   ├── role/            # Role management modülü
│   ├── user-role/       # User-Role ilişki modülü
│   ├── privilege/       # Privilege management modülü
│   ├── audit-log/       # Audit logging modülü
│   ├── Database/        # Prisma configuration
│   ├── app.module.ts    # Ana module
│   └── main.ts          # Entry point
├── .env                 # Environment variables (oluşturulacak)
├── .env.example         # Environment template
└── package.json         # Dependencies
```

## 🚀 Production Deployment

### 1. Environment Variables Ayarla

Production ortamında mutlaka güvenli değerler kullanın:

```env
NODE_ENV=production
JWT_SECRET=<güçlü-random-secret>
DATABASE_URL=<production-database-url>
CORS_ORIGIN=https://yourdomain.com
```

### 2. Build

```bash
npm run build
```

### 3. Migration

```bash
npm run prisma:migrate:prod
```

### 4. Start

```bash
npm run start:prod
```

## 🛡️ Güvenlik

- JWT token'lar için güçlü secret kullanın
- Production'da CORS_ORIGIN'i spesifik domain'lerle sınırlandırın
- Rate limiting ekleyin (gerekirse)
- Helmet.js ekleyin (HTTP header security)
- Environment variables'ları güvenli tutun
- Database credential'ları asla commit etmeyin

## 📝 Yeni Projeye Başlarken

Bu template'i kullanarak yeni proje oluştururken:

1. Projeyi klonlayın
2. `.git` klasörünü silin ve yeni git init yapın
3. `package.json`'da proje adını değiştirin
4. `.env.example`'ı kopyalayıp `.env` oluşturun
5. Database oluşturun ve bağlantıyı yapılandırın
6. `npm install` çalıştırın
7. `npm run db:setup` ile DB'yi hazırlayın
8. `npm run start:dev` ile başlatın
9. Kendi modüllerinizi eklemeye başlayın!

## 🤝 Katkıda Bulunma

Bu bir template projedir. Kendi projelerinizde özgürce kullanabilir ve özelleştirebilirsiniz.

## 📄 License

UNLICENSED - Private template project

## 👨‍💻 Author

Created as a reusable admin panel template for future projects.
