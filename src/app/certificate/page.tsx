"use client";
import Link from "next/link";
import { useState } from "react";
import { LESSONS, LEVEL_NAMES, LEVELS, type Level } from "@/content/lessons";
import { update, useProgress } from "@/lib/store";

export default function Certificate() {
  const { p, t } = useProgress();
  const [pick, setPick] = useState<Level | null>(null);
  const earned = LEVELS.filter((l) => LESSONS.every((x) => x.level !== l || p.lessons[x.id]));
  if (!earned.length) return <div className="narrow"><h1>{t("Your certificate is waiting", "உங்கள் சான்றிதழ் காத்திருக்கிறது")}</h1><p>{t("Finish every lesson in one level to open it.", "திறக்க ஒரு நிலையின் எல்லாப் பாடங்களையும் முடியுங்கள்.")}</p><p><Link href="/">{t("Back to the path", "பாதைக்குத் திரும்பு")}</Link></p></div>;
  const level = pick && earned.includes(pick) ? pick : earned.at(-1)!;
  const lessons = LESSONS.filter((l) => l.level === level);
  const on = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(`${lessons.map((l) => p.lessons[l.id]).sort().at(-1)}T12:00:00`));
  return <div className="narrow"><div className="field no-print"><label htmlFor="cname">{t("Name on the certificate", "சான்றிதழில் பெயர்")}</label><input id="cname" type="text" maxLength={40} value={p.name} onChange={(e) => update((s) => ({ ...s, name: e.target.value }))} /></div>
    {earned.length > 1 && <div className="choose no-print" role="group" aria-label={t("Level", "நிலை")}>{earned.map((l) => <button key={l} className="quiet" aria-pressed={l === level} onClick={() => setPick(l)}>{t(LEVEL_NAMES[l].en, LEVEL_NAMES[l].ta)}</button>)}</div>}
    <section className="cert" lang="en"><h1>Pesalaam</h1><p>This marks that</p><p className="name">{p.name || "…"}</p><p>finished all {lessons.length} lessons in the level “{LEVEL_NAMES[level].en}” on {on}.</p><p className="muted">A record of practice, not an official language qualification.</p></section>
    <div className="row no-print"><button className="main" onClick={() => window.print()}>{t("Print or save as PDF", "அச்சிடு அல்லது PDF ஆகச் சேமி")}</button></div></div>;
}
