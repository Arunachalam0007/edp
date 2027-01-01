"use client";
import Link from "next/link";
import { Kolam } from "@/components/Kolam";
import { LevelPicker } from "@/components/LevelPicker";
import { LESSONS, LEVEL_NAMES, LEVELS } from "@/content/lessons";
import { dueCards, streak } from "@/lib/progress";
import { today, useProgress } from "@/lib/store";

export default function Home() {
  const { p, t } = useProgress();
  const day = today();
  const done = LESSONS.map((l) => !!p.lessons[l.id]);
  const count = done.filter(Boolean).length;
  const from = LESSONS.findIndex((l) => l.level === (p.level ?? 1));
  const after = LESSONS.findIndex((l, i) => i >= from && !done[i]);
  const next = after >= 0 ? after : done.indexOf(false);
  const due = dueCards(p, day).length;
  const run = streak(p, day);
  const lesson = LESSONS[next];
  return <>
    <section className="hero">
      <div className="stack">
        {!p.level ? <>
          <h1>{t("You know more English than you speak. Let's use it.", "உங்களுக்கு ஆங்கிலம் தெரியும். இனி பேசலாம்.")}</h1>
          <p className="muted">{t("A few short sentences will find your starting point. Everything here is free and open.", "சில சிறிய வாக்கியங்கள் உங்கள் தொடக்கத்தைக் காட்டும். இங்கே எல்லாமே இலவசம்.")}</p>
          <Link className="main" href="/start">{t("Find my starting point", "என் தொடக்கத்தைக் கண்டுபிடி")}</Link>
        </> : lesson ? <>
          <p className="muted">{p.name ? t(`Hello ${p.name}, here is your next lesson`, `வணக்கம் ${p.name}, உங்கள் அடுத்த பாடம்`) : t("Your next lesson", "உங்கள் அடுத்த பாடம்")}</p>
          <h1>{t(lesson.title, lesson.titleTa)}</h1>
          <p lang="en">{lesson.pattern}</p>
          <Link className="main" href={`/lesson/${lesson.id}`}>{t("Start the lesson", "பாடத்தைத் தொடங்கு")}</Link>
        </> : <>
          <h1>{t("Your kolam is complete.", "உங்கள் கோலம் முழுமையடைந்தது.")}</h1>
          <Link className="main" href="/certificate">{t("See your certificate", "சான்றிதழைப் பாருங்கள்")}</Link>
        </>}
        {p.level && <p className="facts"><span>{t(`${run} day streak`, `தொடர்ந்து ${run} நாள்`)}</span><span>{t(`${count} of ${LESSONS.length} lessons`, `${LESSONS.length}-இல் ${count} பாடங்கள்`)}</span></p>}
      </div>
      <Kolam done={done} next={next} label={t(`Kolam with ${count} of ${LESSONS.length} loops drawn, one for each finished lesson`, `${LESSONS.length}-இல் ${count} வளைவுகள் வரைந்த கோலம்`)} />
    </section>
    {due > 0 && <section className="level"><Link className="item" href="/review"><h2>{t(`${due} to review today`, `இன்று ${due} மறுபயிற்சி`)}</h2><p className="muted">{t("Lines you missed before, back at the right time.", "முன்பு தவறவிட்ட வரிகள், சரியான நேரத்தில் மீண்டும்.")}</p></Link></section>}
    <section className="level"><h2>{t("Your level", "உங்கள் நிலை")}</h2><LevelPicker /></section>
    {[...LEVELS].sort((a, b) => Number(b === p.level) - Number(a === p.level)).map((lv) => (
      <section className="level" key={lv}>
        <h2>{t(LEVEL_NAMES[lv].en, LEVEL_NAMES[lv].ta)}</h2>
        <ul className="list">{LESSONS.filter((l) => l.level === lv).map((l) => (
          <li key={l.id}><Link className="item" href={`/lesson/${l.id}`}><h3>{t(l.title, l.titleTa)}</h3><p className="muted" lang="en">{l.pattern}</p>{p.lessons[l.id] && <p className="done">{t("Finished", "முடிந்தது")}</p>}</Link></li>
        ))}</ul>
      </section>
    ))}
  </>;
}
