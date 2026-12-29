/**
 * Simple in-memory TTL cache supporting stale-while-revalidate tracking.
 * Never fabricates data; only stores verified provider responses.
 */
export class MemoryCache {
  constructor() {
    this.store = new Map();
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    const isExpired = Date.now() > entry.expiresAt;
    return {
      value: entry.value,
      storedAt: entry.storedAt,
      expiresAt: entry.expiresAt,
      isExpired
    };
  }

  set(key, value, ttlMs) {
    const now = Date.now();
    this.store.set(key, {
      value,
      storedAt: now,
      expiresAt: now + ttlMs
    });
    return value;
  }

  delete(key) {
    this.store.delete(key);
  }

  stats() {
    return {
      entries: this.store.size
    };
  }
}
