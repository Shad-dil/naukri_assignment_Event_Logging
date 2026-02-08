import { attachKeyboardGuard } from "@/core/enforcement/KeyboardGuard";
import { RightClickGuard } from "@/core/enforcement/RightClickGuard";
import type { EventType } from "@/core/events/EventTypes";
import { logEvent } from "@/core/loggers";
import { useKeyBoardToast } from "@/hooks/UseKeyboardToast";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  attemptId: string;
  children: ReactNode;
};

export default function SecureTestWrapper({ attemptId, children }: Props) {
  const { show } = useKeyBoardToast();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const detachKeyboard = attachKeyboardGuard({
      onViolation: (eventType: EventType) => {
        show(eventType);
        logEvent(eventType, attemptId);
      },
    });

    const detachContextMenu = RightClickGuard({
      onViolation: (eventType: EventType) => {
        show(eventType);
        logEvent(eventType, attemptId);
      },
      target: rootRef.current || document,
    });

    return () => {
      detachKeyboard();
      detachContextMenu();
    };
  }, [attemptId, show]);

  return (
    <div
      id="secure-test-root"
      data-attempt-id={attemptId}
      className="
        min-h-screen
        w-full
        bg-muted
        flex
        justify-center
        items-start
        p-6
      "
    >
      {children}
    </div>
  );
}
