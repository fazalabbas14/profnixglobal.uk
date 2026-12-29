import { getWorkerBindings } from '@/src/lib/cloudflare';
import { configureEnv, env } from '@/src/backend/config/env.js';
import { marketService } from '@/src/backend/services/marketService.js';
import { findInstrument } from '@/src/backend/data/instruments.js';

export const dynamic = 'force-dynamic';

const ALLOWED_RANGES = new Set(['1d', '7d', '30d', '90d']);

export async function GET(request: Request, context: { params: Promise<{ symbol: string }> }) {
  const bindings = await getWorkerBindings();
  configureEnv(bindings);
  const { symbol } = await context.params;
  const metadata = findInstrument(symbol);
  if (!metadata) {
    return Response.json({ error: 'Not Found', message: 'Instrument not found.' }, { status: 404 });
  }

  const url = new URL(request.url);
  const requestedRange = url.searchParams.get('range') || '7d';
  const range = ALLOWED_RANGES.has(requestedRange) ? requestedRange : '7d';
  const cacheKey = `markets:history:${metadata.symbol}:${range}:v1`;

  try {
    if (bindings.DB) {
      const cached = await bindings.DB.prepare('SELECT cache_value, updated_at FROM runtime_cache WHERE cache_key = ?')
        .bind(cacheKey).first();
      if (cached && Date.now() - Number(cached.updated_at) < env.historyCacheTtlMs) {
        return Response.json(JSON.parse(cached.cache_value), {
          headers: { 'Cache-Control': 'public, max-age=30, stale-while-revalidate=120' }
        });
      }
    }

    const result = await marketService.getHistory(metadata.symbol, range);
    if (!result.found || !result.instrument) {
      return Response.json({ error: 'Not Found', message: 'Instrument not found.' }, { status: 404 });
    }

    const response = {
      symbol: result.instrument.symbol,
      slug: result.instrument.slug,
      displayName: result.instrument.displayName,
      digits: result.instrument.digits,
      unit: result.instrument.unit,
      ...result.history
    };

    if (bindings.DB) {
      await bindings.DB.prepare(`INSERT INTO runtime_cache (cache_key, cache_value, updated_at)
        VALUES (?, ?, ?)
        ON CONFLICT(cache_key) DO UPDATE SET cache_value = excluded.cache_value, updated_at = excluded.updated_at`)
        .bind(cacheKey, JSON.stringify(response), Date.now()).run();
    }

    return Response.json(response, {
      headers: { 'Cache-Control': 'public, max-age=30, stale-while-revalidate=120' }
    });
  } catch (error) {
    console.error('[markets-history-api] query failed', { symbol: metadata.symbol, range, error });
    return Response.json({ error: 'Market history temporarily unavailable.' }, { status: 502 });
  }
}
