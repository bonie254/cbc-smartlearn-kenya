import { cookies } from 'next/headers'
import { prisma } from './prisma'
import bcrypt from 'bcryptjs'

export async function getSession() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session')?.value

  if (!sessionToken) {
    return null
  }

  try {
    const session = await prisma.user.findUnique({
      where: { id: sessionToken },
      include: {
        schoolMembership: {
          include: {
            school: true,
          },
        },
        teacherProfile: {
          include: {
            school: true,
          },
        },
        studentProfile: {
          include: {
            school: true,
          },
        },
        guardianProfile: {
          include: {
            school: true,
          },
        },
      },
    })

    return session
  } catch (error) {
    return null
  }
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function requireAuth() {
  const session = await getSession()
  
  if (!session) {
    return null
  }
  
  return session
}

export async function requireRole(roles: string[]) {
  const session = await getSession()
  
  if (!session) {
    return null
  }
  
  if (!roles.includes(session.role)) {
    return null
  }
  
  return session
}
