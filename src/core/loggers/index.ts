import { createEvent } from "../events/EventFactory";
import {
  clearQueue,
  enqueueEvent,
  getQueuedEvents,
  lockQueue,
} from "./EventQueue";
import { sendBatch } from "./Sender";

export function logEvent(
  eventType: string,
  attemptId: string,
  questionId?: string,
) {
  const event = createEvent(eventType, attemptId, questionId);
  enqueueEvent(event);
}

export async function flushEvents() {
  const events = getQueuedEvents();
  if (!events.length) return;
  await sendBatch(events);
  clearQueue();
}

export function finalizeAttempt() {
  lockQueue();
}
