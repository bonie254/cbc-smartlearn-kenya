import { NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    // TODO: Fetch assignments from database
    const assignments = [
      { id: "1", title: "Mathematics Quiz", grade: "GRADE_1", status: "ACTIVE", deadline: "2024-12-10" },
      { id: "2", title: "English Reading", grade: "GRADE_2", status: "DRAFT", deadline: "2024-12-12" },
    ]
    return NextResponse.json(assignments)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch assignments" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    // TODO: Create assignment in database
    const newAssignment = { id: crypto.randomUUID(), ...body }
    return NextResponse.json(newAssignment, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create assignment" }, { status: 500 })
  }
}
