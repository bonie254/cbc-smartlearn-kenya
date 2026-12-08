import { prisma } from "@/lib/prisma"

export class ClassService {
  static async getAllClasses(schoolId: string) {
    return await prisma.class.findMany({
      where: { schoolId },
      include: {
        enrollments: true,
        teacherAssignments: {
          include: { teacher: { include: { user: true } } }
        }
      }
    })
  }

  static async getClassById(id: string) {
    return await prisma.class.findUnique({
      where: { id },
      include: {
        enrollments: {
          include: { student: { include: { user: true } } }
        },
        teacherAssignments: {
          include: { teacher: { include: { user: true } } }
        }
      }
    })
  }

  static async createClass(data: {
    schoolId: string
    name: string
    grade: string
    stream?: string
    capacity?: number
  }) {
    return await prisma.class.create({
      data
    })
  }

  static async updateClass(id: string, data: Partial<{
    name: string
    grade: string
    stream: string
    capacity: number
  }>) {
    return await prisma.class.update({
      where: { id },
      data
    })
  }

  static async deleteClass(id: string) {
    return await prisma.class.delete({
      where: { id }
    })
  }
}
