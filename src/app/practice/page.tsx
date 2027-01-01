"use client";
import Link from "next/link";
import { ROLEPLAYS } from "@/content/roleplays";
import { SOUND_SETS } from "@/content/sounds";
import { WORD_SETS } from "@/content/words";
import { dueCards } from "@/lib/progress";
import { today, useProgress } from "@/lib/store";

export default function Practice() {
  const { p, t } = useProgress();
  const due = dueCards(p, today()).length;
  const count = WORD_SETS.reduce((n, s) => n + s.words.length, 0);
  // An advanced learner sees advanced scenes first.
  const plays = p.level === 4 ? [...ROLEPLAYS].sort((a, b) => Number(!!b.advanced) - Number(!!a.advanced)) : ROLEPLAYS;
  const tools = [
    { href: "/sounds", en: "Sounds", ta: "உச்சரிப்பு", a: `${SOUND_SETS.length} sets, from single sounds to natural flow.`, b: `தனி ஒலிகள் முதல் இயல்பான ஓட்டம் வரை ${SOUND_SETS.length} தொகுப்புகள்.` },
    { href: "/words", en: "Words", ta: "சொற்கள்", a: `${count} words and phrases with Tamil meanings.`, b: `தமிழ் பொருளுடன் ${count} சொற்களும் தொடர்களும்.` },
    { href: "/write", en: "Writing help", ta: "எழுத உதவி", a: "Turn a Tamil idea into a clear English message.", b: "தமிழில் சொல்வதைத் தெளிவான ஆங்கிலச் செய்தியாக மாற்றுங்கள்." },
    { href: "/review", en: "Review", ta: "மறுபயிற்சி", a: due ? `${due} lines are ready today.` : "Nothing is due today.", b: due ? `இன்று ${due} வரிகள் தயார்.` : "இன்று எதுவும் இல்லை." },
  ];
  return <><h1>{t("Practice", "பயிற்சி")}</h1>
    <section className="level"><h2>{t("Role-plays", "உரையாடல்கள்")}</h2><ul className="list">{plays.map((r) => <li key={r.id}><Link className="item" href={`/practice/${r.id}`}><h3>{t(r.title, r.titleTa)}</h3><p className="muted">{t(r.you, r.youTa)}</p>{r.advanced && <p className="kicker">{t("Advanced", "மேம்பட்ட நிலை")}</p>}{p.roleplays[r.id] && <p className="done">{t("Finished", "முடிந்தது")}</p>}</Link></li>)}</ul></section>
    <section className="level"><h2>{t("Tools", "கருவிகள்")}</h2><ul className="list">{tools.map((x) => <li key={x.href}><Link className="item" href={x.href}><h3>{t(x.en, x.ta)}</h3><p className="muted">{t(x.a, x.b)}</p></Link></li>)}</ul></section>
  </>;
}
