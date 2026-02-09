export type SecureEvent = {
  eventId: string;
  eventType: string;
  timestamp: number;
  attemptId: string;
  questionId?: string;
  metadata: {
    userAgent: string;
    platform: string;
    focusState: "focused" | "blurred";
  };
};
