import { EventType } from "@/core/events/EventTypes";
import { toast } from "react-toastify";

export function useKeyBoardToast() {
  function show(eventType: EventType) {
    const messages: Record<EventType, string> = {
      [EventType.COPY_ATTEMPT]: "Copy action is disabled during the test.",
      [EventType.PASTE_ATTEMPT]: "Paste action is disabled during the test.",
      [EventType.CUT_ATTEMPT]: "Cut action is disabled during the test.",
      [EventType.RIGHT_CLICK_ATTEMPT]:
        "Right-click action is disabled during the test.",
    };

    toast.error(`Action Restricted: ${messages[eventType]}`);
  }

  return { show };
}
