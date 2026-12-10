import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const { rows } = await pool.query(
    "select id, event_type, payload, created_at from relay_events order by created_at desc limit 50",
  );
  return NextResponse.json({ events: rows });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }

  const input = body as { eventType?: unknown; payload?: unknown };
  if (typeof input.eventType !== "string" || !input.eventType.trim()) {
    return NextResponse.json({ error: "eventType is required" }, { status: 400 });
  }
  if (
    input.payload !== undefined &&
    (typeof input.payload !== "object" || input.payload === null || Array.isArray(input.payload))
  ) {
    return NextResponse.json({ error: "payload must be an object" }, { status: 400 });
  }

  const { rows } = await pool.query(
    "insert into relay_events (event_type, payload) values ($1, $2) returning id, event_type, payload, created_at",
    [input.eventType.trim(), input.payload ?? {}],
  );

  return NextResponse.json({ event: rows[0] }, { status: 201 });
}
