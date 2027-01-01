const CONTRACTIONS: [RegExp, string][] = [
  [/\bwon't\b/g, "will not"], [/\bcan't\b/g, "can not"], [/\bcannot\b/g, "can not"], [/\bshan't\b/g, "shall not"],
  [/\bif (\w+)'d\b/g, "if $1 had"], [/'d better\b/g, " had better"], [/'d\b/g, " would"],
  [/n't\b/g, " not"], [/\bi'm\b/g, "i am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"],
  [/\b(he|she|it|that|what|where|who|there|here)'s\b/g, "$1 is"], [/\blet's\b/g, "let us"],
];
const NUMBERS: Record<string, string> = { "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve" };

/** Lower-case words with contractions opened, so "I'm 5" equals "I am five". */
export function words(input: string): string[] {
  let s = input.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  for (const [from, to] of CONTRACTIONS) s = s.replace(from, to);
  return s
    .replace(/o'clock/g, "oclock")
    .replace(/[^\p{L}\p{M}\p{N}' ]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => NUMBERS[w] ?? w);
}

export type Marked = { word: string; ok: boolean };
export type Score = { status: "right" | "close" | "wrong"; best: string; marks: Marked[]; ratio: number };

/** Marks each target word as matched or missed, keeping word order (longest common subsequence). */
export function align(target: string, said: string): { marks: Marked[]; ratio: number } {
  const a = words(target);
  const b = words(said);
  const t = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      t[i][j] = a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const marks: Marked[] = [];
  let j = 0;
  for (let i = 0; i < a.length; i++) {
    while (j < b.length && a[i] !== b[j] && t[i][j + 1] === t[i][j]) j++;
    const ok = j < b.length && a[i] === b[j];
    if (ok) j++;
    marks.push({ word: a[i], ok });
  }
  const longest = Math.max(a.length, b.length);
  return { marks, ratio: longest ? t[0][0] / longest : 0 };
}

export function grade(said: string, accepted: string[]): Score {
  const results = accepted.map((best) => ({ best, ...align(best, said) }));
  const top = results.reduce((x, y) => (y.ratio > x.ratio ? y : x));
  return { ...top, status: top.ratio === 1 ? "right" : top.ratio >= 0.7 ? "close" : "wrong" };
}

/** Same order every time for the same sentence, and never the finished order. */
export function shuffled(sentence: string): string[] {
  const list = sentence.replace(/[.?!,]/g, "").split(" ");
  let seed = [...sentence].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const k = (seed >>> 8) % (i + 1);
    [out[i], out[k]] = [out[k], out[i]];
  }
  if (out.length > 1 && out.join(" ") === list.join(" ")) out.push(out.shift()!);
  return out;
}
