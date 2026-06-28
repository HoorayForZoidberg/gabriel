"use client";

import { useEffect, useState } from "react";

const KEY = "gabriel:name";

/** Remembers the player's display name in localStorage across pages/visits. */
export function useDisplayName(): [string, (name: string) => void] {
  const [name, setName] = useState("");

  useEffect(() => {
    setName(localStorage.getItem(KEY) ?? "");
  }, []);

  const update = (next: string) => {
    setName(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // ignore storage failures (private mode, etc.)
    }
  };

  return [name, update];
}
