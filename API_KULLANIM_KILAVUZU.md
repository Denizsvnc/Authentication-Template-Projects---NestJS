# 📖 API Kullanım Kılavuzu

Bu kılavuz, Admin Panel Template API'sini nasıl kullanacağınızı adım adım açıklar.

---

## 🚀 Başlangıç

### 1. Uygulamayı Başlat

```bash
# Database'i hazırla (ilk seferinde)
npm run prisma:migrate
npm run prisma:seed

# Uygulamayı çalıştır
npm run start:dev
```

**API Adresi:** `http://localhost:3000/api/v1`  
**Swagger Docs:** `http://localhost:3000/api/docs`

---

## 🔐 Kimlik Doğrulama (Authentication)

### 1️⃣ Yeni Kullanıcı Kaydı

**Endpoint:** `POST /api/v1/auth/register`  
**Kimlik:** Public (herkese açık)

```bash
POST http://localhost:3000/api/v1/auth/register
Content-Type: application/json

{
  "email": "yeni@user.com",
  "password": "123456",
  "firstName": "Ahmet",
  "lastName": "Yılmaz",
  "phoneNumber": "+905551234567"
}
```

**Response:**
```json
{
  "message": "Kayıt başarılı",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "role": "USER"
}
```

> **Not:** Yeni kayıt olan kullanıcılara otomatik olarak `USER` rolü verilir.

---

### 2️⃣ Giriş Yapma (Login)

**Endpoint:** `POST /api/v1/auth/login`  
**Kimlik:** Public

```bash
POST http://localhost:3000/api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@admin.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1NTBlODQwMC1lMjliLTQxZDQtYTcxNi00NDY2NTU0NDAwMDAiLCJlbWFpbCI6ImFkbWluQGFkbWluLmNvbSIsImlhdCI6MTcwNTM5MjAwMCwiZXhwIjoxNzA1NDc4NDAwfQ.XYZ..."
}
```

> **Önemli:** Bu token'ı kopyalayın, diğer tüm isteklerde kullanacaksınız!

---

### 3️⃣ Token ile İstek Atma

Login'den aldığınız token'ı **her istekte** `Authorization` header'ına ekleyin:

```bash
GET http://localhost:3000/api/v1/users
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 👥 Kullanıcı Yönetimi

### Tüm Kullanıcıları Listele

**Endpoint:** `GET /api/v1/users`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/users
Authorization: Bearer {token}
```

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "admin@admin.com",
    "firstName": "Admin",
    "lastName": "User",
    "isActive": true,
    "phoneNumber": "+905551234567",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "userRoles": [
      {
        "role": {
          "id": "role-id-1",
          "roleName": "ADMIN"
        }
      }
    ]
  }
]
```

---

### Tek Kullanıcı Detayı

**Endpoint:** `GET /api/v1/users/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {token}
```

---

### Kullanıcı Güncelle

**Endpoint:** `PATCH /api/v1/users/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
PATCH http://localhost:3000/api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {token}
Content-Type: application/json

{
  "firstName": "Mehmet",
  "lastName": "Demir",
  "isActive": false
}
```

> **Not:** Sadece gönderdiğiniz alanlar güncellenir.

---

### Kullanıcı Sil

**Endpoint:** `DELETE /api/v1/users/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
DELETE http://localhost:3000/api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {token}
```

---

## 🎭 Rol Yönetimi

### Tüm Rolleri Listele

**Endpoint:** `GET /api/v1/roles`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/roles
Authorization: Bearer {token}
```

**Response:**
```json
[
  {
    "id": "role-id-1",
    "roleName": "ADMIN",
    "isActive": true,
    "createdBy": "system",
    "userRoles": [...],
    "rolePrivileges": [...]
  }
]
```

---

### Yeni Rol Oluştur

**Endpoint:** `POST /api/v1/roles`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
POST http://localhost:3000/api/v1/roles
Authorization: Bearer {token}
Content-Type: application/json

{
  "roleName": "MANAGER",
  "isActive": true,
  "createdBy": "admin@admin.com"
}
```

---

### Rol Güncelle

**Endpoint:** `PATCH /api/v1/roles/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
PATCH http://localhost:3000/api/v1/roles/role-id-1
Authorization: Bearer {token}
Content-Type: application/json

{
  "roleName": "SUPER_ADMIN",
  "isActive": false
}
```

---

### Rol Sil

**Endpoint:** `DELETE /api/v1/roles/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
DELETE http://localhost:3000/api/v1/roles/role-id-1
Authorization: Bearer {token}
```

---

## 🔗 Kullanıcı-Rol İlişkileri

### Kullanıcıya Rol Ata

**Endpoint:** `POST /api/v1/user-roles/assign`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
POST http://localhost:3000/api/v1/user-roles/assign
Authorization: Bearer {token}
Content-Type: application/json

{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "roleName": "ADMIN"
}
```

**Response:**
```json
{
  "id": "user-role-id",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "roleId": "role-id-1",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

---

### Kullanıcıdan Rol Kaldır

**Endpoint:** `POST /api/v1/user-roles/remove`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
POST http://localhost:3000/api/v1/user-roles/remove
Authorization: Bearer {token}
Content-Type: application/json

{
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "roleName": "MODERATOR"
}
```

