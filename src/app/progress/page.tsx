"use client";
import Link from "next/link";
import { useState } from "react";
import { LESSONS, LEVEL_NAMES, LEVELS } from "@/content/lessons";
import { badges, EMPTY, lastDays, streak } from "@/lib/progress";
import { today, update, useProgress } from "@/lib/store";

export default function ProgressPage() {
  const { p, t } = useProgress();
  const [sure, setSure] = useState(false);
  const day = today();
  const week = lastDays(p, day);
  const mins = (s: number) => Math.round(s / 60);
  const top = Math.max(600, ...week.map((d) => d.seconds));
  const total = week.reduce((s, d) => s + d.seconds, 0);
  const active = week.filter((d) => d.done > 0).length;
  const earned = LEVELS.some((l) => LESSONS.every((x) => x.level !== l || p.lessons[x.id]));
  const name = (k: string) => new Intl.DateTimeFormat(p.lang === "ta" ? "ta-IN" : "en-IN", { weekday: "short" }).format(new Date(`${k}T12:00:00`));
  return <div className="narrow"><h1>{t("Progress", "முன்னேற்றம்")}</h1>
    <section className="card"><h2>{t("Your last seven days", "கடந்த ஏழு நாட்கள்")}</h2>
      <p>{active ? t(`You practised on ${active} of 7 days, for ${mins(total)} minutes. Your streak is ${streak(p, day)}.`, `7 நாட்களில் ${active} நாள், மொத்தம் ${mins(total)} நிமிடம் பயிற்சி செய்தீர்கள். தொடர்ச்சி: ${streak(p, day)} நாள்.`) : t("Finish one lesson or role-play and your week will start to fill.", "ஒரு பாடம் அல்லது உரையாடலை முடித்தால் உங்கள் வாரம் இங்கே தெரியும்.")}</p>
      <ol className="week">{week.map((d) => <li key={d.key}><div className="bar"><i style={{ height: `${(d.seconds / top) * 100}%` }} /></div><small>{name(d.key)}</small><small>{mins(d.seconds)} {t("min", "நிமி")}</small></li>)}</ol></section>
    <section className="card"><h2>{t("Badges", "பதக்கங்கள்")}</h2><ul className="badges">{badges(p, day, LESSONS.length).map((b) => <li key={b.id} className={b.got ? "got" : ""}>{t(b.en, b.ta)}<span className="sr"> ({b.got ? t("earned", "பெற்றது") : t("not yet", "இன்னும் இல்லை")})</span></li>)}</ul></section>
    <section className="card"><h2>{t("Certificates", "சான்றிதழ்கள்")}</h2><p>{t("Finish every lesson in a level to get its certificate.", "ஒரு நிலையின் எல்லாப் பாடங்களையும் முடித்தால் அதன் சான்றிதழ் கிடைக்கும்.")}</p>
      <ul>{LEVELS.map((l) => { const all = LESSONS.filter((x) => x.level === l); return <li key={l}>{t(LEVEL_NAMES[l].en, LEVEL_NAMES[l].ta)}: {all.filter((x) => p.lessons[x.id]).length} / {all.length}</li>; })}</ul>
      {earned && <Link className="main" href="/certificate">{t("Open certificate", "சான்றிதழைத் திற")}</Link>}</section>
    <section className="card"><h2>{t("Settings", "அமைப்புகள்")}</h2><p className="muted">{t("Progress is saved only in this browser.", "முன்னேற்றம் இந்த உலாவியில் மட்டும் சேமிக்கப்படுகிறது.")}</p><div className="row"><Link className="quiet" href="/start">{t("Repeat the level check", "நிலையை மீண்டும் சரிபார்")}</Link>
      {!sure ? <button className="quiet" onClick={() => setSure(true)}>{t("Erase progress", "முன்னேற்றத்தை அழி")}</button> : <><button className="mic live" onClick={() => { update((s) => ({ ...EMPTY, lang: s.lang })); setSure(false); }}>{t("Yes, erase everything", "ஆம், எல்லாவற்றையும் அழி")}</button><button className="quiet" onClick={() => setSure(false)}>{t("Keep it", "வேண்டாம்")}</button></>}</div></section>
  </div>;
}
