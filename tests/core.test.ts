import { describe, expect, it } from "vitest";
import { LESSONS, LEVEL_CHECK, LEVELS } from "@/content/lessons";
import { ROLEPLAYS } from "@/content/roleplays";
import { WORD_SETS } from "@/content/words";
import { align, grade, shuffled, words } from "@/lib/text";
import { replySchema, spoken } from "@/server/ai";
import { tidy } from "@/lib/tutor";
import { findSlips } from "@/lib/mistakes";
import { addCard, badges, dueCards, EMPTY, GAPS, logDay, parseProgress, reviewCard, streak, type Progress } from "@/lib/progress";

describe("grading", () => {
  it("treats contractions, digits, case and punctuation as equal", () => {
    expect(grade("i'm waiting for you", ["I am waiting for you."]).status).toBe("right");
    expect(grade("He doesn’t eat meat", ["He does not eat meat."]).status).toBe("right");
    expect(grade("I wake up at 6 every day", ["I wake up at six every day."]).status).toBe("right");
    expect(grade("I can't go", ["I cannot go."]).status).toBe("right");
  });
  it("opens 'd as had or would", () => {
    expect(grade("If I'd known, I'd have come", ["If I had known, I would have come."]).status).toBe("right");
  });
  it("marks the missing word and calls it close", () => {
    const r = grade("She from Madurai", ["She is from Madurai."]);
    expect(r.status).toBe("close");
    expect(r.marks.filter((m) => !m.ok).map((m) => m.word)).toEqual(["is"]);
  });
  it("does not accept extra or reordered words as right", () => {
    expect(grade("I am am ready", ["I am ready."]).status).not.toBe("right");
    expect(grade("ready am I", ["I am ready."]).status).toBe("wrong");
    expect(grade("", ["I am ready."]).status).toBe("wrong");
  });
  it("matches repeated words in order", () => {
    expect(align("the cat and the dog", "the dog").marks.map((m) => m.ok)).toEqual([true, false, false, false, true]);
  });
  it("keeps Tamil letters with their vowel signs", () => expect(words("நான் வந்தேன்.")).toEqual(["நான்", "வந்தேன்"]));
});

describe("slips", () => {
  it.each([
    ["I am agree with you", "I agree"], ["She don't like it", "She doesn't"], ["I didn't went there", "didn't go"],
    ["We will discuss about it", "discuss"], ["This is more better", "better"], ["I am here since two years", "for two years"],
    ["I am knowing him", "I know"], ["If it will rain I stay", "if it"], ["Myself Kumar", "I am Kumar"], ["I am liking this", "I like"],
  ])("%s", (said, better) => expect(findSlips(said).map((s) => s.better)).toContain(better));
  it("stays quiet on every model answer in the course", () => {
    const good = [
      ...LESSONS.flatMap((l) => [...l.drills.flatMap((d) => d.en), ...l.questions.map((q) => q.sample), ...l.examples.map((e) => e.en)]),
      ...ROLEPLAYS.flatMap((r) => r.turns.flatMap((t) => [t.sample, t.tutor])), ...WORD_SETS.flatMap((s) => s.words.map((w) => w.eg)),
    ];
    expect(good.filter((s) => findSlips(s).length)).toEqual([]);
  });
  it("leaves questions with does alone", () => expect(findSlips("Does she like tea? Did he have lunch?")).toEqual([]));
});

describe("content", () => {
  it("has unique ids and Tamil text in every Tamil field", () => {
    const ids = LESSONS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    const tamil = /[\u0B80-\u0BFF]/;
    for (const l of LESSONS) for (const s of [l.titleTa, l.explainTa, l.topic.ta, ...l.drills.map((d) => d.ta), ...l.questions.map((q) => q.ta)]) expect(s).toMatch(tamil);
  });
  it("fills every level, and the kolam has a dot for each lesson", () => {
    expect(LEVELS.map((l) => LESSONS.filter((x) => x.level === l).length)).toEqual([4, 4, 4, 8]);
    expect(LEVEL_CHECK.filter((c) => c.level === 4)).toHaveLength(2);
    expect(ROLEPLAYS.filter((r) => r.advanced)).toHaveLength(4);
    for (const r of ROLEPLAYS) expect(r.turns).toHaveLength(5);
  });
  it("tiles can always rebuild the answer but never start solved", () => {
    for (const d of [...LESSONS.flatMap((l) => l.drills), ...LEVEL_CHECK]) {
      const tiles = shuffled(d.en[0]);
      expect([...tiles].sort()).toEqual(d.en[0].replace(/[.?!,]/g, "").split(" ").sort());
      expect(grade(tiles.join(" "), [d.en[0]]).status).not.toBe("right");
    }
  });
});

