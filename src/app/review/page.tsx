"use client";
import Link from "next/link";
import { useState } from "react";
import { Drill } from "@/components/Drill";
import { dueCards, reviewCard } from "@/lib/progress";
import { finishOne, today, update, usePracticeTime, useProgress } from "@/lib/store";

export default function Review() {
  const { p, t } = useProgress();
  usePracticeTime();
  const [done, setDone] = useState(0);
  const due = dueCards(p, today());
  const card = due[0];
  return <div className="narrow"><h1>{t("Review", "மறுபயிற்சி")}</h1>
    {card ? <><p className="kicker">{t(`${due.length} left`, `இன்னும் ${due.length}`)}</p>
      <Drill key={`${card.id}-${done}`} ta={card.ta} en={card.en} onDone={(ok) => { update((s) => reviewCard(s, card.id, ok, today())); finishOne(); setDone(done + 1); }} /></>
      : <section className="card"><p>{done ? t("All done for today.", "இன்றைக்கு முடிந்தது.") : t("Nothing to review today. Lines you miss in a lesson come back here after 1, 3, 7, 16 and 35 days.", "இன்று மறுபயிற்சி இல்லை. பாடத்தில் நீங்கள் தவறவிடும் வரிகள் 1, 3, 7, 16, 35 நாட்களில் இங்கே திரும்ப வரும்.")}</p><Link className="main" href="/">{t("Back to the path", "பாதைக்குத் திரும்பு")}</Link></section>}
  </div>;
}
