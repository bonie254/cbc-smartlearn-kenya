import { prisma } from '@/lib/prisma'
import { hashPassword } from '@/lib/auth'

export class UserService {
  static async createUser(data: {
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string
    role: string
  }) {
    const passwordHash = await hashPassword(data.password)
    
    return prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        role: data.role,
      },
    })
  }

  static async getUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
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
  }

  static async getUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    })
  }

  static async updateUser(id: string, data: Partial<{
    firstName: string
    lastName: string
    phone: string
    avatarUrl: string
    status: string
  }>) {
    return prisma.user.update({
      where: { id },
      data,
    })
  }

  static async listUsers(filters?: {
    role?: string
    status?: string
    schoolId?: string
  }) {
    return prisma.user.findMany({
      where: filters,
      orderBy: {
        createdAt: 'desc',
      },
    })
  }
}
