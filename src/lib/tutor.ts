import { z } from "zod";
import { findSlips } from "./mistakes";

export const MODES = ["talk", "roleplay", "write", "feedback"] as const;
export const TutorRequest = z.object({
  mode: z.enum(MODES),
  level: z.number().int().min(1).max(4),
  scene: z.string().max(60).optional(),
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().trim().min(1).max(1500) })).min(1).max(24),
}).refine((r) => r.messages.at(-1)?.role === "user", "last message must be from the learner");
export type TutorRequest = z.infer<typeof TutorRequest>;

export const TutorReply = z.object({
  reply: z.string().describe("The English the tutor says or the finished English text"),
  reply_ta: z.string().describe("The same meaning in simple, natural Tamil"),
  corrections: z.array(z.object({ said: z.string(), better: z.string(), why: z.string(), why_ta: z.string() })).describe("At most two, most useful first. Empty when nothing needs fixing"),
});
export type TutorReply = z.infer<typeof TutorReply>;

/** Claude needs the conversation to open with the learner, so the scripted opening lines go in the system prompt. */
export function toTurns(messages: TutorRequest["messages"]) {
  const first = messages.findIndex((m) => m.role === "user");
  return {
    opening: messages.slice(0, first).map((m) => m.text).join(" "),
    turns: messages.slice(first).map((m) => ({ role: m.role, content: m.text })),
  };
}
const TAMIL = /[\u0B80-\u0BFF]/;
/** Models sometimes "correct" Tamil input, change nothing, or list too much. Keep only useful fixes to English. */
export function tidy(r: TutorReply, mode: TutorRequest["mode"]): TutorReply {
  const same = (c: { said: string; better: string }) => c.said.trim().toLowerCase() === c.better.trim().toLowerCase();
  const corrections = mode === "write" ? [] : r.corrections.filter((c) => c.said.trim() && !TAMIL.test(c.said) && !TAMIL.test(c.better) && !same(c)).slice(0, 2).map((c) => {
    // For slips we already know, use the explanation written and checked for the lessons.
    const known = findSlips(c.said);
    return known.length === 1 ? { ...c, why: known[0].why, why_ta: known[0].whyTa } : c;
  });
  return { reply: r.reply.trim(), reply_ta: r.reply_ta.trim(), corrections };
}
export async function askTutor(req: TutorRequest): Promise<TutorReply> {
  const res = await fetch("/api/tutor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(req) });
  if (!res.ok) throw new Error(res.status === 429 ? "busy" : "failed");
  return res.json();
}
