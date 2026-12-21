"use client";

import {
  useCallback,
  useSyncExternalStore,
} from "react";

export function useMediaQuery(
  query: string,
  defaultValue = false
): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQuery =
        window.matchMedia(query);

      mediaQuery.addEventListener(
        "change",
        onStoreChange
      );

      return () => {
        mediaQuery.removeEventListener(
          "change",
          onStoreChange
        );
      };
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    return window.matchMedia(query).matches;
  }, [query]);

  const getServerSnapshot = useCallback(() => {
    return defaultValue;
  }, [defaultValue]);

  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}

export function useIsMobile(): boolean {
  return useMediaQuery(
    "(width < 640px)"
  );
}

export function useIsTablet(): boolean {
  return useMediaQuery(
    "(min-width: 640px) and (width < 1024px)"
  );
}

export function useIsDesktop(): boolean {
  return useMediaQuery(
    "(min-width: 1024px)"
  );
}

export function useIsLargeDesktop(): boolean {
  return useMediaQuery(
    "(min-width: 1440px)"
  );
}

export function useIsTouchDevice(): boolean {
  return useMediaQuery(
    "(pointer: coarse)"
  );
}

export function useCanHover(): boolean {
  return useMediaQuery(
    "(hover: hover) and (pointer: fine)"
  );
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery(
    "(prefers-reduced-motion: reduce)",
    true
  );
}

export default useMediaQuery;