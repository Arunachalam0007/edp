"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Answer, Hear } from "@/components/Answer";
import { Chat } from "@/components/Chat";
import { Slips } from "@/components/Feedback";
import { ROLEPLAYS, type RolePlay } from "@/content/roleplays";
import { useTutorConnected } from "@/lib/connected";
import { findSlips } from "@/lib/mistakes";
import { finishOne, today, update, usePracticeTime, useProgress } from "@/lib/store";

const complete = (id: string) => update((p) => ({ ...p, roleplays: { ...p.roleplays, [id]: today() } }));

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { t } = useProgress();
  const connected = useTutorConnected();
  const [live, setLive] = useState(false);
  usePracticeTime();
  const play = ROLEPLAYS.find((r) => r.id === id);
  if (!play) return <div className="narrow"><h1>{t("This role-play does not exist.", "இந்த உரையாடல் இல்லை.")}</h1><p><Link href="/practice">{t("Back to practice", "பயிற்சிக்குத் திரும்பு")}</Link></p></div>;
  return <div className="narrow">
    <div><p className="kicker">{t("Role-play", "உரையாடல்")}</p><h1>{t(play.title, play.titleTa)}</h1><p>{t(play.you, play.youTa)}</p></div>
    {connected && <div className="row"><button className="quiet" onClick={() => setLive(!live)}>{live ? t("Use the guided version", "வழிகாட்டியுடன் பயிற்சி") : t("Talk freely with the AI tutor", "AI ஆசிரியருடன் தாராளமாகப் பேசு")}</button></div>}
    {live ? <Chat mode="roleplay" scene={play.id} opening={play.turns[0].tutor} openingTa={play.turns[0].ta} onTurn={(n) => { if (n === 4) complete(play.id); }} /> : <Guided play={play} />}
  </div>;
}

function Guided({ play }: { play: RolePlay }) {
  const { t } = useProgress();
  const [said, setSaid] = useState<string[]>([]);
  const at = said.length;
  const turn = play.turns[at];
  const send = (x: string) => { setSaid([...said, x]); if (at + 1 === play.turns.length) { complete(play.id); finishOne(); } };
  return <>
    <ul className="chat" aria-live="polite">{play.turns.slice(0, at + 1).flatMap((x, i) => [
      <li key={`t${i}`} className="them"><p className="kicker" lang="en">{play.partner}</p><p lang="en">{x.tutor}</p><p className="muted" lang="ta">{x.ta}</p><Hear text={x.tutor} /></li>,
      ...(said[i] ? [<li key={`m${i}`} className="me"><p lang="en">{said[i]}</p><Slips slips={findSlips(said[i])} /><p className="muted">{t("Another way to say it", "இப்படியும் சொல்லலாம்")}</p><p lang="en">{x.sample}</p><Hear text={x.sample} /></li>] : []),
    ])}</ul>
    {turn ? <><p className="muted">{t("Hint", "குறிப்பு")}: {turn.hint}</p><Answer key={at} label={t("Your reply", "உங்கள் பதில்")} button={t("Reply", "பதில் சொல்")} onSend={send} /></>
      : <section className="card" role="status"><h2>{t("You finished the conversation.", "உரையாடலை முடித்துவிட்டீர்கள்.")}</h2><div className="row"><button className="quiet" onClick={() => setSaid([])}>{t("Do it again", "மீண்டும் செய்")}</button><Link className="main" href="/practice">{t("Pick another", "வேறொன்றைத் தேர்ந்தெடு")}</Link></div></section>}
  </>;
}
