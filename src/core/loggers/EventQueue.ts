import type { SecureEvent } from "../events/EventSchema";
import { loadEvents, saveEvents } from "./FInalLogger";

let locked = false;
let queue: SecureEvent[] = loadEvents();

export function enqueueEvent(event: SecureEvent) {
  if (locked) return;
  queue.push(event);
  saveEvents(queue);
}

export function getQueuedEvents() {
  return [...queue];
}

export function lockQueue() {
  locked = true;
}

export function clearQueue() {
  queue = [];
  saveEvents(queue);
}
