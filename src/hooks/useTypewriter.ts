import { useEffect, useState } from "react";

const TYPING_DELAY = 70;

// Returns how many steps are typed so far. `pauses` holds longer delays, by step.
export const useTypewriter = (
  stepCount: number,
  pauses: Record<number, number>
) => {
  const [typedSteps, setTypedSteps] = useState(1);

  useEffect(() => {
    if (typedSteps >= stepCount) return;
    const timer = setTimeout(
      () => setTypedSteps(typedSteps + 1),
      pauses[typedSteps] ?? TYPING_DELAY
    );
    return () => clearTimeout(timer);
  }, [typedSteps, stepCount, pauses]);

  return typedSteps;
};
