"use client";
import { LEVEL_NAMES, LEVELS } from "@/content/lessons";
import { update, useProgress } from "@/lib/store";

/** Choosing a level moves its lessons to the top and sets how the tutor speaks. Nothing gets locked. */
export function LevelPicker({ onPick }: { onPick?: () => void }) {
  const { p, t } = useProgress();
  return (
    <div className="choose" role="group" aria-label={t("Choose your level", "உங்கள் நிலையைத் தேர்ந்தெடுங்கள்")}>
      {LEVELS.map((l) => (
        <button key={l} className="quiet" aria-pressed={p.level === l} onClick={() => { update((s) => ({ ...s, level: l })); onPick?.(); }}>{t(LEVEL_NAMES[l].en, LEVEL_NAMES[l].ta)}</button>
      ))}
    </div>
  );
}
