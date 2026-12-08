import { prisma } from '@/lib/prisma'

export class AssignmentService {
  static async createAssignment(data: {
    schoolId: string
    teacherId: string
    subjectId?: string
    title: string
    description: string
    instructions: string
    grade: string
    strandId?: string
    subStrandId?: string
    learningOutcomeIds: string[]
    scheduledDate: Date
    deadline: Date
    totalMarks: number
    passingMarks: number
  }) {
    return prisma.assignment.create({
      data: {
        ...data,
        status: 'DRAFT',
      },
    })
  }

  static async getAssignmentById(id: string) {
    return prisma.assignment.findUnique({
      where: { id },
      include: {
        teacher: {
          include: {
            user: true,
          },
        },
        subject: true,
        questions: true,
        allocations: {
          include: {
            class: true,
            student: {
              include: {
                user: true,
              },
            },
          },
        },
      },
    })
  }

  static async updateAssignment(id: string, data: any) {
    return prisma.assignment.update({
      where: { id },
      data,
    })
  }

  static async deleteAssignment(id: string) {
    return prisma.assignment.delete({
      where: { id },
    })
  }

  static async listAssignments(filters: {
    schoolId?: string
    teacherId?: string
    grade?: string
    status?: string
  }) {
    return prisma.assignment.findMany({
      where: filters,
      include: {
        teacher: {
          include: {
            user: true,
          },
        },
        subject: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
  }

  static async allocateAssignment(data: {
    assignmentId: string
    classId: string
    studentId?: string
    dueDate: Date
  }) {
    return prisma.assignmentAllocation.create({
      data,
    })
  }

  static async addQuestion(data: {
    assignmentId: string
    type: string
    question: string
    options?: string[]
    correctAnswer?: string
    marks: number
    explanation?: string
    order: number
  }) {
    return prisma.assignmentQuestion.create({
      data,
    })
  }
}
