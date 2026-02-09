import type { SecureEvent } from "../events/EventSchema";

const STORAGE_KEY = "secure_test_events";

export function loadEvents(): SecureEvent[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveEvents(events: SecureEvent[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export function clearEvents() {
  localStorage.removeItem(STORAGE_KEY);
}
