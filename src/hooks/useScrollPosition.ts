"use client";

import {
  useEffect,
  useState,
} from "react";

export type ScrollDirection =
  | "up"
  | "down"
  | "none";

export interface ScrollPosition {
  x: number;
  y: number;
  direction: ScrollDirection;
  progress: number;
  isAtTop: boolean;
  isAtBottom: boolean;
  isScrolled: boolean;
}

interface ScrollOptions {
  threshold?: number;
  directionThreshold?: number;
}

const initialPosition: ScrollPosition = {
  x: 0,
  y: 0,
  direction: "none",
  progress: 0,
  isAtTop: true,
  isAtBottom: false,
  isScrolled: false,
};

export function useScrollPosition(
  options: ScrollOptions = {}
): ScrollPosition {
  const {
    threshold = 80,
    directionThreshold = 5,
  } = options;

  const [position, setPosition] =
    useState<ScrollPosition>(
      initialPosition
    );

  useEffect(() => {
    let frameId: number | null = null;

    let previousY = Math.max(
      window.scrollY,
      0
    );

    let currentDirection: ScrollDirection =
      "none";

    function updatePosition() {
      const x = window.scrollX;

      const documentHeight =
        document.documentElement.scrollHeight;

      const viewportHeight =
        window.innerHeight;

      const maxScroll = Math.max(
        documentHeight - viewportHeight,
        0
      );

      const y = Math.min(
        Math.max(window.scrollY, 0),
        maxScroll
      );

      const difference = y - previousY;

      if (
        Math.abs(difference) >=
        directionThreshold
      ) {
        currentDirection =
          difference > 0
            ? "down"
            : "up";

        previousY = y;
      }

      const progress =
        maxScroll > 0
          ? Math.min(
              Math.max(y / maxScroll, 0),
              1
            )
          : 0;

      setPosition({
        x,
        y,
        direction: currentDirection,
        progress,
        isAtTop: y <= 5,
        isAtBottom: y >= maxScroll - 5,
        isScrolled: y >= threshold,
      });

      frameId = null;
    }

    function scheduleUpdate() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(
        updatePosition
      );
    }

    scheduleUpdate();

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    resizeObserver?.observe(
      document.body
    );

    return () => {
      window.removeEventListener(
        "scroll",
        scheduleUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      resizeObserver?.disconnect();

      if (frameId !== null) {
        window.cancelAnimationFrame(
          frameId
        );
      }
    };
  }, [
    threshold,
    directionThreshold,
  ]);

  return position;
}

export default useScrollPosition;