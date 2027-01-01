"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Answer, Hear } from "@/components/Answer";
import { Drill } from "@/components/Drill";
import { Slips } from "@/components/Feedback";
import { LESSONS, type Lesson, type Question } from "@/content/lessons";
import { useTutorConnected } from "@/lib/connected";
import { findSlips } from "@/lib/mistakes";
import { addCard } from "@/lib/progress";
import { finishOne, today, update, usePracticeTime, useProgress } from "@/lib/store";
import { words } from "@/lib/text";
import { askTutor, type TutorReply } from "@/lib/tutor";

export default function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const { t } = useProgress();
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) return <div className="narrow"><h1>{t("This lesson does not exist.", "இந்தப் பாடம் இல்லை.")}</h1><p><Link href="/">{t("Back to the path", "பாதைக்குத் திரும்பு")}</Link></p></div>;
  return <Run key={lesson.id} lesson={lesson} />;
}

function Run({ lesson }: { lesson: Lesson }) {
  const { t } = useProgress();
  usePracticeTime();
  const [step, setStep] = useState(0);
  const drills = lesson.drills.length;
  const talkAt = 1 + drills, topicAt = talkAt + lesson.questions.length, endAt = topicAt + 1;
  const next = () => { setStep((s) => s + 1); window.scrollTo({ top: 0 }); };
  const finish = () => { update((p) => ({ ...p, lessons: { ...p.lessons, [lesson.id]: today() } })); finishOne(); next(); };
  const phase = step === 0 ? 0 : step < talkAt ? 1 : step < topicAt ? 2 : 3;
  const names = [t("Notice the pattern", "அமைப்பைக் கவனியுங்கள்"), t("Build sentences", "வாக்கியம் அமைத்துப் பாருங்கள்"), t("Answer questions", "கேள்விக்குப் பதில்"), t("Speak freely", "தாராளமாகப் பேசுங்கள்")];
  return (
    <div className="narrow">
      <div><p className="kicker">{step < endAt ? names[phase] : t("Lesson finished", "பாடம் முடிந்தது")}</p><h1>{t(lesson.title, lesson.titleTa)}</h1></div>
      <ol className="steps" aria-hidden>{names.map((n, i) => <li key={n} className={i <= phase ? "on" : ""} />)}</ol>
      {step === 0 && <section className="card">
        <p className="prompt" lang="en">{lesson.pattern}</p><p>{t(lesson.explain, lesson.explainTa)}</p>
        {lesson.examples.map((e) => <div key={e.en}><p className="model" lang="en">{e.en}</p><p className="muted" lang="ta">{e.ta}</p><Hear text={e.en} /></div>)}
        <button className="main" onClick={next}>{t("Try it", "முயன்று பாருங்கள்")}</button>
      </section>}
      {step > 0 && step < talkAt && <Drill key={step} {...lesson.drills[step - 1]} tiles={step <= (lesson.level === 4 ? 1 : 2)}
        onDone={(ok) => { if (!ok) { const d = lesson.drills[step - 1]; update((p) => addCard(p, { id: `${lesson.id}-${step}`, ta: d.ta, en: d.en, kind: "line" }, today())); } next(); }} />}
      {step >= talkAt && step < topicAt && <Ask key={step} q={lesson.questions[step - talkAt]} onDone={next} />}
      {step === topicAt && <Topic lesson={lesson} onDone={finish} />}
      {step === endAt && <section className="card" role="status">
        <p className="prompt">{t("One more loop in your kolam.", "உங்கள் கோலத்தில் இன்னொரு வளைவு.")}</p>
        <p>{t("Say one sentence from today's lesson to a real person before you sleep.", "தூங்குவதற்கு முன் இன்றைய வாக்கியம் ஒன்றை யாரிடமாவது சொல்லுங்கள்.")}</p>
        <div className="row"><Link className="main" href="/">{t("Back to the path", "பாதைக்குத் திரும்பு")}</Link><Link className="quiet" href="/practice">{t("Try a role-play", "உரையாடல் பயிற்சி")}</Link></div>
      </section>}
    </div>
  );
}

