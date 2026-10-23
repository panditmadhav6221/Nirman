type Entry = { count: number; resetAt: number };

const globalStore = globalThis as unknown as {
  __rateLimitStore?: Map<string, Entry>;
};

const store = globalStore.__rateLimitStore ?? new Map<string, Entry>();
globalStore.__rateLimitStore = store;

const MAX_ENTRIES = 5000;

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = store.get(key);

  if (store.size > MAX_ENTRIES) {
    for (const [entryKey, entry] of store) {
      if (entry.resetAt <= now) store.delete(entryKey);
    }
  }

  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  existing.count += 1;
  if (existing.count > limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((existing.resetAt - now) / 1000),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}
