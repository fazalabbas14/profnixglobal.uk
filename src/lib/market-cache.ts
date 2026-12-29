import { env } from '@/src/backend/config/env.js';
import { marketService } from '@/src/backend/services/marketService.js';

function markSnapshotStale(snapshot: any) {
  return {
    ...snapshot,
    instruments: snapshot.instruments.map((item: any) => ({
      ...item,
      stale: true,
      status: item.status === 'Live' ? 'Delayed' : item.status,
      statusReason: item.status === 'Live' ? 'Showing the last stored verified quote while the market feed refreshes.' : item.statusReason
    }))
  };
}

export async function getFullMarketSnapshot(db?: any) {
  let cachedRow: any = null;
  if (db) {
    cachedRow = await db.prepare('SELECT cache_value, updated_at FROM runtime_cache WHERE cache_key = ?')
      .bind('markets:snapshot:v1').first();
    if (cachedRow && Date.now() - Number(cachedRow.updated_at) < env.marketCacheTtlMs) {
      return JSON.parse(cachedRow.cache_value);
    }
  }

  try {
    const snapshot = await marketService.refreshSnapshot();
    if (db) {
      await db.prepare(`INSERT INTO runtime_cache (cache_key, cache_value, updated_at)
        VALUES (?, ?, ?)
        ON CONFLICT(cache_key) DO UPDATE SET cache_value = excluded.cache_value, updated_at = excluded.updated_at`)
        .bind('markets:snapshot:v1', JSON.stringify(snapshot), Date.now()).run();
    }
    return snapshot;
  } catch (error) {
    if (cachedRow?.cache_value) return markSnapshotStale(JSON.parse(cachedRow.cache_value));
    throw error;
  }
}

export function filterSnapshot(snapshot: any, category?: string | null, search?: string | null) {
  let instruments = snapshot.instruments;
  if (category && category !== 'all') instruments = instruments.filter((item: any) => item.category === category.toLowerCase());
  if (search?.trim()) {
    const query = search.trim().toLowerCase();
    instruments = instruments.filter((item: any) =>
      item.symbol.toLowerCase().includes(query) ||
      item.displayName.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  }
  return { ...snapshot, instruments };
}