function Ask({ q, onDone }: { q: Question; onDone: () => void }) {
  const { t } = useProgress();
  const [said, setSaid] = useState("");
  return <section className="card">
    <p className="prompt" lang="en">{q.en}</p><p className="muted" lang="ta">{q.ta}</p><Hear text={q.en} />
    {!said ? <><p>{t("Start like this:", "இப்படித் தொடங்குங்கள்:")} <span lang="en">{q.starter}</span></p><Answer label={t("Your answer", "உங்கள் பதில்")} button={t("Done", "முடிந்தது")} onSend={setSaid} /></>
      : <Look said={said} sample={q.sample} onDone={onDone} onAgain={() => setSaid("")} />}
  </section>;
}

function Look({ said, sample, onDone, onAgain }: { said: string; sample?: string; onDone: () => void; onAgain: () => void }) {
  const { t } = useProgress();
  const slips = findSlips(said);
  return <div className="result" role="status">
    <p className="muted">{t("You said", "நீங்கள் சொன்னது")}</p><p lang="en">{said}</p>
    {slips.length > 0 && <Slips slips={slips} />}
    {sample && <><p className="muted">{t("Another way to answer. Compare it with yours.", "இப்படியும் சொல்லலாம். உங்கள் பதிலுடன் ஒப்பிடுங்கள்.")}</p><p className="model" lang="en">{sample}</p></>}
    <div className="row">{sample && <Hear text={sample} />}<button className="quiet" onClick={onAgain}>{t("Say it again", "மீண்டும் சொல்கிறேன்")}</button><button className="main" onClick={onDone}>{t("Continue", "தொடர்க")}</button></div>
  </div>;
}

function Topic({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const { t } = useProgress();
  const [said, setSaid] = useState<string[]>([]);
  const on = useTutorConnected();
  const [note, setNote] = useState<TutorReply | "busy" | "error" | null>(null);
  const ask = async () => {
    setNote("busy");
    try { setNote(await askTutor({ mode: "feedback", level: lesson.level, messages: [{ role: "user", text: `Topic: ${lesson.topic.en}\n\n${said.join(" ")}`.slice(0, 1500) }] })); } catch { setNote("error"); }
  };
  const total = said.reduce((n, s) => n + words(s).length, 0);
  return <section className="card">
    <p className="prompt">{t(lesson.topic.en, lesson.topic.ta)}</p>
    <p>{t("Don't stop to fix mistakes. Keep going, a few sentences at a time. You can talk about:", "தவறுகளைத் திருத்த நிற்க வேண்டாம். சில வாக்கியங்களாகத் தொடர்ந்து பேசுங்கள். இவற்றைப் பற்றிப் பேசலாம்:")}</p>
    <ul className="badges" lang="en">{lesson.topic.points.map((x) => <li key={x}>{x}</li>)}</ul>
    {said.map((s, i) => <p key={i} lang="en">{s}</p>)}
    <Answer label={said.length ? t("Say more", "இன்னும் சொல்லுங்கள்") : t("Your turn", "உங்கள் முறை")} button={t("Add", "சேர்")} onSend={(x) => setSaid([...said, x])} />
    {said.length > 0 && <div className="result" role="status"><p>{t(`You have used ${total} words.`, `${total} சொற்கள் பேசியுள்ளீர்கள்.`)}</p><Slips slips={findSlips(said.join(". "))} />
      {on && (note === null || note === "error") && <button className="quiet" onClick={() => void ask()}>{t("Ask the AI tutor for feedback", "AI ஆசிரியரிடம் கருத்துக் கேள்")}</button>}
      {note === "busy" && <p className="muted">…</p>}
      {note === "error" && <p className="note">{t("The tutor did not answer. You can try again.", "ஆசிரியரிடமிருந்து பதில் வரவில்லை. மீண்டும் முயலலாம்.")}</p>}
      {note && typeof note === "object" && <><p lang="en">{note.reply}</p><p lang="ta">{note.reply_ta}</p><Slips slips={note.corrections.map((f) => ({ said: f.said, better: f.better, why: f.why, whyTa: f.why_ta }))} /></>}
      <button className="main" onClick={onDone}>{t("Finish the lesson", "பாடத்தை முடி")}</button></div>}
    {!said.length && <button className="quiet" onClick={onDone}>{t("Finish without speaking", "பேசாமல் முடி")}</button>}
  </section>;
}
