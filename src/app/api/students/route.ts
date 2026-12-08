import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    // TODO: Fetch students from database
    const students = [
      { id: "1", name: "John Kamau", admissionNumber: "ADM001", grade: "GRADE_1", classId: "1" },
      { id: "2", name: "Mary Wanjiku", admissionNumber: "ADM002", grade: "GRADE_1", classId: "1" },
      { id: "3", name: "David Otieno", admissionNumber: "ADM003", grade: "GRADE_2", classId: "2" },
    ]
    return NextResponse.json(students)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // TODO: Create student in database
    const newStudent = { id: crypto.randomUUID(), ...body }
    return NextResponse.json(newStudent, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create student" }, { status: 500 })
  }
}
