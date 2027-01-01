"use client";
import Link from "next/link";
import { LESSONS } from "@/content/lessons";
import { update, useProgress } from "@/lib/store";

export default function Certificate() {
  const { p, t } = useProgress();
  const dates = LESSONS.map((l) => p.lessons[l.id]);
  if (dates.some((d) => !d)) return <div className="narrow"><h1>{t("Your certificate is waiting", "உங்கள் சான்றிதழ் காத்திருக்கிறது")}</h1><p>{t(`Finish all ${LESSONS.length} lessons to open it.`, `திறக்க ${LESSONS.length} பாடங்களையும் முடியுங்கள்.`)}</p><p><Link href="/">{t("Back to the path", "பாதைக்குத் திரும்பு")}</Link></p></div>;
  const on = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(`${[...dates].sort().at(-1)}T12:00:00`));
  return <div className="narrow"><div className="field no-print"><label htmlFor="cname">{t("Name on the certificate", "சான்றிதழில் பெயர்")}</label><input id="cname" type="text" maxLength={40} value={p.name} onChange={(e) => update((s) => ({ ...s, name: e.target.value }))} /></div>
    <section className="cert" lang="en"><h1>Pesalaam</h1><p>This marks that</p><p className="name">{p.name || "…"}</p><p>finished all {LESSONS.length} spoken English lessons on {on}.</p><p className="muted">A record of practice, not an official language qualification.</p></section>
    <div className="row no-print"><button className="main" onClick={() => window.print()}>{t("Print or save as PDF", "அச்சிடு அல்லது PDF ஆகச் சேமி")}</button></div></div>;
}
