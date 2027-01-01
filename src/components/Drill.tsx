"use client";
import { useState } from "react";
import { Answer, Hear } from "./Answer";
import { Marks } from "./Feedback";
import { useProgress } from "@/lib/store";
import { grade, shuffled, type Score } from "@/lib/text";

/** Tamil line in, English out. tiles = put the words in order; otherwise say or type it. */
export function Drill({ ta, en, cue, tiles = false, saved = true, onDone }: { ta: string; en: string[]; cue?: string; tiles?: boolean; /** Missed lines go to review. */ saved?: boolean; onDone: (right: boolean) => void }) {
  const { t } = useProgress();
  const [score, setScore] = useState<Score | null>(null);
  const [tried, setTried] = useState(false);
  const [picked, setPicked] = useState<number[]>([]);
  const bank = shuffled(en[0]);
  const check = (said: string) => { setTried(true); setScore(grade(said, en)); };
  return (
    <section className="card">
      <p className="kicker">{tiles ? t("Put the words in order", "சொற்களை வரிசைப்படுத்துங்கள்") : t("Say this in English", "இதை ஆங்கிலத்தில் சொல்லுங்கள்")}</p>
      <p className="prompt" lang="ta">{ta}</p>
      {!score && tiles && <>
        <div className="tray" aria-label={t("Your sentence", "உங்கள் வாக்கியம்")} role="group" lang="en">
          {picked.map((i) => <button key={i} className="tile" onClick={() => setPicked(picked.filter((x) => x !== i))}>{bank[i]}</button>)}
        </div>
        <div className="bank" aria-label={t("Words", "சொற்கள்")} role="group" lang="en">
          {bank.map((w, i) => <button key={i} className="tile" disabled={picked.includes(i)} onClick={() => setPicked([...picked, i])}>{w}</button>)}
        </div>
        <button className="main" disabled={picked.length !== bank.length} onClick={() => check(picked.map((i) => bank[i]).join(" "))}>{t("Check", "சரிபார்")}</button>
      </>}
      {!score && cue && <p className="muted">{t("Try using", "பயன்படுத்திப் பாருங்கள்")}: <span lang="en">{cue}</span></p>}
      {!score && !tiles && <>
        <Answer label={t("Your answer", "உங்கள் பதில்")} button={t("Check", "சரிபார்")} onSend={check} />
        <button className="quiet" onClick={() => setScore(grade("", en))}>{t("Show me the answer", "விடையைக் காட்டு")}</button>
      </>}
      {score && (
        <div className={`result ${score.status}`} role="status">
          <h3>{score.status === "right" ? t("That's right", "சரி") : score.status === "close" ? t("Nearly there", "கிட்டத்தட்ட சரி") : t("Here is one way to say it", "இப்படிச் சொல்லலாம்")}</h3>
          {score.status === "close" ? <><p>{t("Look at the underlined words.", "அடிக்கோடிட்ட சொற்களைப் பாருங்கள்.")}</p><Marks marks={score.marks} /></> : null}
          <p className="model" lang="en">{score.status === "wrong" ? en[0] : score.best}</p>
          {saved && score.status !== "right" && <p className="muted">{t("This line will come back in your review tomorrow.", "இந்த வரி நாளை மறுபயிற்சியில் வரும்.")}</p>}
          <div className="row"><Hear text={score.status === "wrong" ? en[0] : score.best} />
            <button className="main" autoFocus onClick={() => onDone(score.status === "right")}>{t("Continue", "தொடர்க")}</button>
            {tried && !tiles && score.status !== "right" && <button className="quiet" onClick={() => onDone(true)}>{t("My answer means the same", "என் பதிலும் அதே பொருள்தான்")}</button>}</div>
        </div>
      )}
    </section>
  );
}
