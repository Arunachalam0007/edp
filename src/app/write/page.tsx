"use client";
import { useState } from "react";
import { Answer, Hear } from "@/components/Answer";
import { Slips } from "@/components/Feedback";
import { NotConnected } from "@/components/NotConnected";
import { useTutorConnected } from "@/lib/connected";
import { finishOne, useProgress } from "@/lib/store";
import { askTutor, type TutorReply } from "@/lib/tutor";

export default function Write() {
  const { p, t } = useProgress();
  const on = useTutorConnected();
  const [out, setOut] = useState<TutorReply | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const send = async (text: string) => {
    setState("busy"); setCopied(false);
    try { setOut(await askTutor({ mode: "write", level: p.level ?? 1, messages: [{ role: "user", text }] })); finishOne(); setState("idle"); } catch { setState("error"); }
  };
  return <div className="narrow"><div><h1>{t("Writing help", "எழுத உதவி")}</h1><p>{t("Say what you want to write, in Tamil or English. You get a message that is ready to send.", "எழுத வேண்டியதைத் தமிழிலோ ஆங்கிலத்திலோ சொல்லுங்கள். அனுப்பத் தயாரான செய்தி கிடைக்கும்.")}</p></div>
    {on === null ? <p className="muted" role="status">…</p> : !on ? <NotConnected /> : <>
      <Answer long tamil label={t("Your idea", "உங்கள் கருத்து")} button={state === "busy" ? t("Writing…", "எழுதுகிறது…") : t("Write it", "எழுது")} busy={state === "busy"} onSend={send} />
      {state === "error" && <p className="note" role="alert">{t("That did not work. Wait a moment and send it again.", "வேலை செய்யவில்லை. சிறிது நேரம் கழித்து மீண்டும் அனுப்புங்கள்.")}</p>}
      {out && <section className="card" role="status"><p lang="en" style={{ whiteSpace: "pre-wrap" }}>{out.reply}</p><p className="muted" lang="ta">{out.reply_ta}</p>
        <div className="row"><button className="main" onClick={() => navigator.clipboard.writeText(out.reply).then(() => setCopied(true), () => setCopied(false))}>{copied ? t("Copied", "நகலெடுக்கப்பட்டது") : t("Copy", "நகலெடு")}</button><Hear text={out.reply} /></div>
        <Slips slips={out.corrections.map((f) => ({ said: f.said, better: f.better, why: f.why, whyTa: f.why_ta }))} /></section>}
    </>}</div>;
}
