import { useCallback, useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";

const AUTO_SCROLL_INTERVAL_MS = 2200;
const EDGE_TOLERANCE_PX = 2;

interface UseCarouselOptions {
  itemSelector: string;
  autoScroll: boolean;
}

interface UseCarouselResult {
  trackRef: RefObject<HTMLDivElement | null>;
  wrapperProps: { onMouseEnter: () => void; onMouseLeave: () => void };
  scrollBy: (direction: 1 | -1) => void;
}

export function useCarousel({
  itemSelector,
  autoScroll,
}: UseCarouselOptions): UseCarouselResult {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stepTrack = useCallback(
    (direction: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const item = track.querySelector<HTMLElement>(itemSelector);
      if (!item || track.scrollWidth <= track.clientWidth + EDGE_TOLERANCE_PX) return;
      const trackStyle = getComputedStyle(track);
      const step = item.offsetWidth + (parseFloat(trackStyle.columnGap) || 0);
      const paddingLeft = parseFloat(trackStyle.paddingLeft) || 0;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - EDGE_TOLERANCE_PX;
      const atStart = track.scrollLeft <= paddingLeft + EDGE_TOLERANCE_PX;
      if (direction > 0 && atEnd) track.scrollTo({ left: 0 });
      else if (direction < 0 && atStart) track.scrollTo({ left: track.scrollWidth });
      else track.scrollBy({ left: direction * step });
    },
    [itemSelector],
  );

  const stopAutoScroll = useCallback(() => {
    if (timerRef.current === null) return;
    clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const startAutoScroll = useCallback(() => {
    stopAutoScroll();
    timerRef.current = setInterval(() => stepTrack(1), AUTO_SCROLL_INTERVAL_MS);
  }, [stepTrack, stopAutoScroll]);

  const scrollBy = useCallback(
    (direction: 1 | -1) => {
      stepTrack(direction);
      if (timerRef.current !== null) startAutoScroll();
    },
    [stepTrack, startAutoScroll],
  );

  const wrapperProps = useMemo(
    () => ({
      onMouseEnter: () => {
        if (!autoScroll || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        startAutoScroll();
      },
      onMouseLeave: stopAutoScroll,
    }),
    [autoScroll, startAutoScroll, stopAutoScroll],
  );

  useEffect(() => stopAutoScroll, [stopAutoScroll]);

  useEffect(() => {
    if (!autoScroll) stopAutoScroll();
  }, [autoScroll, stopAutoScroll]);

  return { trackRef, wrapperProps, scrollBy };
}
