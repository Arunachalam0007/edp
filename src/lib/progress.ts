export type Card = { id: string; ta: string; en: string[]; step: number; due: string; kind: "line" | "word" };
export type Day = { seconds: number; done: number };
export type Progress = {
  name: string; lang: "en" | "ta"; level: 1 | 2 | 3 | 4 | null;
  lessons: Record<string, string>; roleplays: Record<string, string>; sounds: Record<string, string>;
  cards: Record<string, Card>; cleared: number; days: Record<string, Day>;
};
export const EMPTY: Progress = { name: "", lang: "ta", level: null, lessons: {}, roleplays: {}, sounds: {}, cards: {}, cleared: 0, days: {} };

/** Days to wait after each correct review. Our own spacing, roughly doubling. */
export const GAPS = [1, 3, 7, 16, 35];

export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}
export function addCard(p: Progress, c: Pick<Card, "id" | "ta" | "en" | "kind">, today: string): Progress {
  return { ...p, cards: { ...p.cards, [c.id]: { ...c, step: 0, due: addDays(today, GAPS[0]) } } };
}
export function reviewCard(p: Progress, id: string, right: boolean, today: string): Progress {
  const card = p.cards[id];
  if (!card) return p;
  const step = right ? card.step + 1 : 0;
  const cards = { ...p.cards };
  if (step >= GAPS.length) {
    delete cards[id];
    return { ...p, cards, cleared: p.cleared + 1 };
  }
  cards[id] = { ...card, step, due: addDays(today, GAPS[step]) };
  return { ...p, cards };
}
export const dueCards = (p: Progress, today: string) => Object.values(p.cards).filter((c) => c.due <= today);

export function logDay(p: Progress, today: string, add: Partial<Day>): Progress {
  const was = p.days[today] ?? { seconds: 0, done: 0 };
  return { ...p, days: { ...p.days, [today]: { seconds: was.seconds + (add.seconds ?? 0), done: was.done + (add.done ?? 0) } } };
}
/** A day counts once something is finished. Today may still be open without breaking the run. */
export function streak(p: Progress, today: string): number {
  const active = (k: string) => (p.days[k]?.done ?? 0) > 0;
  let k = active(today) ? today : addDays(today, -1);
  let n = 0;
  while (active(k)) { n++; k = addDays(k, -1); }
  return n;
}
export const lastDays = (p: Progress, today: string, n = 7) =>
  Array.from({ length: n }, (_, i) => { const key = addDays(today, i - n + 1); return { key, ...(p.days[key] ?? { seconds: 0, done: 0 }) }; });

export type Badge = { id: string; en: string; ta: string; got: boolean };
export function badges(p: Progress, today: string, totalLessons: number): Badge[] {
  const lessons = Object.keys(p.lessons).length;
  const minutes = Object.values(p.days).reduce((s, d) => s + d.seconds, 0) / 60;
  return [
    { id: "first", en: "First lesson", ta: "முதல் பாடம்", got: lessons >= 1 },
    { id: "three", en: "3 days in a row", ta: "தொடர்ந்து 3 நாட்கள்", got: streak(p, today) >= 3 },
    { id: "week", en: "7 days in a row", ta: "தொடர்ந்து 7 நாட்கள்", got: streak(p, today) >= 7 },
    { id: "hour", en: "60 minutes practised", ta: "60 நிமிடப் பயிற்சி", got: minutes >= 60 },
    { id: "actor", en: "3 role-plays", ta: "3 உரையாடல்கள்", got: Object.keys(p.roleplays).length >= 3 },
    { id: "memory", en: "10 mistakes mastered", ta: "10 பிழைகளைச் சரிசெய்தல்", got: p.cleared >= 10 },
    { id: "path", en: "Whole path finished", ta: "முழுப் பாதையும் முடிந்தது", got: lessons >= totalLessons },
  ];
}
export function parseProgress(raw: string | null): Progress {
  if (!raw) return EMPTY;
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" && !Array.isArray(v) ? { ...EMPTY, ...v } : EMPTY;
  } catch { return EMPTY; }
}
