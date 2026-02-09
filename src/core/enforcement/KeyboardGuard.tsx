import { EventType } from "../events/EventTypes";

type KeyboardGuardOptions = {
  onViolation: (eventType: EventType) => void;
};

export function attachKeyboardGuard({ onViolation }: KeyboardGuardOptions) {
  function handler(e: KeyboardEvent) {
    const isMac = navigator.platform.toUpperCase().includes("MAC");
    const modifierKey = isMac ? e.metaKey : e.ctrlKey;

    if (!modifierKey) return;

    const key = e.key.toLowerCase();

    if (key === "c") {
      e.preventDefault();
      onViolation(EventType.COPY_ATTEMPT);
    }

    if (key === "v") {
      e.preventDefault();
      onViolation(EventType.PASTE_ATTEMPT);
    }

    if (key === "x") {
      e.preventDefault();
      onViolation(EventType.CUT_ATTEMPT);
    }
  }

  document.addEventListener("keydown", handler);

  return () => {
    document.removeEventListener("keydown", handler);
  };
}
