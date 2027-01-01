"use client";
import { useEffect, useState } from "react";
/** null while checking. False means the site owner has not added an AI key yet. */
export function useTutorConnected() {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => { fetch("/api/tutor").then((r) => r.json()).then((d) => setOn(!!d.connected)).catch(() => setOn(false)); }, []);
  return on;
}
