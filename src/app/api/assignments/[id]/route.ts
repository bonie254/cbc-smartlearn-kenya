import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { ASSIGNMENT_MANAGER_ROLES, getSchoolSession } from '@/lib/school'

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const ctx = await getSchoolSession()
  if (!ctx) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!ASSIGNMENT_MANAGER_ROLES.includes(ctx.session.role)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { id } = await params
  const { count } = await prisma.assignment.deleteMany({ where: { id, schoolId: ctx.schoolId } })
  if (count === 0) {
    return NextResponse.json({ error: 'Assignment not found' }, { status: 404 })
  }
  return new NextResponse(null, { status: 204 })
}
