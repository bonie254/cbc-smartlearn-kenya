import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getGradeLabel(grade: string): string {
  const labels: Record<string, string> = {
    GRADE_1: 'Grade 1',
    GRADE_2: 'Grade 2',
    GRADE_3: 'Grade 3',
    GRADE_4: 'Grade 4',
    GRADE_5: 'Grade 5',
  }
  return labels[grade] || grade
}

export function getRoleLabel(role: string): string {
  const labels: Record<string, string> = {
    PLATFORM_ADMIN: 'Platform Administrator',
    SCHOOL_ADMIN: 'School Administrator',
    TEACHER: 'Teacher',
    STUDENT: 'Student',
    GUARDIAN: 'Parent/Guardian',
  }
  return labels[role] || role
}
