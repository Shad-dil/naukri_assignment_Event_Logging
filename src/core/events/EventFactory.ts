import { getBrowserMeta } from "../utils/BrowserMeta";
import type { SecureEvent } from "./EventSchema";

export function createEvent(
  eventType: string,
  attemptId: string,
  questionId?: string,
): SecureEvent {
  return {
    eventId: crypto.randomUUID(),
    eventType,
    timestamp: Date.now(),
    attemptId,
    questionId,
    metadata: {
      ...getBrowserMeta(),
      focusState: document.hasFocus() ? "focused" : "blurred",
    },
  };
}
