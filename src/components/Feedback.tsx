"use client";
import type { Marked } from "@/lib/text";
import type { Slip } from "@/lib/mistakes";
import { useProgress } from "@/lib/store";

export function Marks({ marks }: { marks: Marked[] }) {
  const { t } = useProgress();
  return (
    <p className="marks" lang="en">
      {marks.map((m, i) => <span key={i} className={m.ok ? "hit" : "miss"}>{m.word}{!m.ok && <span className="sr"> ({t("missed", "விடுபட்டது")})</span>} </span>)}
    </p>
  );
}
export function Slips({ slips }: { slips: Slip[] }) {
  const { t } = useProgress();
  return (
    <ul className="slips">
      {slips.map((s, i) => (
        <li key={i}><p lang="en"><s>{s.said}</s> <strong>{s.better}</strong></p><p>{t(s.why, s.whyTa)}</p></li>
      ))}
    </ul>
  );
}
