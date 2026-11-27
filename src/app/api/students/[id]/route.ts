import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };
export async function PUT(req: Request, context: Context) {
  try {
    const { id } = await context.params; const body = await req.json();
    const student = await prisma.student.update({ where: { id: Number(id) }, data: {
      studentId: String(body.studentId).trim(), name: String(body.name).trim(),
      course: String(body.course).trim(), email: String(body.email).trim(),
      phone: body.phone ? String(body.phone).trim() : null
    }});
    return NextResponse.json(student);
  } catch { return NextResponse.json({ error: "Unable to update student." }, { status: 400 }); }
}
export async function DELETE(_: Request, context: Context) {
  try { const { id } = await context.params; await prisma.student.delete({ where: { id: Number(id) } }); return NextResponse.json({ success: true }); }
  catch { return NextResponse.json({ error: "Unable to delete student." }, { status: 400 }); }
}
