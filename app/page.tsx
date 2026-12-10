import { pool } from "@/lib/db";
import { EventComposer } from "./event-form";

export const dynamic = "force-dynamic";

type EventRow = {
  id: string;
  event_type: string;
  payload: Record<string, unknown>;
  created_at: string;
};

export default async function Page() {
  let events: EventRow[] = [];
  let database = "up";

  try {
    const { rows } = await pool.query<EventRow>(
      "select id, event_type, payload, created_at from relay_events order by created_at desc limit 10",
    );
    events = rows;
  } catch (error) {
    database = "down";
    console.error("dashboard query failed", error);
  }

  return (
    <main>
      <div className="status">
        <span className="dot" style={{ background: database === "up" ? undefined : "#e06b6b" }} />
        Neon Postgres: {database}
      </div>
      <h1>Relay</h1>
      <p>Reliable webhook delivery. This scaffold proves the Neon wiring, then grows into the event pipeline.</p>

      <div className="card">
        <h2>Send a test event</h2>
        <EventComposer />
      </div>

      <div className="card">
        <h2>Recent events</h2>
        {events.length === 0 ? (
          <p>No events yet.</p>
        ) : (
          <pre>{JSON.stringify(events, null, 2)}</pre>
        )}
      </div>
    </main>
  );
}
