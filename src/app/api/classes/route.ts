import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    // TODO: Fetch classes from database
    const classes = [
      { id: "1", name: "Grade 1A", grade: "GRADE_1", stream: "A", capacity: 40, students: 32 },
      { id: "2", name: "Grade 1B", grade: "GRADE_1", stream: "B", capacity: 40, students: 28 },
      { id: "3", name: "Grade 2A", grade: "GRADE_2", stream: "A", capacity: 40, students: 35 },
    ]
    return NextResponse.json(classes)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch classes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // TODO: Create class in database
    const newClass = { id: crypto.randomUUID(), ...body }
    return NextResponse.json(newClass, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create class" }, { status: 500 })
  }
}
