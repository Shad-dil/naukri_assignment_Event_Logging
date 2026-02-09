import { EventType } from "../events/EventTypes";

type ContextMenuGuardOptions = {
  onViolation: (eventType: EventType) => void;
  target?: HTMLElement | Document;
};

export function RightClickGuard({
  onViolation,
  target = document,
}: ContextMenuGuardOptions) {
  function handler(e: Event) {
    e.preventDefault();
    onViolation(EventType.RIGHT_CLICK_ATTEMPT);
  }

  target.addEventListener("contextmenu", handler);

  return () => {
    target.removeEventListener("contextmenu", handler);
  };
}
