import { prisma } from '@/lib/prisma'

export class SchoolService {
  static async createSchool(data: {
    name: string
    code: string
    email: string
    phone?: string
    address?: string
    county?: string
  }) {
    return prisma.school.create({
      data,
    })
  }

  static async getSchoolById(id: string) {
    return prisma.school.findUnique({
      where: { id },
      include: {
        settings: true,
        members: {
          include: {
            user: true,
          },
        },
      },
    })
  }

  static async getSchoolByCode(code: string) {
    return prisma.school.findUnique({
      where: { code },
    })
  }

  static async updateSchool(id: string, data: Partial<{
    name: string
    email: string
    phone: string
    address: string
    county: string
    status: string
  }>) {
    return prisma.school.update({
      where: { id },
      data,
    })
  }

  static async listSchools(filters?: {
    status?: string
    county?: string
  }) {
    return prisma.school.findMany({
      where: filters,
      include: {
        settings: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
  }
}
