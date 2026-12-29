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

/**
 * Animation-frame scheduler for decorative canvases: only runs while the element is
 * on screen and the tab is visible, so off-screen backgrounds cost nothing.
 */
export function createScheduler(el: Element) {
  let visible = false;
  let stopped = false;
  let handle = 0;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(el);
  return {
    request(cb: (time: number) => void) {
      const tick = (time: number) => {
        if (stopped) return;
        if (visible && !document.hidden) cb(time);
        else handle = requestAnimationFrame(tick);
      };
      handle = requestAnimationFrame(tick);
    },
    stop() {
      stopped = true;
      cancelAnimationFrame(handle);
      io.disconnect();
    },
  };
}
