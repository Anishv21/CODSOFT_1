import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
type Context = { params: Promise<{ id: string }> };
export async function DELETE(_: Request, context: Context) {
  try { const { id } = await context.params; await prisma.exam.delete({ where: { id: Number(id) } }); return NextResponse.json({ success: true }); }
  catch { return NextResponse.json({ error: "Unable to delete examination." }, { status: 400 }); }
}
