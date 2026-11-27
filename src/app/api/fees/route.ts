import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
export async function GET() { try { return NextResponse.json(await prisma.fee.findMany({ include: { student: true } })); } catch { return NextResponse.json({ error: "Could not load fees." }, { status: 500 }); } }
export async function POST(req: Request) {
  try { const b = await req.json(); const fee = await prisma.fee.upsert({ where: { studentId: Number(b.studentId) }, update: { total: Number(b.total), paid: Number(b.paid) }, create: { studentId: Number(b.studentId), total: Number(b.total), paid: Number(b.paid) }, include: { student: true } }); return NextResponse.json(fee, { status: 201 }); }
  catch { return NextResponse.json({ error: "Unable to save fee record." }, { status: 400 }); }
}
