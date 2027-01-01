"use client";
import Link from "next/link";
import { ROLEPLAYS } from "@/content/roleplays";
import { dueCards } from "@/lib/progress";
import { today, useProgress } from "@/lib/store";

export default function Practice() {
  const { p, t } = useProgress();
  const due = dueCards(p, today()).length;
  const tools = [
    { href: "/sounds", en: "Sounds", ta: "உச்சரிப்பு", a: "Six pairs of sounds that are easy to mix up.", b: "எளிதில் குழம்பும் ஆறு ஒலி ஜோடிகள்." },
    { href: "/words", en: "Words", ta: "சொற்கள்", a: "48 useful words with Tamil meanings.", b: "தமிழ் பொருளுடன் 48 பயனுள்ள சொற்கள்." },
    { href: "/write", en: "Writing help", ta: "எழுத உதவி", a: "Turn a Tamil idea into a clear English message.", b: "தமிழில் சொல்வதைத் தெளிவான ஆங்கிலச் செய்தியாக மாற்றுங்கள்." },
    { href: "/review", en: "Review", ta: "மறுபயிற்சி", a: due ? `${due} lines are ready today.` : "Nothing is due today.", b: due ? `இன்று ${due} வரிகள் தயார்.` : "இன்று எதுவும் இல்லை." },
  ];
  return <><h1>{t("Practice", "பயிற்சி")}</h1>
    <section className="level"><h2>{t("Role-plays", "உரையாடல்கள்")}</h2><ul className="list">{ROLEPLAYS.map((r) => <li key={r.id}><Link className="item" href={`/practice/${r.id}`}><h3>{t(r.title, r.titleTa)}</h3><p className="muted">{t(r.you, r.youTa)}</p>{p.roleplays[r.id] && <p className="done">{t("Finished", "முடிந்தது")}</p>}</Link></li>)}</ul></section>
    <section className="level"><h2>{t("Tools", "கருவிகள்")}</h2><ul className="list">{tools.map((x) => <li key={x.href}><Link className="item" href={x.href}><h3>{t(x.en, x.ta)}</h3><p className="muted">{t(x.a, x.b)}</p></Link></li>)}</ul></section>
  </>;
}
