import { useEffect, useState } from "react";

type EventRow = {
  id: string;
  eventType: string;
  payload: Record<string, unknown>;
  createdAt: string;
};

type Health = { ok: boolean; database: string };

export function App() {
  const [health, setHealth] = useState<Health | null>(null);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [eventType, setEventType] = useState("order.created");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function refresh() {
    const [healthResponse, eventsResponse] = await Promise.all([
      fetch("/api/health"),
      fetch("/api/events"),
    ]);
    setHealth((await healthResponse.json()) as Health);
    const data = (await eventsResponse.json()) as { events: EventRow[] };
    setEvents(data.events);
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function submit(formEvent: React.FormEvent<HTMLFormElement>) {
    formEvent.preventDefault();
    setPending(true);
    setMessage(null);
    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          eventType,
          payload: { source: "relay-console" },
        }),
      });
      const data = (await response.json()) as { error?: string; event?: EventRow };
      if (!response.ok) throw new Error(data.error ?? "request failed");
      setMessage(`Created event ${data.event?.id}`);
      await refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "request failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <main>
      <div className="status">
        <span className={health?.database === "up" ? "dot" : "dot down"} />
        Neon Postgres: {health?.database ?? "checking"}
      </div>
      <h1>Relay</h1>
      <p>Reliable webhook delivery. This scaffold proves the Neon wiring, then grows into the event pipeline.</p>

      <section className="card">
        <h2>Send a test event</h2>
        <form onSubmit={submit}>
          <label>
            Event type
            <select value={eventType} onChange={(event) => setEventType(event.target.value)}>
              <option value="order.created">order.created</option>
              <option value="payment.succeeded">payment.succeeded</option>
              <option value="order.shipped">order.shipped</option>
            </select>
          </label>
          <button type="submit" disabled={pending}>
            {pending ? "Sending..." : "Send event"}
          </button>
          {message ? <p className="message">{message}</p> : null}
        </form>
      </section>

      <section className="card">
        <h2>Recent events</h2>
        {events.length === 0 ? <p>No events yet.</p> : <pre>{JSON.stringify(events, null, 2)}</pre>}
      </section>
    </main>
  );
}
