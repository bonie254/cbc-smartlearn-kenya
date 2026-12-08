import { prisma } from "@/lib/prisma"

export class CompetencyService {
  static async getStudentCompetencies(studentId: string) {
    return await prisma.competencyProgress.findMany({
      where: { studentId },
      include: {
        learningOutcome: {
          include: {
            subStrand: {
              include: {
                strand: true
              }
            }
          }
        }
      }
    })
  }

  static async getClassCompetencyOverview(classId: string) {
    const classEnrollments = await prisma.classEnrollment.findMany({
      where: { classId },
      include: {
        student: {
          include: {
            competencyProgress: {
              include: {
                learningOutcome: true
              }
            }
          }
        }
      }
    })

    // Calculate competency statistics
    const totalStudents = classEnrollments.length
    const mastered = classEnrollments.filter(e => 
      e.student.competencyProgress.filter(p => p.status === 'MASTERED').length > 0
    ).length

    return {
      totalStudents,
      mastered,
      inProgress: totalStudents - mastered,
      needsSupport: 0
    }
  }

  static async updateCompetencyProgress(
    studentId: string,
    learningOutcomeId: string,
    status: string
  ) {
    return await prisma.competencyProgress.upsert({
      where: {
        studentId_learningOutcomeId: {
          studentId,
          learningOutcomeId
        }
      },
      update: { status },
      create: {
        studentId,
        learningOutcomeId,
        status
      }
    })
  }

  static async identifyLearningGaps(studentId: string) {
    const notMastered = await prisma.competencyProgress.findMany({
      where: {
        studentId,
        status: { not: 'MASTERED' }
      },
      include: {
        learningOutcome: true
      }
    })

    return notMastered.map(p => ({
      learningOutcomeId: p.learningOutcomeId,
      outcome: p.learningOutcome.outcome,
      status: p.status
    }))
  }
}
