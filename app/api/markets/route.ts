import { getWorkerBindings } from '@/src/lib/cloudflare';
import { configureEnv } from '@/src/backend/config/env.js';
import { filterSnapshot, getFullMarketSnapshot } from '@/src/lib/market-cache';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const bindings = await getWorkerBindings();
  configureEnv(bindings);
  const url = new URL(request.url);
  const category = url.searchParams.get('category');
  const search = (url.searchParams.get('search') || '').slice(0, 64);
  try {
    const snapshot = await getFullMarketSnapshot(bindings.DB);
    return Response.json(filterSnapshot(snapshot, category, search), { headers: { 'Cache-Control': 'public, max-age=5, stale-while-revalidate=10' } });
  } catch (error) {
    console.error('[markets-api] snapshot failed', error);
    return Response.json({ error: 'Market data temporarily unavailable.' }, { status: 502 });
  }
}
