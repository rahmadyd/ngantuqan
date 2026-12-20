import "server-only";

// Each Worker owns its own entries. Other instances expire independently.
const MAX_ENTRIES = 256;
const DEFAULT_TTL_SECONDS = 60;

interface Entry {
  value: unknown;
  expiresAt: number;
}

const entries = new Map<string, Entry>();
const pending = new Map<string, Promise<unknown>>();

/**
 * Returns the cached value for a key, or loads it.
 *
 * One load per key at a time: a burst of requests does not turn into a burst
 * of queries.
 */
export async function cached<T>(
  key: string,
  load: () => Promise<T>,
  ttlSeconds = DEFAULT_TTL_SECONDS,
): Promise<T> {
  const now = Date.now();
  const hit = entries.get(key);

  if (hit && hit.expiresAt > now) return hit.value as T;

  if (hit) entries.delete(key);
  const running = pending.get(key);
  if (running) return running as Promise<T>;

  const promise = load()
    .then((value) => {
      if (pending.get(key) !== promise) return value;
      if (entries.size >= MAX_ENTRIES) {
        const oldest = entries.keys().next();
        if (!oldest.done) entries.delete(oldest.value);
      }
      entries.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
      return value;
    })
    .finally(() => {
      if (pending.get(key) === promise) pending.delete(key);
    });

  pending.set(key, promise);

  return promise;
}

/**
 * Drops every cached value.
 *
 * Called after an admin write, so the studio sees its own edit immediately
 * instead of waiting for the lifetime to run out.
 */
export function clearContentCache() {
  pending.clear();
  entries.clear();
}
