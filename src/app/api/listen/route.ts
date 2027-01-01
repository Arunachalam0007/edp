import { Busy, hasVoice, logError, transcribe } from "@/server/ai";
import { makeLimiter } from "@/server/limit";

export const maxDuration = 60;
const MAX_BYTES = 5_000_000;
const limited = makeLimiter(30);
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!hasVoice()) return fail("not_connected", 503);
  if (limited(request)) return fail("busy", 429);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES + 10_000) return fail("too_long", 413);
  const form = await request.formData().catch(() => null);
  const audio = form?.get("audio");
  const lang = form?.get("lang");
  if (!(audio instanceof File) || !audio.size || !audio.type.startsWith("audio/")) return fail("bad_request", 400);
  if (audio.size > MAX_BYTES) return fail("too_long", 413);
  try {
    const ext = audio.type.includes("mp4") ? "mp4" : audio.type.includes("ogg") ? "ogg" : audio.type.includes("wav") ? "wav" : "webm";
    const file = new File([audio], `speech.${ext}`, { type: audio.type });
    return Response.json({ text: await transcribe(file, lang === "en" || lang === "ta" ? lang : undefined) });
  } catch (e) {
    if (e instanceof Busy) return fail("busy", 429);
    logError("listen", e);
    return fail("failed", 502);
  }
}
