"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const subscribe = () => () => {};

/**
 * Like motion's `useReducedMotion`, but returns `false` during SSR and hydration so the
 * server markup and the first client render always match. It flips to the real preference
 * immediately after hydration (and is accurate straight away on client-side navigations).
 */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return hydrated ? Boolean(reduce) : false;
}
