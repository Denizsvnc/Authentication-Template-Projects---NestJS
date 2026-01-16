import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Rolleri oluştur
  const adminRole = await prisma.role.upsert({
    where: { roleName: 'ADMIN' },
    update: {},
    create: {
      roleName: 'ADMIN',
      isActive: true,
      createdBy: 'system',
    },
  });

  const userRole = await prisma.role.upsert({
    where: { roleName: 'USER' },
    update: {},
    create: {
      roleName: 'USER',
      isActive: true,
      createdBy: 'system',
    },
  });

  const moderatorRole = await prisma.role.upsert({
    where: { roleName: 'MODERATOR' },
    update: {},
    create: {
      roleName: 'MODERATOR',
      isActive: true,
      createdBy: 'system',
    },
  });

  console.log('✅ Roles created:', { adminRole, userRole, moderatorRole });

  // 2. Admin kullanıcısı oluştur
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      email: 'admin@admin.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
      phoneNumber: '+905551234567',
    },
  });

  console.log('✅ Admin user created:', adminUser);

  // 3. Admin kullanıcısına ADMIN rolü ata
  await prisma.userRole.upsert({
    where: { id: 'seed-admin-role' },
    update: {},
    create: {
      id: 'seed-admin-role',
      userId: adminUser.id,
      roleId: adminRole.id,
    },
  });

  // 4. Test kullanıcısı oluştur
  const testUserPassword = await bcrypt.hash('test123', 10);
  
  const testUser = await prisma.user.upsert({
    where: { email: 'test@test.com' },
    update: {},
    create: {
      email: 'test@test.com',
      password: testUserPassword,
      firstName: 'Test',
      lastName: 'User',
      isActive: true,
    },
  });

  console.log('✅ Test user created:', testUser);

  // 5. Test kullanıcısına USER rolü ata
  await prisma.userRole.upsert({
    where: { id: 'seed-test-role' },
    update: {},
    create: {
      id: 'seed-test-role',
      userId: testUser.id,
      roleId: userRole.id,
    },
  });

  // 6. Admin rolü için yetkiler (privileges) oluştur
  const adminPrivileges = [
    'users.read',
    'users.write',
    'users.delete',
    'roles.read',
    'roles.write',
    'roles.delete',
    'privileges.read',
    'privileges.write',
    'privileges.delete',
    'audit-logs.read',
  ];

  for (const permission of adminPrivileges) {
    await prisma.rolePrivilege.upsert({
      where: { id: `seed-admin-${permission}` },
      update: {},
      create: {
        id: `seed-admin-${permission}`,
        roleId: adminRole.id,
        permission,
        createdBy: 'system',
      },
    });
  }

  console.log('✅ Admin privileges created');

  // 7. User rolü için yetkiler
  const userPrivileges = ['users.read'];

  for (const permission of userPrivileges) {
    await prisma.rolePrivilege.upsert({
      where: { id: `seed-user-${permission}` },
      update: {},
      create: {
        id: `seed-user-${permission}`,
        roleId: userRole.id,
        permission,
        createdBy: 'system',
      },
    });
  }

  console.log('✅ User privileges created');

  // 8. Audit log örneği
  await prisma.auditLog.create({
    data: {
      level: 'INFO',
      email: 'admin@admin.com',
      location: 'seed.ts',
      procType: 'DATABASE_SEED',
      log: 'Database seeding completed successfully',
    },
  });

  console.log('✅ Audit log created');
  console.log('\n🎉 Seeding completed successfully!');
  console.log('\n📝 Default credentials:');
  console.log('   Admin: admin@admin.com / admin123');
  console.log('   Test:  test@test.com / test123\n');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
