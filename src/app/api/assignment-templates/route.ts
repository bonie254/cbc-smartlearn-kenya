import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = request.nextUrl
  const subject = searchParams.get('subject') || undefined
  const grade = searchParams.get('grade') || undefined

  const templates = await prisma.assignmentTemplate.findMany({
    where: { subject, grade },
    orderBy: [{ grade: 'asc' }, { subject: 'asc' }, { title: 'asc' }],
  })
  return NextResponse.json(templates)
}
