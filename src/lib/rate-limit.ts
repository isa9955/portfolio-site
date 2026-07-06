/**
 * Small in-memory sliding-window rate limiter.
 *
 * Good enough for a personal site: state lives per server instance, so on
 * serverless platforms each warm instance enforces the limit separately.
 * If that ever matters, swap this for Upstash Redis (@upstash/ratelimit)
 * without changing the call site.
 */
const hits = new Map<string, number[]>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;

export function rateLimit(key: string): { allowed: boolean } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);

  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return { allowed: false };
  }

  recent.push(now);
  hits.set(key, recent);

  // Opportunistic cleanup so the map can't grow unbounded.
  if (hits.size > 10_000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }

  return { allowed: true };
}
