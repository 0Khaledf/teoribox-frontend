"use client";

import { differenceInSeconds } from "date-fns";
import { useEffect, useState } from "react";
import { useAppSelector } from "@/store/hooks";

export function useExamTimer() {
  const endAt = useAppSelector((state) => state.exam.endAt);

  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    const calculateRemaining = () => {
      if (!endAt) return 0;
      return Math.max(0, differenceInSeconds(endAt, Date.now()));
    };

    const update = () => setTimeRemaining(calculateRemaining());

    update();

    if (!endAt) return;

    let timeoutId: number | undefined;

    const schedule = () => {
      const remainingMs = Math.max(0, endAt - Date.now());

      if (remainingMs <= 0) {
        update();
        return;
      }

      // The endAt timestamp is authoritative. This timeout only refreshes UI.
      timeoutId = window.setTimeout(schedule, Math.min(1000, remainingMs));
    };

    const handleVisibilityChange = () => {
      update();
      if (document.visibilityState === "visible") schedule();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    schedule();

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [endAt]);

  return {
    timeRemaining,
    isExpired: endAt !== null && timeRemaining <= 0,
    endAt,
  };
}
