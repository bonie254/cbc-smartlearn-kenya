import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../src/lib/auth'
import { assignmentTemplates } from '../src/lib/assignment-templates'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create a test school
  const school = await prisma.school.upsert({
    where: { code: 'TEST001' },
    update: {},
    create: {
      name: 'Test Primary School',
      code: 'TEST001',
      email: 'test@school.example.com',
      phone: '+254700000000',
      address: '123 Test Street, Nairobi',
      status: 'ACTIVE',
    },
  })
  console.log('✅ School created:', school.name)

  // Create admin user
  const adminPassword = await hashPassword('admin123')
  const admin = await prisma.user.upsert({
    where: { email: 'admin@testschool.com' },
    update: {},
    create: {
      email: 'admin@testschool.com',
      passwordHash: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'SCHOOL_ADMIN',
      status: 'ACTIVE',
    },
  })
  console.log('✅ Admin user created:', admin.email)

  // Create admin school membership
  await prisma.schoolMembership.upsert({
    where: { userId: admin.id },
    update: {},
    create: {
      userId: admin.id,
      schoolId: school.id,
      schoolRole: 'SCHOOL_ADMIN',
      permissions: 'manage_school,manage_users,manage_classes,view_reports',
    },
  })
  console.log('✅ Admin membership created')

  // Create teacher user
  const teacherPassword = await hashPassword('teacher123')
  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@testschool.com' },
    update: {},
    create: {
      email: 'teacher@testschool.com',
      passwordHash: teacherPassword,
      firstName: 'John',
      lastName: 'Teacher',
      role: 'TEACHER',
      status: 'ACTIVE',
    },
  })
  console.log('✅ Teacher user created:', teacher.email)

  // Create teacher profile
  await prisma.teacherProfile.upsert({
    where: { userId: teacher.id },
    update: {},
    create: {
      userId: teacher.id,
      schoolId: school.id,
      tscNumber: 'TSC123456',
      qualifications: 'Bachelor of Education',
    },
  })
  console.log('✅ Teacher profile created')

  // Create teacher school membership
  await prisma.schoolMembership.upsert({
    where: { userId: teacher.id },
    update: {},
    create: {
      userId: teacher.id,
      schoolId: school.id,
      schoolRole: 'TEACHER',
      permissions: 'manage_assignments,view_students,mark_submissions',
    },
  })
  console.log('✅ Teacher membership created')

  // Create a test class
  const testClass = await prisma.class.upsert({
    where: { id: 'class-1' },
    update: {},
    create: {
      id: 'class-1',
      schoolId: school.id,
      name: 'Grade 1A',
      grade: 'GRADE_1',
      stream: 'A',
      capacity: 40,
    },
  })
  console.log('✅ Test class created:', testClass.name)

  for (const { id, ...template } of assignmentTemplates) {
    await prisma.assignmentTemplate.upsert({
      where: { id },
      update: template,
      create: { id, ...template },
    })
  }
  console.log(`✅ ${assignmentTemplates.length} assignment templates seeded`)

  console.log('\n🎉 Seed completed successfully!')
  console.log('\n📝 Test Credentials:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🔑 ADMIN LOGIN:')
  console.log('   Email: admin@testschool.com')
  console.log('   Password: admin123')
  console.log('   Role: SCHOOL_ADMIN')
  console.log('\n🔑 TEACHER LOGIN:')
  console.log('   Email: teacher@testschool.com')
  console.log('   Password: teacher123')
  console.log('   Role: TEACHER')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
