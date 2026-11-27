import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET() { try { return NextResponse.json(await prisma.exam.findMany({ orderBy: { examDate: "desc" } })); } catch { return NextResponse.json({ error: "Could not load exams." }, { status: 500 }); } }
export async function POST(req: Request) {
  try { const b = await req.json(); const exam = await prisma.exam.create({ data: { name: String(b.name), course: String(b.course), examDate: new Date(b.examDate), maxMarks: Number(b.maxMarks) } }); return NextResponse.json(exam, { status: 201 }); }
  catch { return NextResponse.json({ error: "Unable to create examination." }, { status: 400 }); }
}
