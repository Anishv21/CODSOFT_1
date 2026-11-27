import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try { return NextResponse.json(await prisma.student.findMany({ orderBy: { createdAt: "desc" } })); }
  catch { return NextResponse.json({ error: "Could not load students. Check database setup." }, { status: 500 }); }
}
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const student = await prisma.student.create({ data: {
      studentId: String(body.studentId).trim(), name: String(body.name).trim(),
      course: String(body.course).trim(), email: String(body.email).trim(),
      phone: body.phone ? String(body.phone).trim() : null
    }});
    return NextResponse.json(student, { status: 201 });
  } catch (e: unknown) {
    const message = e instanceof Error && e.message.includes("Unique constraint") ? "Student ID or email already exists." : "Unable to create student.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