describe("ai", () => {
  it("sends a schema that strict mode accepts", () => {
    const check = (n: any) => {
      if (n?.type === "object") {
        expect(n.additionalProperties).toBe(false);
        expect([...n.required].sort()).toEqual(Object.keys(n.properties).sort());
        Object.values(n.properties).forEach(check);
      }
      if (n?.items) check(n.items);
    };
    const schema = replySchema();
    expect(schema.type).toBe("object");
    check(schema);
  });
  it("keeps only real fixes to English", () => {
    const c = (said: string, better: string) => ({ said, better, why: "w", why_ta: "w" });
    const r = { reply: " Hi ", reply_ta: "வணக்கம்", corrections: [c("leave கேக்கணும்", "ask for leave"), c("I go", "i go"), c("I goed", "I went"), c("buyed", "bought"), c("foods", "food")] };
    expect(tidy(r, "talk")).toMatchObject({ reply: "Hi", corrections: [{ said: "I goed" }, { said: "buyed" }] });
    expect(tidy(r, "write").corrections).toEqual([]);
  });
  it("drops words invented for silence and keeps quiet speech", () => {
    expect(spoken([{ text: " Thank you.", no_speech_prob: 0.9, avg_logprob: -1.2 }, { text: " I am here.", no_speech_prob: 0.7, avg_logprob: -0.2 }])).toBe("I am here.");
  });
});

describe("progress", () => {
  const card = { id: "a", ta: "அ", en: ["a"], kind: "line" as const };
  it("spaces reviews, resets on a miss and retires a mastered card", () => {
    let p = addCard(EMPTY, card, "2027-01-30");
    expect(p.cards.a.due).toBe("2027-01-31");
    p = reviewCard(p, "a", true, "2027-01-31");
    expect(p.cards.a.due).toBe("2027-02-03");
    expect(reviewCard(p, "a", false, "2027-02-03").cards.a).toMatchObject({ step: 0, due: "2027-02-04" });
    for (let i = 1; i < GAPS.length; i++) p = reviewCard(p, "a", true, "2027-02-03");
    expect(p.cards.a).toBeUndefined();
    expect(p.cleared).toBe(1);
  });
  it("lists only due cards", () => {
    const p = addCard(EMPTY, card, "2027-01-01");
    expect(dueCards(p, "2027-01-01")).toHaveLength(0);
    expect(dueCards(p, "2027-01-02")).toHaveLength(1);
  });
  it("keeps a streak open today and across a month end", () => {
    let p: Progress = EMPTY;
    for (const d of ["2027-01-30", "2027-01-31", "2027-02-01"]) p = logDay(p, d, { done: 1 });
    expect(streak(p, "2027-02-01")).toBe(3);
    expect(streak(p, "2027-02-02")).toBe(3);
    expect(streak(p, "2027-02-03")).toBe(0);
    expect(badges(p, "2027-02-01", 12).find((b) => b.id === "three")?.got).toBe(true);
  });
  it("time alone does not count as a practice day", () => expect(streak(logDay(EMPTY, "2027-01-01", { seconds: 60 }), "2027-01-01")).toBe(0));
  it("survives damaged storage", () => {
    expect(parseProgress("{oops")).toEqual(EMPTY);
    expect(parseProgress("[]")).toEqual(EMPTY);
    expect(parseProgress('{"name":"Kavi"}')).toMatchObject({ name: "Kavi", days: {} });
  });
});
