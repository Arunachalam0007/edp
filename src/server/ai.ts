import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import Groq from "groq-sdk";
import { z } from "zod";
import { TutorReply } from "@/lib/tutor";

type Turn = { role: "user" | "assistant"; content: string };
export class Busy extends Error {}

export const hasVoice = () => Boolean(process.env.GROQ_API_KEY);
export const hasTutor = () => hasVoice() || Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE);

export const replySchema = () => {
  const schema: Record<string, unknown> = { ...z.toJSONSchema(TutorReply) };
  delete schema.$schema;
  return schema;
};

async function askGroq(system: string, turns: Turn[]): Promise<TutorReply> {
  try {
    const res = await new Groq({ timeout: 30_000 }).chat.completions.create({
      model: process.env.TUTOR_MODEL || "openai/gpt-oss-120b",
      messages: [{ role: "system", content: system }, ...turns],
      max_completion_tokens: 4000,
      reasoning_effort: "medium",
      response_format: { type: "json_schema", json_schema: { name: "tutor_reply", strict: true, schema: replySchema() } },
    });
    const choice = res.choices[0];
    if (choice?.finish_reason !== "stop") throw new Error(`no usable reply: ${choice?.finish_reason}`);
    return TutorReply.parse(JSON.parse(choice.message.content ?? ""));
  } catch (e) {
    if (e instanceof Groq.RateLimitError) throw new Busy();
    throw e;
  }
}

async function askClaude(system: string, turns: Turn[]): Promise<TutorReply> {
  try {
    const res = await new Anthropic().beta.messages.parse({
      model: process.env.TUTOR_MODEL || "claude-opus-5-6",
      max_tokens: 8000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages: turns,
      output_config: { effort: "low", format: betaZodOutputFormat(TutorReply) },
    });
    if (res.stop_reason !== "end_turn" || !res.parsed_output) throw new Error(`no usable reply: ${res.stop_reason}`);
    return res.parsed_output;
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) throw new Busy();
    throw e;
  }
}

/** Groq is used when its key is set, otherwise Claude. */
export const reply = (system: string, turns: Turn[]) => (hasVoice() ? askGroq(system, turns) : askClaude(system, turns));

export type Segment = { text: string; no_speech_prob?: number; avg_logprob?: number };
/** Whisper can invent words for silence. Drop the parts it marks as probably not speech. */
export const spoken = (segments: Segment[]) =>
  segments.filter((s) => !((s.no_speech_prob ?? 0) > 0.6 && (s.avg_logprob ?? 0) < -0.5)).map((s) => s.text.trim()).filter(Boolean).join(" ");

/** With no language given, Whisper works out Tamil or English by itself. */
export async function transcribe(file: File, language?: "en" | "ta"): Promise<string> {
  try {
    const res = (await new Groq({ timeout: 30_000 }).audio.transcriptions.create({
      file, model: process.env.VOICE_MODEL || "whisper-large-v3", response_format: "verbose_json", temperature: 0, ...(language ? { language } : {}),
    })) as { text: string; segments?: Segment[] };
    return res.segments ? spoken(res.segments) : res.text.trim();
  } catch (e) {
    if (e instanceof Groq.RateLimitError) throw new Busy();
    throw e;
  }
}
/** Log what failed without request headers, which hold the key. */
export const logError = (where: string, e: unknown) =>
  console.error(where, e instanceof Error ? `${e.name}: ${e.message.slice(0, 300)}` : "unknown error");
