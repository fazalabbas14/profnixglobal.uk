import { getWorkerBindings } from '@/src/lib/cloudflare';
import { configureEnv } from '@/src/backend/config/env.js';
import { getFullMarketSnapshot } from '@/src/lib/market-cache';
import { findInstrument } from '@/src/backend/data/instruments.js';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, context: { params: Promise<{ symbol: string }> }) {
  const bindings = await getWorkerBindings();
  configureEnv(bindings);
  const { symbol } = await context.params;
  try {
    const metadata = findInstrument(symbol);
    if (!metadata) return Response.json({ error: 'Not Found', message: 'Instrument not found.' }, { status: 404 });
    const snapshot = await getFullMarketSnapshot(bindings.DB);
    const instrument = snapshot.instruments.find((item: any) => item.symbol === metadata.symbol);
    if (!instrument) return Response.json({ error: 'Not Found', message: 'Instrument not found.' }, { status: 404 });
    return Response.json(instrument, { headers: { 'Cache-Control': 'public, max-age=5' } });
  } catch (error) {
    console.error('[markets-api] instrument query failed', error);
    return Response.json({ error: 'Market data temporarily unavailable.' }, { status: 502 });
  }
}
