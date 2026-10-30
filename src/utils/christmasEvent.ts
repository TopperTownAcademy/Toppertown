"use client";

import { useState, useEffect } from "react";

/**
 * Christmas Competitions 2026 End Date:
 * Concludes automatically after Christmas Day (December 26, 2026 00:00:00 Local/IST Time).
 */
export const CHRISTMAS_EVENT_EXPIRATION_DATE = new Date("2026-12-26T00:00:00");

/**
 * Checks whether the Christmas Event is currently active.
 */
export function isChristmasEventActive(): boolean {
  return new Date() < CHRISTMAS_EVENT_EXPIRATION_DATE;
}

/**
 * React hook that returns whether the Christmas Event is active.
 * Handles client-side mounting safely to prevent hydration mismatches.
 */
export function useIsChristmasEventActive(): boolean {
  const [isActive, setIsActive] = useState<boolean>(true);

  useEffect(() => {
    setIsActive(isChristmasEventActive());
  }, []);

  return isActive;
}

