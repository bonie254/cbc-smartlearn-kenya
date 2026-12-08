import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { hashPassword } from "@/lib/auth"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const session = cookieStore.get('session')
    
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const students = await prisma.studentProfile.findMany({
      include: {
        user: true,
        school: true,
      },
    })
    
    return NextResponse.json(students)
  } catch (error) {
    console.error('Error fetching students:', error)
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const session = cookieStore.get('session')
    
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { firstName, lastName, grade, guardianName, guardianPhone, guardianEmail } = body

    // Get the school from the session user
    const user = await prisma.user.findUnique({
      where: { id: session.value },
      include: { schoolMembership: true },
    })

    if (!user || !user.schoolMembership) {
      return NextResponse.json({ error: "User not associated with a school" }, { status: 400 })
    }

    const schoolId = user.schoolMembership.schoolId

    // Auto-generate admission number
    const year = new Date().getFullYear()
    const count = await prisma.studentProfile.count({
      where: { schoolId },
    })
    const admissionNumber = `ADM${year}${String(count + 1).padStart(4, '0')}`

    // Create user with unique email using UUID to avoid conflicts
    const password = await hashPassword('student123') // Default password
    const uniqueId = crypto.randomUUID().split('-')[0]
    const newUser = await prisma.user.create({
      data: {
        email: `${admissionNumber.toLowerCase()}-${uniqueId}@student.testschool.com`,
        passwordHash: password,
        firstName,
        lastName,
        role: 'STUDENT',
        status: 'ACTIVE',
      },
    })

    // Create student profile
    const student = await prisma.studentProfile.create({
      data: {
        userId: newUser.id,
        schoolId,
        admissionNumber,
        grade,
        guardianName,
        guardianPhone,
        guardianEmail,
      },
    })

    // Create school membership
    await prisma.schoolMembership.create({
      data: {
        userId: newUser.id,
        schoolId,
        schoolRole: 'STUDENT',
      },
    })

    return NextResponse.json(
      {
        id: student.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        admissionNumber: student.admissionNumber,
        grade: student.grade,
        guardianName: student.guardianName,
        guardianPhone: student.guardianPhone,
        guardianEmail: student.guardianEmail,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating student:', error)
    return NextResponse.json({ error: "Failed to create student" }, { status: 500 })
  }
}
