"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LevelPicker } from "@/components/LevelPicker";
import { Drill } from "@/components/Drill";
import { LEVEL_CHECK, LEVEL_NAMES, type Level } from "@/content/lessons";
import { update, useProgress } from "@/lib/store";

export default function Start() {
  const { p, t } = useProgress();
  const router = useRouter();
  const [name, setName] = useState(p.name);
  const [at, setAt] = useState(-1);
  const [right, setRight] = useState<Level[]>([]);
  const level = p.level ?? 1;
  const finish = (got: Level[]) => {
    const clears = (l: Level) => got.filter((x) => x === l).length === LEVEL_CHECK.filter((c) => c.level === l).length;
    update((s) => ({ ...s, level: !clears(1) ? 1 : !clears(2) ? 2 : !clears(3) ? 3 : 4 }));
  };
  if (at < 0) return (<>
    <form className="narrow" onSubmit={(e) => { e.preventDefault(); update((s) => ({ ...s, name: name.trim() })); setAt(0); }}>
      <h1>{t("Find your starting point", "உங்கள் தொடக்கத்தைக் கண்டுபிடிக்கலாம்")}</h1>
      <p>{t(`You will see ${LEVEL_CHECK.length} Tamil sentences, from easy to advanced. Say each one in English. If you don't know, show the answer and move on.`, `எளிதிலிருந்து கடினம் வரை ${LEVEL_CHECK.length} தமிழ் வாக்கியங்கள் வரும். ஒவ்வொன்றையும் ஆங்கிலத்தில் சொல்லுங்கள். தெரியாவிட்டால் விடையைப் பார்த்துத் தொடரலாம்.`)}</p>
      <div className="field"><label htmlFor="name">{t("Your name (optional)", "உங்கள் பெயர் (விருப்பம்)")}</label><input id="name" type="text" maxLength={40} autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} /></div>
      <p className="muted">{t("Your name and progress stay in this browser. If you use the microphone, the sound is sent to a speech service to be turned into text.", "உங்கள் பெயரும் முன்னேற்றமும் இந்த உலாவியிலேயே இருக்கும். மைக்கைப் பயன்படுத்தினால், உங்கள் குரலை எழுத்தாக மாற்ற அது ஒரு பேச்சுச் சேவைக்கு அனுப்பப்படும்.")}</p>
      <div className="row"><button className="main">{t("Begin", "தொடங்கு")}</button></div>
    </form>
    <section className="narrow level"><h2>{t("Or choose your level yourself", "அல்லது நீங்களே நிலையைத் தேர்ந்தெடுங்கள்")}</h2><LevelPicker onPick={() => { if (name.trim()) update((s) => ({ ...s, name: name.trim() })); router.push("/"); }} /></section>
  </>);
  if (at >= LEVEL_CHECK.length) return (
    <div className="narrow"><section className="card" role="status">
      <h1>{t(`Start with: ${LEVEL_NAMES[level].en}`, `இங்கிருந்து தொடங்குங்கள்: ${LEVEL_NAMES[level].ta}`)}</h1>
      <p>{t(`You said ${right.length} of ${LEVEL_CHECK.length} exactly. Every lesson is open, so you can go back or jump ahead at any time.`, `${LEVEL_CHECK.length}-இல் ${right.length} சரியாகச் சொன்னீர்கள். எல்லாப் பாடங்களும் திறந்திருக்கின்றன. எப்போது வேண்டுமானாலும் முன்னோ பின்னோ செல்லலாம்.`)}</p>
      <Link className="main" href="/">{t("Go to my path", "என் பாதைக்குச் செல்")}</Link></section></div>
  );
  const c = LEVEL_CHECK[at];
  return <div className="narrow"><p className="kicker">{t(`Sentence ${at + 1} of ${LEVEL_CHECK.length}`, `வாக்கியம் ${at + 1} / ${LEVEL_CHECK.length}`)}</p>
    <Drill key={at} saved={false} ta={c.ta} en={c.en} cue={c.cue} onDone={(ok) => { const got = ok ? [...right, c.level] : right; setRight(got); if (at + 1 === LEVEL_CHECK.length) finish(got); setAt(at + 1); }} /></div>;
}
