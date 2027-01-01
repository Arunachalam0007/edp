"use client";
import { useState } from "react";
import { Answer, Hear } from "@/components/Answer";
import { Marks } from "@/components/Feedback";
import { SOUND_SETS } from "@/content/sounds";
import { finishOne, today, update, usePracticeTime, useProgress } from "@/lib/store";
import { align } from "@/lib/text";

export default function Sounds() {
  const { t } = useProgress();
  usePracticeTime();
  const [id, setId] = useState(SOUND_SETS[0].id);
  const set = SOUND_SETS.find((s) => s.id === id)!;
  return <div className="narrow"><h1>{t("Sounds", "உச்சரிப்பு")}</h1>
    <div className="row" role="group" aria-label={t("Sounds", "ஒலிகள்")}>{SOUND_SETS.map((s) => <button key={s.id} className={s.id === id ? "main" : "quiet"} aria-pressed={s.id === id} onClick={() => setId(s.id)}>{s.title}</button>)}</div>
    <section className="card"><p>{t(set.tip, set.tipTa)}</p>{set.pairs.map(([a, b]) => <div className="pair" key={a}><span className="model" lang="en">{a} · {b}</span><Hear text={`${a}. ${b}.`} slow /></div>)}</section>
    {set.lines.map((line) => <Line key={line} line={line} onDone={() => { update((p) => ({ ...p, sounds: { ...p.sounds, [set.id]: today() } })); finishOne(); }} />)}
    <p className="muted">{t("This shows which words your browser's speech recognition understood. It is a useful clue, not an exact pronunciation score.", "உங்கள் உலாவியின் பேச்சு அறிதலுக்குப் புரிந்த சொற்களை இது காட்டுகிறது. இது ஒரு குறிப்பு, துல்லியமான மதிப்பெண் அல்ல.")}</p></div>;
}
function Line({ line, onDone }: { line: string; onDone: () => void }) {
  const { t } = useProgress();
  const [said, setSaid] = useState<string | null>(null);
  return <section className="card"><p className="prompt" lang="en">{line}</p><div className="row"><Hear text={line} /><Hear text={line} slow /></div>
    <Answer label={t("Read it aloud", "சத்தமாகப் படியுங்கள்")} button={t("Check", "சரிபார்")} onSend={(x) => { setSaid(x); onDone(); }} />
    {said && <div className="result" role="status"><Marks marks={align(line, said).marks} /><p className="muted">{t("Heard:", "கேட்டது:")} <span lang="en">{said}</span></p></div>}</section>;
}
