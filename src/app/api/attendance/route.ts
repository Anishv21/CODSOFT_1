import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const date = new URL(req.url).searchParams.get("date") || new Date().toISOString().slice(0,10);
    const start = new Date(`${date}T00:00:00.000Z`); const end = new Date(`${date}T23:59:59.999Z`);
    return NextResponse.json(await prisma.attendance.findMany({ where: { date: { gte: start, lte: end } }, include: { student: true } }));
  } catch { return NextResponse.json({ error: "Could not load attendance." }, { status: 500 }); }
}
export async function POST(req: Request) {
  try {
    const { date, records } = await req.json();
    const day = new Date(`${date}T00:00:00.000Z`);
    const result = await prisma.$transaction(records.map((r: { studentId: number; status: string }) =>
      prisma.attendance.upsert({ where: { date_studentId: { date: day, studentId: Number(r.studentId) } },
        update: { status: r.status }, create: { date: day, studentId: Number(r.studentId), status: r.status } })));
    return NextResponse.json(result);
  } catch { return NextResponse.json({ error: "Unable to save attendance." }, { status: 400 }); }
}
