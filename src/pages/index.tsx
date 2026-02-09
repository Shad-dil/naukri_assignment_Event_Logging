import { useMemo } from "react";

import SecureTestWrapper from "@/_components/SecureTestWrapper";
import TestLayout from "@/_components/TestLayout";

export default function Index() {
  const attemptId = useMemo(() => crypto.randomUUID(), []);

  return (
    <SecureTestWrapper attemptId={attemptId}>
      <TestLayout />
    </SecureTestWrapper>
  );
}
