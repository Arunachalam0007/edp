"use client";
import { useEffect, useRef, useState } from "react";
import { Answer, Hear } from "./Answer";
import { Slips } from "./Feedback";
import { finishOne, useProgress } from "@/lib/store";
import { askTutor, type TutorReply } from "@/lib/tutor";

type Line = { role: "user" | "assistant"; text: string; ta?: string; fix?: TutorReply["corrections"] };

/** Live conversation with the AI tutor, free or inside a role-play scene. */
export function Chat({ mode, scene, opening, openingTa, onTurn }: { mode: "talk" | "roleplay"; scene?: string; opening: string; openingTa: string; onTurn?: (n: number) => void }) {
  const { p, t } = useProgress();
  const [lines, setLines] = useState<Line[]>([{ role: "assistant", text: opening, ta: openingTa }]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { if (lines.length > 1) end.current?.scrollIntoView({ block: "nearest" }); }, [lines, busy]);

  const ask = async (all: Line[]) => {
    setBusy(true); setError(null);
    try {
      const r = await askTutor({ mode, scene, level: p.level ?? 1, messages: all.slice(-23).map(({ role, text }) => ({ role, text: text.slice(0, 1500) })) });
      setLines([...all, { role: "assistant", text: r.reply, ta: r.reply_ta, fix: r.corrections }]);
      finishOne();
      onTurn?.(all.filter((l) => l.role === "user").length);
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  const send = (text: string) => { const all: Line[] = [...lines, { role: "user", text }]; setLines(all); void ask(all); };
  const waiting = lines.at(-1)?.role === "user";
  return <>
    <ul className="chat" aria-live="polite">{lines.map((l, i) => <li key={i} className={l.role === "user" ? "me" : "them"}>
      {l.fix && l.fix.length > 0 && <Slips slips={l.fix.map((f) => ({ said: f.said, better: f.better, why: f.why, whyTa: f.why_ta }))} />}
      <p>{l.text}</p>{l.ta && <p className="muted" lang="ta">{l.ta}</p>}{l.role === "assistant" && <Hear text={l.text} />}
    </li>)}{busy && <li className="them"><p className="muted">{t("Thendral is thinking…", "தென்றல் யோசிக்கிறார்…")}</p></li>}</ul>
    {error && <div className="result close" role="alert"><p>{error === "busy" ? t("Too many messages just now. Wait a minute and try again.", "இப்போது அதிகச் செய்திகள். ஒரு நிமிடம் கழித்து முயலுங்கள்.") : t("The tutor did not answer. Check your internet and try again.", "ஆசிரியரிடமிருந்து பதில் வரவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.")}</p><button className="quiet" onClick={() => void ask(lines)}>{t("Try again", "மீண்டும் முயல்க")}</button></div>}
    <div ref={end} /><Answer tamil label={t("English, Tamil or a mix", "ஆங்கிலம், தமிழ் அல்லது இரண்டும்")} button={t("Send", "அனுப்பு")} busy={busy || (waiting && !!error)} onSend={send} />
  </>;
}