---

## 🔑 Yetki Yönetimi (Privileges)

### Tüm Yetkileri Listele

**Endpoint:** `GET /api/v1/privileges`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/privileges
Authorization: Bearer {token}
```

---

### Belirli Bir Role Ait Yetkiler

**Endpoint:** `GET /api/v1/privileges/role/:roleId`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/privileges/role/role-id-1
Authorization: Bearer {token}
```

---

### Yeni Yetki Oluştur

**Endpoint:** `POST /api/v1/privileges`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
POST http://localhost:3000/api/v1/privileges
Authorization: Bearer {token}
Content-Type: application/json

{
  "roleId": "role-id-1",
  "permission": "products.create",
  "createdBy": "admin@admin.com"
}
```

---

### Yetki Güncelle

**Endpoint:** `PATCH /api/v1/privileges/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
PATCH http://localhost:3000/api/v1/privileges/privilege-id-1
Authorization: Bearer {token}
Content-Type: application/json

{
  "permission": "products.update"
}
```

---

### Yetki Sil

**Endpoint:** `DELETE /api/v1/privileges/:id`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
DELETE http://localhost:3000/api/v1/privileges/privilege-id-1
Authorization: Bearer {token}
```

---

## 📋 Audit Log (Sistem Günlükleri)

### Tüm Logları Listele

**Endpoint:** `GET /api/v1/audit-logs`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/audit-logs?limit=50&offset=0
Authorization: Bearer {token}
```

**Query Parametreleri:**
- `limit` - Kaç kayıt getirileceği (varsayılan: 100)
- `offset` - Kaç kayıt atlanacağı (varsayılan: 0)

---

### Email'e Göre Logları Getir

**Endpoint:** `GET /api/v1/audit-logs/by-email`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/audit-logs/by-email?email=admin@admin.com&limit=20
Authorization: Bearer {token}
```

---

### Seviyeye Göre Logları Getir

**Endpoint:** `GET /api/v1/audit-logs/by-level`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/audit-logs/by-level?level=ERROR&limit=30
Authorization: Bearer {token}
```

**Seviye değerleri:** INFO, WARNING, ERROR

---

### İşlem Tipine Göre Logları Getir

**Endpoint:** `GET /api/v1/audit-logs/by-proc-type`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
GET http://localhost:3000/api/v1/audit-logs/by-proc-type?procType=USER_LOGIN&limit=50
Authorization: Bearer {token}
```

---

### Yeni Log Kaydı Oluştur

**Endpoint:** `POST /api/v1/audit-logs`  
**Kimlik:** 🔒 JWT Token gerekli

```bash
POST http://localhost:3000/api/v1/audit-logs
Authorization: Bearer {token}
Content-Type: application/json

{
  "level": "INFO",
  "email": "admin@admin.com",
  "location": "UserController",
  "procType": "USER_CREATED",
  "log": "Yeni kullanıcı oluşturuldu: mehmet@example.com"
}
```

---

## 🎯 Kullanım Senaryoları

### Senaryo 1: Yeni Kullanıcı Kaydı ve Giriş

```bash
# 1. Kayıt ol
POST /api/v1/auth/register
{
  "email": "ahmet@example.com",
  "password": "123456",
  "firstName": "Ahmet",
  "lastName": "Yılmaz"
}

# 2. Giriş yap
POST /api/v1/auth/login
{
  "email": "ahmet@example.com",
  "password": "123456"
}

# Response'dan token'ı al ve sakla!
```

---

### Senaryo 2: Admin, Yeni Moderator Ekler

```bash
# 1. Admin olarak giriş yap
POST /api/v1/auth/login
{
  "email": "admin@admin.com",
  "password": "admin123"
}

# 2. Yeni kullanıcı oluştur
POST /api/v1/auth/register
{
  "email": "moderator@site.com",
  "password": "mod123",
  "firstName": "Mehmet",
  "lastName": "Moderator"
}
# Response'dan userId'yi al

# 3. Moderator rolü ata
POST /api/v1/user-roles/assign
Authorization: Bearer {admin-token}
{
  "userId": "yeni-user-id",
  "roleName": "MODERATOR"
}
```

---

### Senaryo 3: Yeni Bir Rol ve Yetkiler Oluştur

```bash
# 1. Admin token'ı ile yeni rol oluştur
POST /api/v1/roles
Authorization: Bearer {admin-token}
{
  "roleName": "CONTENT_MANAGER",
  "isActive": true,
  "createdBy": "admin@admin.com"
}
# Response'dan roleId'yi al

# 2. Role yetkiler ekle
POST /api/v1/privileges
Authorization: Bearer {admin-token}
{
  "roleId": "role-id-123",
  "permission": "content.create",
  "createdBy": "admin@admin.com"
}

POST /api/v1/privileges
Authorization: Bearer {admin-token}
{
  "roleId": "role-id-123",
  "permission": "content.edit",
  "createdBy": "admin@admin.com"
}

# 3. Kullanıcıya bu rolü ata
POST /api/v1/user-roles/assign
Authorization: Bearer {admin-token}
{
  "userId": "user-id-456",
  "roleName": "CONTENT_MANAGER"
}
```

