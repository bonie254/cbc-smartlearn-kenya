export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: string
  status: string
}

export interface School {
  id: string
  name: string
  code: string
  email: string
  status: string
}

export interface Assignment {
  id: string
  title: string
  description: string
  grade: string
  status: string
  deadline: Date
  totalMarks: number
}

export interface Submission {
  id: string
  status: string
  submittedAt?: Date
  obtainedMarks?: number
  totalMarks?: number
}
