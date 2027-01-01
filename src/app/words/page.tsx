"use client";
import { useState } from "react";
import { Hear } from "@/components/Answer";
import { WORD_SETS } from "@/content/words";
import { addCard } from "@/lib/progress";
import { today, update, usePracticeTime, useProgress } from "@/lib/store";

export default function Words() {
  const { p, t } = useProgress();
  usePracticeTime();
  const [id, setId] = useState((WORD_SETS.find((s) => !!s.advanced === (p.level === 4)) ?? WORD_SETS[0]).id);
  const set = WORD_SETS.find((s) => s.id === id)!;
  return <><h1>{t("Words", "சொற்கள்")}</h1>
    <div className="row" role="group" aria-label={t("Topics", "தலைப்புகள்")} style={{ marginBlock: "1rem" }}>{WORD_SETS.map((s) => <button key={s.id} className={s.id === id ? "main" : "quiet"} aria-pressed={s.id === id} onClick={() => setId(s.id)}>{t(s.title, s.titleTa)}</button>)}</div>
    <ul className="list">{set.words.map((w) => { const key = `word-${w.en}`; return <li key={w.en} className="item"><h2 lang="en">{w.en}</h2><p lang="ta">{w.ta}</p><p className="muted" lang="en">{w.eg}</p>
      <div className="row"><Hear text={`${w.en}. ${w.eg}`} /><button className="quiet" disabled={!!p.cards[key]} onClick={() => update((s) => addCard(s, { id: key, ta: w.ta, en: [w.en], kind: "word" }, today()))}>{p.cards[key] ? t("In review", "மறுபயிற்சியில் உள்ளது") : t("Add to review", "மறுபயிற்சியில் சேர்")}</button></div></li>; })}</ul></>;
}
