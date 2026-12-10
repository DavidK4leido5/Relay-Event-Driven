import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await pool.query("select 1");
    return NextResponse.json({ ok: true, database: "up" });
  } catch (error) {
    console.error("health check failed", error);
    return NextResponse.json({ ok: false, database: "down" }, { status: 503 });
  }
}
