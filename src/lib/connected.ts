"use client";
import { useEffect, useState } from "react";

type Status = { connected: boolean; voice: boolean };
const OFF: Status = { connected: false, voice: false };
let asked: Promise<Status> | null = null;
const ask = () => (asked ??= fetch("/api/tutor").then((r) => r.json()).then((d) => ({ connected: !!d.connected, voice: !!d.voice })).catch(() => { asked = null; return OFF; }));

function useStatus() {
  const [s, set] = useState<Status | null>(null);
  useEffect(() => { let live = true; void ask().then((x) => { if (live) set(x); }); return () => { live = false; }; }, []);
  return s;
}
/** null while checking. False means the site owner has not added an AI key yet. */
export const useTutorConnected = () => useStatus()?.connected ?? null;
/** True when the server can turn speech into text, including Tamil mixed with English. */
export const useServerVoice = () => useStatus()?.voice ?? false;
