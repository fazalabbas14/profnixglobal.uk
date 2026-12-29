import { getWorkerBindings } from '@/src/lib/cloudflare';
import { configureEnv } from '@/src/backend/config/env.js';
import { marketService } from '@/src/backend/services/marketService.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  const bindings = await getWorkerBindings();
  configureEnv(bindings);
  return Response.json({
    status: 'ok',
    service: 'profnix-global-cloudflare-worker',
    timestamp: new Date().toISOString(),
    providers: Object.fromEntries(Object.entries(marketService.providerHealth).map(([name, info]) => [
      name,
      { enabled: info.enabled, configured: info.configured, status: info.status, lastSuccessAt: info.lastSuccessAt }
    ]))
  }, { headers: { 'Cache-Control': 'no-store' } });
}
