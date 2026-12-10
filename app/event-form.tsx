"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function EventComposer() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(formData: FormData) {
    setPending(true);
    setMessage(null);
    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          eventType: String(formData.get("eventType") ?? "order.created"),
          payload: { source: "relay-console" },
        }),
      });
      const data = (await response.json()) as { error?: string; event?: { id: string } };
      if (!response.ok) throw new Error(data.error ?? "request failed");
      setMessage(`Created event ${data.event?.id}`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "request failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <form action={submit} style={{ display: "grid", gap: 12 }}>
      <label style={{ display: "grid", gap: 6, fontSize: 13, color: "#b9b9b2" }}>
        Event type
        <select name="eventType" defaultValue="order.created" style={{ padding: 10, borderRadius: 8, background: "#0b0c0e", color: "#e8e8e3", border: "1px solid #2a2b2e" }}>
          <option value="order.created">order.created</option>
          <option value="payment.succeeded">payment.succeeded</option>
          <option value="order.shipped">order.shipped</option>
        </select>
      </label>
      <div>
        <button type="submit" disabled={pending}>{pending ? "Sending..." : "Send event"}</button>
      </div>
      {message ? <p style={{ margin: 0, fontSize: 13 }}>{message}</p> : null}
    </form>
  );
}
