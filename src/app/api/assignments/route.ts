import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { ASSIGNMENT_MANAGER_ROLES, getSchoolSession } from '@/lib/school'

const createAssignmentSchema = z.object({
  templateId: z.string().optional(),
  title: z.string().trim().min(1),
  subject: z.string().trim().min(1),
  grade: z.string().trim().min(1),
  description: z.string().trim().min(1),
  instructions: z.string().optional(),
  questions: z.array(z.string()).default([]),
  totalMarks: z.coerce.number().int().positive(),
  deadline: z.coerce.date(),
  status: z.enum(['DRAFT', 'ACTIVE']).default('DRAFT'),
})

export async function GET() {
  const ctx = await getSchoolSession()
  if (!ctx) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const assignments = await prisma.assignment.findMany({
    where: { schoolId: ctx.schoolId },
    include: { template: { select: { id: true, title: true } } },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(assignments)
}

export async function POST(request: NextRequest) {
  const ctx = await getSchoolSession()
  if (!ctx) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!ASSIGNMENT_MANAGER_ROLES.includes(ctx.session.role)) {
    return NextResponse.json({ error: 'Only teachers and admins can create assignments' }, { status: 403 })
  }

  const parsed = createAssignmentSchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid assignment details', issues: parsed.error.issues }, { status: 400 })
  }
  const { templateId, ...data } = parsed.data

  if (templateId && !(await prisma.assignmentTemplate.findUnique({ where: { id: templateId } }))) {
    return NextResponse.json({ error: 'Topic not found' }, { status: 400 })
  }

  const assignment = await prisma.assignment.create({
    data: {
      ...data,
      templateId,
      schoolId: ctx.schoolId,
      teacherId: ctx.session.teacherProfile?.id,
      createdById: ctx.session.id,
    },
  })
  return NextResponse.json(assignment, { status: 201 })
}
