export const EventType = {
  COPY_ATTEMPT: "COPY_ATTEMPT",
  PASTE_ATTEMPT: "PASTE_ATTEMPT",
  CUT_ATTEMPT: "CUT_ATTEMPT",
  RIGHT_CLICK_ATTEMPT: "RIGHT_CLICK_ATTEMPT",
} as const;

export type EventType = (typeof EventType)[keyof typeof EventType];
