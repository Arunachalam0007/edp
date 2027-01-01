// A light brake on one server process. A public deployment also needs a limit at the host.
const WINDOW = 60_000;
export function makeLimiter(max: number) {
  const hits = new Map<string, number[]>();
  return (request: Request) => {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
    const now = Date.now();
    if (hits.size > 5000) for (const [k, v] of hits) if ((v.at(-1) ?? 0) < now - WINDOW) hits.delete(k);
    const recent = (hits.get(ip) ?? []).filter((t) => t > now - WINDOW);
    const over = recent.length >= max;
    if (!over) recent.push(now);
    hits.set(ip, recent);
    return over;
  };
}
