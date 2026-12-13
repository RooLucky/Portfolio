"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * The current year, read in the browser. Reading the date during prerendering
 * is not allowed with cacheComponents, so the server renders a fallback year
 * and the browser swaps in the real one.
 */
export function CurrentYear() {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
}