---

### Senaryo 4: Kullanıcı Listesi ve Detay Görüntüleme

```bash
# 1. Tüm kullanıcıları listele
GET /api/v1/users
Authorization: Bearer {token}

# 2. Belirli bir kullanıcının detayını gör
GET /api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {token}

# 3. Kullanıcının rollerini gör (response içinde userRoles dizisinde)
```

---

### Senaryo 5: Kullanıcı Güncelleme ve Devre Dışı Bırakma

```bash
# 1. Kullanıcı bilgilerini güncelle
PATCH /api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {admin-token}
{
  "firstName": "Yeni",
  "lastName": "İsim"
}

# 2. Kullanıcıyı devre dışı bırak (soft delete)
PATCH /api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {admin-token}
{
  "isActive": false
}

# 3. İsterseniz tamamen sil (hard delete)
DELETE /api/v1/users/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer {admin-token}
```

---

## ⚠️ Hata Durumları

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```
**Sebep:** Token eksik veya geçersiz  
**Çözüm:** Login yapıp yeni token alın

---

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 6 characters"
  ],
  "error": "Bad Request"
}
```
**Sebep:** Gönderilen veri validasyondan geçemedi  
**Çözüm:** Gerekli alanları doğru formatta gönderin

---

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Kullanıcı ID: xxx bulunamadı."
}
```
**Sebep:** İstenen kayıt bulunamadı  
**Çözüm:** Doğru ID'yi kullandığınızdan emin olun

---

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Bu isimde bir rol zaten mevcut."
}
```
**Sebep:** Aynı veriden zaten var  
**Çözüm:** Farklı bir isim/email kullanın

---

## 🔍 Test Etme Araçları

### Postman ile Test

1. Postman'i açın
2. Yeni bir Collection oluşturun
3. Environment oluşturun:
   - `base_url`: `http://localhost:3000/api/v1`
   - `token`: (login'den alacaksınız)

4. Login isteği atın ve token'ı alın:
```javascript
// Tests sekmesine ekleyin:
pm.environment.set("token", pm.response.json().access_token);
```

5. Diğer isteklerde Authorization header'ı:
```
Bearer {{token}}
```

---

### cURL ile Test

```bash
# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@admin.com","password":"admin123"}'

# Token'ı değişkene kaydet
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Kullanıcıları listele
curl -X GET http://localhost:3000/api/v1/users \
  -H "Authorization: Bearer $TOKEN"
```

---

## 💡 İpuçları

1. **Token'ları Saklayın:** Login'den aldığınız token'ı güvenli bir yerde saklayın (environment variable, cookie, localStorage)

2. **Token Süresi:** Token'lar 1 gün geçerlidir. Süresi dolunca yeniden login yapın.

3. **Swagger Kullanın:** `http://localhost:3000/api/docs` adresinden tüm endpoint'leri görüntüleyip test edebilirsiniz.

4. **Hata Mesajlarını Okuyun:** API, açıklayıcı hata mesajları döner. Bunları okuyarak sorunu çözebilirsiniz.

5. **Rolleri Kontrol Edin:** Bazı işlemler için ADMIN rolü gerekebilir. Kullanıcınızın yetkilerini kontrol edin.

6. **ID'leri Doğru Kullanın:** UUID formatında ID'ler kullanılıyor. Kopyala-yapıştır yaparken dikkat edin.

7. **Validation Kurallarına Uyun:** Email formatı, şifre uzunluğu gibi kurallara uyduğunuzdan emin olun.

---

## 📚 Ek Kaynaklar

- **Swagger Dokümantasyonu:** http://localhost:3000/api/docs
- **Proje README:** README_TR.md
- **Database Schema:** prisma/schema.prisma
- **Seed Verileri:** prisma/seed.ts

---

## 🆘 Sık Sorulan Sorular

**S: Token almadan hangi endpoint'lere erişebilirim?**  
C: Sadece `/auth/register` ve `/auth/login` endpoint'leri public'tir. Diğer tüm endpoint'ler JWT token gerektirir.

**S: Birden fazla role sahip olabilir miyim?**  
C: Evet! Bir kullanıcı birden fazla role sahip olabilir. `/user-roles/assign` endpoint'ini birden fazla kez kullanın.

**S: Şifremi nasıl değiştirebilirim?**  
C: Şu anda şifre değiştirme endpoint'i yok. `/users/:id` PATCH endpoint'i ile password alanını güncelleyebilirsiniz (bcrypt hash'lenmiş olarak).

**S: Yetkiler (privileges) otomatik kontrol ediliyor mu?**  
C: Hayır, privileges sadece veri olarak saklanıyor. Guard'larda yetki kontrolü yapmanız gerekir.

**S: Seed verilerini silebilir miyim?**  
C: Evet, `npx prisma migrate reset` komutu database'i sıfırlar ve seed'i tekrar çalıştırır.

---

**Son Güncelleme:** 16 Ocak 2026  
**Versiyon:** 1.0
