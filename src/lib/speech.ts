"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

type Result = { isFinal: boolean; 0: { transcript: string } };
type Recognition = {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((e: { results: ArrayLike<Result> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
};
type Ctor = new () => Recognition;
const ctor = (): Ctor | undefined => {
  const w = window as unknown as { SpeechRecognition?: Ctor; webkitSpeechRecognition?: Ctor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
export type MicError = "blocked" | "silent" | "failed" | null;

export function useMic(onText: (text: string, final: boolean) => void) {
  const supported = useSyncExternalStore(() => () => {}, () => !!ctor(), () => false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<MicError>(null);
  const rec = useRef<Recognition | null>(null);
  const cb = useRef(onText);
  useEffect(() => { cb.current = onText; });
  useEffect(() => () => rec.current?.abort(), []);

  const start = useCallback((lang: "en-IN" | "ta-IN") => {
    const C = ctor();
    if (!C) return;
    rec.current?.abort();
    window.speechSynthesis?.cancel();
    const r = new C();
    rec.current = r;
    r.lang = lang; r.interimResults = true; r.continuous = false;
    r.onresult = (e) => {
      const list = Array.from(e.results);
      cb.current(list.map((x) => x[0].transcript).join(" ").trim(), list.every((x) => x.isFinal));
    };
    r.onerror = (e) => { if (e.error !== "aborted") setError(e.error === "not-allowed" || e.error === "service-not-allowed" ? "blocked" : e.error === "no-speech" ? "silent" : "failed"); };
    r.onend = () => { if (rec.current === r) setListening(false); };
    setError(null);
    try { r.start(); setListening(true); } catch { setError("failed"); setListening(false); }
  }, []);
  const stop = useCallback(() => rec.current?.stop(), []);
  return { supported, listening, error, start, stop };
}

export function speak(text: string, lang: "en-IN" | "ta-IN" = "en-IN", rate = 0.92) {
  const s = window.speechSynthesis;
  if (!s) return;
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = rate;
  const voices = s.getVoices();
  const tag = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-");
  const voice = voices.find((v) => tag(v) === lang) ?? voices.find((v) => tag(v).startsWith(lang.slice(0, 2)));
  if (voice) u.voice = voice;
  s.speak(u);
}
