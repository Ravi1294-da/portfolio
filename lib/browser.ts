"use client";
import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/** true on narrow screens. Always false during server render/hydration, then the real value. Read once, like before. */
export function useIsMobile(): boolean {
  return useSyncExternalStore(noSubscribe, () => window.innerWidth < 768, () => false);
}

/** Current "YYYY-MM" in the visitor's browser. null during server render/hydration, so there is no mismatch. */
export function useBrowserYearMonth(): string | null {
  return useSyncExternalStore(
    noSubscribe,
    () => {
      const now = new Date();
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    },
    () => null
  );
}
