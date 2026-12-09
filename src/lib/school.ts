import { getSession } from './auth'

export const ASSIGNMENT_MANAGER_ROLES = ['SCHOOL_ADMIN', 'TEACHER', 'PLATFORM_ADMIN']

export async function getSchoolSession() {
  const session = await getSession()
  if (!session) return null
  const schoolId = session.schoolMembership?.schoolId ?? session.teacherProfile?.schoolId ?? session.studentProfile?.schoolId
  if (!schoolId) return null
  return { session, schoolId }
}
