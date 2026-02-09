import type { SecureEvent } from "../events/EventSchema";

export async function sendBatch(events: SecureEvent[]) {
  // Mock API call
  await new Promise((res) => setTimeout(res, 500));

  console.log("📤 Sent events to backend:", events);
}
