import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      schoolName,
      schoolCode,
      schoolEmail,
      schoolPhone,
      schoolAddress,
      county,
      adminFirstName,
      adminLastName,
      adminEmail,
      adminPassword,
    } = body

    // Validate required fields
    if (!schoolName || !schoolCode || !schoolEmail || !adminFirstName || !adminLastName || !adminEmail || !adminPassword) {
      return NextResponse.json(
        { error: 'All required fields must be provided' },
        { status: 400 }
      )
    }

    // Check if school code already exists
    const existingSchool = await prisma.school.findUnique({
      where: { code: schoolCode },
    })

    if (existingSchool) {
      return NextResponse.json(
        { error: 'School code already exists' },
        { status: 400 }
      )
    }

    // Check if school email already exists
    const existingSchoolEmail = await prisma.school.findUnique({
      where: { email: schoolEmail },
    })

    if (existingSchoolEmail) {
      return NextResponse.json(
        { error: 'School email already exists' },
        { status: 400 }
      )
    }

    // Check if admin email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: adminEmail },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Admin email already exists' },
        { status: 400 }
      )
    }

    // Create school
    const school = await prisma.school.create({
      data: {
        name: schoolName,
        code: schoolCode,
        email: schoolEmail,
        phone: schoolPhone,
        address: schoolAddress,
        county,
        status: 'PENDING',
      },
    })

    // Create school settings
    await prisma.schoolSettings.create({
      data: {
        schoolId: school.id,
      },
    })

    // Create admin user
    const passwordHash = await hashPassword(adminPassword)
    const user = await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash,
        firstName: adminFirstName,
        lastName: adminLastName,
        role: 'SCHOOL_ADMIN',
        status: 'ACTIVE',
      },
    })

    // Create school membership
    await prisma.schoolMembership.create({
      data: {
        userId: user.id,
        schoolId: school.id,
        schoolRole: 'SCHOOL_ADMIN',
        permissions: ['manage_school', 'manage_users', 'manage_classes', 'view_reports'],
      },
    })

    return NextResponse.json({
      success: true,
      message: 'School registered successfully. Please wait for approval.',
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
