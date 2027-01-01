"use client";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { dayKey, EMPTY, logDay, parseProgress, type Progress } from "./progress";

const KEY = "pesalaam.progress";
let state: Progress = EMPTY;
let loaded = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function read(): Progress {
  if (!loaded) {
    loaded = true;
    try { state = parseProgress(localStorage.getItem(KEY)); } catch { /* storage blocked: keep in memory */ }
  }
  return state;
}
function subscribe(f: () => void) {
  subs.add(f);
  // Another tab saved: take its copy, so neither tab overwrites the other.
  const onStorage = (e: StorageEvent) => { if (e.key === KEY || e.key === null) { state = parseProgress(e.key ? e.newValue : null); emit(); } };
  window.addEventListener("storage", onStorage);
  return () => { subs.delete(f); window.removeEventListener("storage", onStorage); };
}
export function update(fn: (p: Progress) => Progress) {
  state = fn(read());
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* full or blocked */ }
  emit();
}
export const today = () => dayKey(new Date());
const noop = () => () => {};

export function useProgress() {
  const p = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(noop, () => true, () => false);
  const t = useCallback((en: string, ta: string) => (p.lang === "ta" ? ta : en), [p.lang]);
  return { p, ready, t };
}
/** Counts practice time only while the page is visible. */
export function usePracticeTime() {
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) update((p) => logDay(p, today(), { seconds: 10 })); }, 10_000);
    return () => clearInterval(id);
  }, []);
}
export const finishOne = () => update((p) => logDay(p, today(), { done: 1 }));
